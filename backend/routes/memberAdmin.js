// routes/memberAdmin.js
import express from "express";
import Member from "../models/Member.js";
import User from "../models/User.js";
import multer from "multer";
import bcrypt from "bcryptjs";
import path from "path";

const router = express.Router();

// ------------------- Multer setup for file uploads -------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ------------------- Serve uploads folder -------------------
// Make sure this is also in server.js
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// ------------------- Get only approved members -------------------
router.get("/", async (req, res) => {
  try {
    const members = await Member.find({ isAdmin: false, status: "approved" }).sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching members" });
  }
});
// Get pending or rejected members
router.get("/pending", async (req, res) => {
  try {
    const members = await Member.find({
      isAdmin: false,
      status: { $in: ["pending", "rejected"] }
    }).sort({ createdAt: -1 });

    res.json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching pending/rejected members" });
  }
});


// ------------------- Get single member by ID -------------------
router.get("/admin/:id", async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .populate("memberCategory")
      .populate("membershipPlan");

    if (!member) return res.status(404).json({ message: "Member not found" });
    res.json(member);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching member" });
  }
});

// ------------------- Approve member -------------------
router.post("/admin/approve-member/:id", async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    member.status = "approved";
    member.isActive = true;
    await member.save();

    const user = await User.findOne({ mId: member.mId });
    if (user) {
      user.status = "approved";
      user.active = true;
      await user.save();
    }

    res.json({ message: "Member approved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error approving member" });
  }
});

// ------------------- Reject member -------------------
router.post("/admin/reject-member/:id", async (req, res) => {
  try {
    const { rejectCause } = req.body;
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    member.status = "rejected";
    member.rejectCause = rejectCause || "";
    member.isActive = false;
    await member.save();

    const user = await User.findOne({ mId: member.mId });
    if (user) {
      user.status = "rejected";
      user.active = false;
      await user.save();
    }

    res.json({ message: "Member rejected successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error rejecting member" });
  }
});

// ------------------- Toggle active/inactive -------------------
router.put("/:id/toggle-active", async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    if (member.status !== "approved") {
      return res.status(400).json({
        message: "Only approved members can be activated or deactivated",
      });
    }

    member.isActive = !member.isActive;
    await member.save();

    const user = await User.findOne({ mId: member.mId });
    if (user) {
      user.active = member.isActive;
      await user.save();
    }

    res.json({
      message: `Member ${member.isActive ? "activated" : "deactivated"} successfully`,
      active: member.isActive,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating active status" });
  }
});

// ------------------- Update member -------------------
router.put("/admin/update-member/:id", upload.single("member_image"), async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    const {
      firstname,
      lastname,
      email,
      phone,
      dob,
      gender,
      blood_group,
      qualification,
      occupation,
      designation,
      club_address,
      employer_address,
      username,
      password,
      is_member,
      is_disqualified,
      memberCategory,
      membershipPlan,
    } = req.body;

    // Update fields
    member.firstname = firstname || member.firstname;
    member.lastname = lastname || member.lastname;
    member.email = email || member.email;
    member.phone = phone || member.phone;
    member.dob = dob || member.dob;
    member.gender = gender || member.gender;
    member.blood_group = blood_group || member.blood_group; // ✅ ADD
    member.qualification = qualification || member.qualification;
    member.occupation = occupation || member.occupation;
    member.designation = designation || member.designation;
    member.club_address = club_address || member.club_address;
    member.employer_address = employer_address || member.employer_address;
    member.is_member = is_member || member.is_member;
    member.is_disqualified = is_disqualified || member.is_disqualified;
    member.memberCategory = memberCategory || member.memberCategory;
    member.membershipPlan = membershipPlan || member.membershipPlan;

    // Update image if uploaded
    if (req.file) {
      member.member_image = `/uploads/${req.file.filename}`;
    }

    await member.save();

    // Update related user
    const user = await User.findOne({ mId: member.mId });
    if (user) {
      user.username = username || user.username;
      if (password) {
        user.password = await bcrypt.hash(password, 10);
      }
      await user.save();
    }

    res.json({ message: "Member updated successfully", member });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating member" });
  }
});

// ------------------- Delete member -------------------
router.delete("/admin/delete-member/:id", async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    await User.deleteOne({ mId: member.mId });
    await member.deleteOne();

    res.json({ message: "Member deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting member" });
  }
});

export default router;
