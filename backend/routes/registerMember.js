import express from "express";
import bcrypt from "bcryptjs";
import multer from "multer";
import path from "path";
import mongoose from "mongoose";
import Member from "../models/Member.js";
import User from "../models/User.js";
import Membershipplan from "../models/Membershipplan.js";
import Membercategory from "../models/Membercategory.js";

const router = express.Router();

// ✅ Multer config for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/members/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

/* ============================================================
   ✅ REGISTER NEW MEMBER
============================================================ */
router.post("/", upload.single("member_image"), async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      email,
      phone,
      dob,
      gender,
      blood_group, // ✅ ADD THIS
      qualification,
      occupation,
      designation,
      club_address,
      employer_address,
      is_member,
      is_disqualified,
      username,
      password,
      source, // "website" or "admin"
      membershipPlan,
      memberCategory,
    } = req.body;

    // 🔹 Check duplicate username
    const existing = await Member.findOne({ username });
    if (existing) return res.status(400).json({ message: "Username already exists" });

    // 🔹 Validate IDs
    if (!mongoose.Types.ObjectId.isValid(membershipPlan))
      return res.status(400).json({ message: "Invalid membership plan selected" });
    if (!mongoose.Types.ObjectId.isValid(memberCategory))
      return res.status(400).json({ message: "Invalid member category selected" });

    // 🔹 Fetch related data
    const plan = await Membershipplan.findById(membershipPlan);
    if (!plan) return res.status(400).json({ message: "Membership plan not found" });

    const category = await Membercategory.findById(memberCategory);
    if (!category) return res.status(400).json({ message: "Member category not found" });

    // 🔹 Generate new mId
    const lastMember = await Member.findOne().sort({ mId: -1 });
    const newMId = lastMember ? lastMember.mId + 1 : 1001;

    // 🔹 Approval logic
    const isApproved = source === "admin";
    const isActive = isApproved;
    const status = isApproved ? "approved" : "pending";
    const isAdminregistration = source === "admin";

    // 🔹 Calculate membership dates
    let membershipDate = null;
    let validity = null;
    let isLifetime = false;

    if (isApproved) {
      membershipDate = new Date();

      if (plan.days && plan.days > 0) {
        validity = new Date(membershipDate.getTime() + plan.days * 24 * 60 * 60 * 1000);
      } else {
        validity = null;
        isLifetime = true; // ✅ store flag temporarily
      }
    }



    // 🔹 Create new Member record
    const newMember = new Member({
      mId: newMId,
      firstname,
      lastname,
      email,
      phone,
      dob,
      gender,
      blood_group, // ✅ ADD THIS
      qualification,
      occupation,
      designation,
      member_image: req.file ? req.file.path : "",
      club_address,
      employer_address,
      is_member,
      is_disqualified,
      username,
      password,
      membershipPlan: plan._id,
      membershipPlanName: plan.plan_name || "",
      memberCategory: category._id,
      memberCategoryName: category.categoryName || "", // ✅ FIXED HERE
      membershipDate,
      validity,
      walletBalance: 0,
      isAdminregistration,
      isApproved,
      isActive,
      status,
      isLifetime,
      updatedAt: new Date(),
    });

    await newMember.save();

    // 🔹 Create user if approved
    let newUser = null;
    if (isApproved) {
      const lastUser = await User.findOne().sort({ membershipId: -1 });
      let nextNumber = 1;
      if (lastUser && lastUser.membershipId) {
        const lastNumber = parseInt(lastUser.membershipId.replace("UCLB", ""), 10);
        nextNumber = lastNumber + 1;
      }
      const membershipId = `UCLB${String(nextNumber).padStart(4, "0")}`;

      const hashedPassword = await bcrypt.hash(password || "12345678", 10);

      newUser = new User({
        mId: newMember.mId,
        membershipId,
        name: `${firstname} ${lastname}`,
        email,
        phone,
        username,
        password: hashedPassword,
        role: "user",
        isAdmin: false,
        active: true,
      });

      await newUser.save();

      newMember.membershipId = newUser.membershipId;
      await newMember.save();
    }

    res.json({
      message: isApproved
        ? "Member registered & auto-approved by admin"
        : "Registration successful! Waiting for approval.",
      member: newMember,
      user: newUser,
    });
  } catch (err) {
    console.error("❌ Register Member Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/* ============================================================
   ✅ FETCH CATEGORIES
============================================================ */
// ✅ Fixed version
router.get("/categories", async (req, res) => {
  try {
    const categories = await Membercategory.find().select("_id categoryName name");
    res.json(
      categories.map(c => ({
        _id: c._id,
        categoryName: c.categoryName || c.name || "Unnamed Category",
      }))
    );
  } catch (err) {
    console.error("❌ Fetch categories error:", err);
    res.status(500).json({ message: "Server error fetching categories" });
  }
});



/* ============================================================
   ✅ FETCH PLANS
============================================================ */
router.get("/plans", async (req, res) => {
  try {
    const plans = await Membershipplan.find()
      .populate("memberCategory", "categoryName")
      .select("_id plan_name value memberCategory");

    if (!plans.length)
      return res.status(404).json({ message: "No membership plans found" });

    res.json(
      plans.map((p) => ({
        _id: p._id,
        name: p.plan_name,
        value: p.value,
        memberCategory: p.memberCategory
          ? { _id: p.memberCategory._id, categoryName: p.memberCategory.categoryName }
          : null,
      }))
    );
  } catch (err) {
    console.error("❌ Fetch plans error:", err);
    res.status(500).json({ message: "Server error fetching plans" });
  }
});

/* ============================================================
   ✅ UPDATE EXISTING MEMBER (Admin Edit)
============================================================ */
router.put("/:id", upload.single("member_image"), async (req, res) => {
  try {
    const memberId = req.params.id;
    const {
      firstname,
      lastname,
      email,
      phone,
      dob,
      gender,
      blood_group, // ✅ ADD THIS
      qualification,
      occupation,
      designation,
      club_address,
      employer_address,
      is_member,
      is_disqualified,
      membershipPlan,
      memberCategory,
      status,
    } = req.body;

    const member = await Member.findById(memberId);
    if (!member) return res.status(404).json({ message: "Member not found" });

    const plan = membershipPlan ? await Membershipplan.findById(membershipPlan) : null;
    const category = memberCategory ? await Membercategory.findById(memberCategory) : null;

    if (req.file) member.member_image = req.file.path;
    member.firstname = firstname;
    member.lastname = lastname;
    member.email = email;
    member.phone = phone;
    member.dob = dob;
    member.gender = gender;
    member.blood_group = blood_group; // ✅ ADD
    member.qualification = qualification;
    member.occupation = occupation;
    member.designation = designation;
    member.club_address = club_address;
    member.employer_address = employer_address;
    member.is_member = is_member;
    member.is_disqualified = is_disqualified;

    if (plan) {
      member.membershipPlan = plan._id;
      member.membershipPlanName = plan.plan_name || "";
    }

    if (category) {
      member.memberCategory = category._id;
      member.memberCategoryName = category.categoryName || "";
    }

    if (status) member.status = status;

    member.updatedAt = new Date();
    await member.save();

    res.json({ message: "Member updated successfully", member });
  } catch (err) {
    console.error("❌ Update Member Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});



export default router;
