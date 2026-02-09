// backend/routes/login.js
import express from "express";
import User from "../models/User.js";
import Member from "../models/Member.js";
import bcrypt from "bcryptjs";

const router = express.Router();

/*
  Login flow:
  1) Try to find a User (approved users live here). If found:
     - validate password vs hashed user.password → if wrong: "Invalid password"
     - if password OK:
         - if admin/developer -> success
         - else find corresponding Member and check status (approved/active/rejected) -> return status or success
  2) If no User found, check Member (unapproved/pending cases):
     - if no member -> "You are not registered. Please register."
     - if member exists -> validate provided password against member.password (stored plain for now)
         - if wrong -> "Invalid password"
         - if correct -> return status (pending/rejected/inactive) so member sees their actual application status
*/

router.post("/", async (req, res) => {
  const { username, password } = req.body;

  try {
    // Step 1: Check for approved user (exists in User collection)
    const user = await User.findOne({ username });

    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.json({ success: false, message: "Invalid password" });
      }

      // Admin / Developer login
      if (user.isAdmin || (user.role && user.role.toLowerCase() === "developer")) {
        return res.json({
          success: true,
          message: "Admin login successful",
          user,
        });
      }

      // Normal member login -> verify with Member collection
      const member = await Member.findOne({ username });
      if (!member) {
        return res.json({
          success: false,
          message: "Member record not found. Contact admin.",
        });
      }

      // Status checks
      if (member.isRejected) {
        return res.json({
          success: false,
          message: `You are rejected. Reason: ${member.rejectCause || "No cause provided"}`,
        });
      }

      if (!member.isApproved) {
        return res.json({
          success: false,
          message: "You are not allowed by admin yet.",
        });
      }

      if (member.isApproved && !member.isActive) {
        return res.json({
          success: false,
          message: "Your account is inactive by admin.",
        });
      }

      // ✅ Success: send full member info (including photo)
      return res.json({
        success: true,
        message: "Member login successful",
        member: {
          _id: member._id,
          mId: member.mId,
          membershipId: member.membershipId,
          name:
            (member?.firstname ? member.firstname.trim() : "") +
            (member?.lastname ? " " + member.lastname.trim() : ""),
          email: member.email,
          username: member.username,
          phone: member.phone,
          member_image: member.member_image, // ✅ photo field
          status: "Active",
        },
      });
    }

    // Step 2: Not a registered User, check Member (pending or rejected)
    const member = await Member.findOne({ username });
    if (!member) {
      return res.json({
        success: false,
        message: "You are not registered. Please register.",
      });
    }

    // Validate password (plain for now)
    if (member.password !== password) {
      return res.json({ success: false, message: "Invalid password" });
    }

    // Status handling
    if (member.isRejected) {
      return res.json({
        success: false,
        message: `You are rejected. Reason: ${member.rejectCause || "No cause provided"}`,
      });
    }

    if (!member.isApproved) {
      return res.json({
        success: false,
        message: "You are not allowed by admin yet.",
      });
    }

    if (member.isApproved && !member.isActive) {
      return res.json({
        success: false,
        message: "Your account is inactive by admin.",
      });
    }

    // fallback
    return res.json({
      success: false,
      message: "Account not ready. Contact admin.",
    });
  } catch (err) {
    console.error("Login error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error" });
  }
});


export default router;
