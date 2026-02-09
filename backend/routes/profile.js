import express from "express";
import multer from "multer";
import bcrypt from "bcryptjs";
import path from "path";
import fs from "fs";
import Member from "../models/Member.js";
import User from "../models/User.js";

const router = express.Router();

/* ---------------------------------------------------
   🔹 MULTER SETUP for Profile Image Upload
--------------------------------------------------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = "uploads/members";
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `member_${Date.now()}${ext}`);
  },
});
const upload = multer({ storage });

/* ---------------------------------------------------
   🔹 GET PROFILE by Member ID
--------------------------------------------------- */
router.get("/:mId", async (req, res) => {
  try {
    const member = await Member.findOne({ mId: req.params.mId });
    if (!member) return res.status(404).json({ message: "Member not found" });

    // Full public URL for image
    const profileData = {
      ...member.toObject(),
      member_image: member.member_image
        ? `${req.protocol}://${req.get("host")}/uploads/members/${path.basename(member.member_image)}`
        : null,
      name: `${member.firstname || ""} ${member.lastname || ""}`.trim(),
    };

    res.json(profileData);
  } catch (error) {
    console.error("❌ Error fetching profile:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ---------------------------------------------------
   🔹 POST PROFILE by Member ID (for mobile apps)
--------------------------------------------------- */
router.post("/", async (req, res) => {
  try {
    const { mId } = req.body;
    if (!mId) return res.status(400).json({ message: "Member ID is required" });

    const member = await Member.findOne({ mId });
    if (!member) return res.status(404).json({ message: "Member not found" });

    // Optional: populate category name if empty
    await member.populateReadableFields();

    const profileData = {
      name: `${member.firstname || ""} ${member.lastname || ""}`.trim(),
      member_category: member.memberCategoryName || "", // ✅ Correct field
      membershipId: member.membershipId || "",
      email: member.email || "",
      phone: member.phone || "",
      gender: member.gender || "",
      occupation: member.occupation || "",
      
      employer_address: member.employer_address || "", // optional
      member_image: member.member_image
        ? `${req.protocol}://${req.get("host")}/uploads/members/${path.basename(member.member_image)}`
        : null,
    };

    res.json(profileData);
  } catch (error) {
    console.error("❌ Error fetching profile:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ---------------------------------------------------
   🔹 UPDATE PROFILE by Member ID
--------------------------------------------------- */
router.put("/:mId", upload.single("member_image"), async (req, res) => {
  try {
    const updates = { ...req.body };

    // ✅ If new profile image uploaded, save full public URL
    if (req.file) {
      updates.member_image = `${req.protocol}://${req.get("host")}/uploads/members/${req.file.filename}`;
    }

    // Update member document
    const updatedMember = await Member.findOneAndUpdate(
      { mId: req.params.mId },
      updates,
      { new: true }
    );

    if (!updatedMember) return res.status(404).json({ message: "Member not found" });

    // Return updated data with full image URL
    const profileData = {
      ...updatedMember.toObject(),
      member_image: updatedMember.member_image
        ? `${req.protocol}://${req.get("host")}/uploads/members/${path.basename(updatedMember.member_image)}`
        : null,
    };

    res.json(profileData);
  } catch (error) {
    console.error("❌ Error updating profile:", error);
    res.status(500).json({ message: "Failed to update profile" });
  }
});

/* ---------------------------------------------------
   🔹 MOBILE EDIT PROFILE (POST + BODY)
--------------------------------------------------- */
router.post("/edit-profile", upload.single("member_image"), async (req, res) => {
  try {
    const { mId } = req.body;

    if (!mId) {
      return res.status(400).json({ message: "Member ID is required" });
    }

    /* -----------------------------
       1️⃣ PREPARE UPDATES
    ----------------------------- */
    const updates = { ...req.body };
    delete updates.mId;

    // 🔐 Protect sensitive fields
    delete updates.password;
    delete updates.walletBalance;
    delete updates.isAdmin;
    delete updates.memberCategory;
    delete updates.membershipPlan;

    // 🖼️ Image (optional)
    if (req.file) {
      updates.member_image = `uploads/members/${req.file.filename}`;
    }

    /* -----------------------------
       2️⃣ UPDATE MEMBER TABLE
    ----------------------------- */
    const member = await Member.findOneAndUpdate(
      { mId },
      { $set: updates },
      { new: true }
    );

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    /* -----------------------------
       3️⃣ UPDATE USER TABLE
       (sync common fields)
    ----------------------------- */
    const userUpdates = {};

    // 🔹 name = firstname + lastname
    if (updates.firstname || updates.lastname) {
      userUpdates.name = `${updates.firstname || member.firstname} ${updates.lastname || member.lastname}`.trim();
    }

    if (updates.email) userUpdates.email = updates.email;
    if (updates.phone) userUpdates.phone = updates.phone;
    if (updates.username) userUpdates.username = updates.username;

    if (Object.keys(userUpdates).length > 0) {
      await User.updateOne(
        { mId },
        { $set: userUpdates }
      );
    }

    /* -----------------------------
       4️⃣ RESPONSE
    ----------------------------- */
    res.json({
      success: true,
      message: "Profile updated successfully",
      data: {
        mId: member.mId,
        name: `${member.firstname} ${member.lastname}`,
        email: member.email,
        phone: member.phone,
        username: member.username,
        member_image: member.member_image
          ? `${req.protocol}://${req.get("host")}/${member.member_image}`
          : null
      }
    });

  } catch (error) {
    console.error("❌ Mobile edit profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
});



/* ---------------------------------------------------
   🔹 CHANGE PASSWORD (Update both Member + User)
--------------------------------------------------- */
router.put("/change-password/:mId", async (req, res) => {
  try {
    const { mId } = req.params;
    const { currentPassword, newPassword } = req.body;

    const user = await User.findOne({ mId });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Current password is incorrect" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update both User (hashed) and Member (plain for record)
    await User.updateOne({ mId }, { $set: { password: hashedPassword } });
    await Member.updateOne({ mId }, { $set: { password: newPassword } });

    res.json({ message: "✅ Password updated successfully" });
  } catch (error) {
    console.error("❌ Change password error:", error);
    res.status(500).json({ message: "Server error" });
  }
});
/* ---------------------------------------------------
   🔹 MOBILE CHANGE PASSWORD (POST + BODY)
--------------------------------------------------- */
router.post("/change-password", async (req, res) => {
  try {
    const { mId, currentPassword, newPassword } = req.body;

    // 1️⃣ Validation
    if (!mId || !currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "mId, currentPassword and newPassword are required"
      });
    }

    // 2️⃣ Find user
    const user = await User.findOne({ mId });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // 3️⃣ Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect"
      });
    }

    // 4️⃣ Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 5️⃣ Update password in both tables
    await User.updateOne(
      { mId },
      { $set: { password: hashedPassword } }
    );

    await Member.updateOne(
      { mId },
      { $set: { password: newPassword } } // (keeping your existing logic)
    );

    // 6️⃣ Response
    res.json({
      success: true,
      message: "Password updated successfully"
    });

  } catch (error) {
    console.error("❌ Mobile change password error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});
/* ---------------------------------------------------
   🔹 MOBILE ID CARD API (POST)
--------------------------------------------------- */
router.post("/id-card", async (req, res) => {
  try {
    const { mId } = req.body;

    if (!mId) {
      return res.status(400).json({
        success: false,
        message: "Member ID (mId) is required"
      });
    }

    const member = await Member.findOne({ mId });

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found"
      });
    }

    // Optional: populate readable fields
    if (member.populateReadableFields) {
      await member.populateReadableFields();
    }

    res.json({
      success: true,
      data: {
        firstname: member.firstname || "",
        lastname: member.lastname || "",
        membershipId: member.membershipId || "",
        memberCategoryName: member.memberCategoryName || "",
        phone: member.phone || "",
        blood_group: member.blood_group || "",
        member_image: member.member_image
          ? `${req.protocol}://${req.get("host")}/uploads/members/${member.member_image.split("/").pop()}`
          : null
      }
    });

  } catch (error) {
    console.error("❌ Mobile ID card error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});


export default router;
