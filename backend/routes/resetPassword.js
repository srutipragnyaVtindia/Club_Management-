// backend/routes/resetPassword.js
import express from "express";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import Member from "../models/Member.js";
import User from "../models/User.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { memberId, newPassword, confirmPassword } = req.body;

    // 1️⃣ Validate input
    if (!memberId || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "memberId, newPassword, and confirmPassword are required",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    let member = null;

    // 2️⃣ Try search by _id if valid ObjectId
    if (typeof memberId === "string" && mongoose.Types.ObjectId.isValid(memberId)) {
      member = await Member.findById(memberId);
    }

    // 3️⃣ If not found, fallback to numeric mId
    if (!member) {
      const numericId = Number(memberId);
      if (!isNaN(numericId)) {
        member = await Member.findOne({ mId: numericId });
      }
    }

    // 4️⃣ Member not found
    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // 5️⃣ Hash the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // 6️⃣ Update Member password
    member.password = hashedPassword;
    await member.save();

    // 7️⃣ Update User password if exists
    const user = await User.findOne({ username: member.username });
    if (user) {
      user.password = hashedPassword;
      await user.save();
    }

    return res.json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (err) {
    console.error("Reset Password Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

export default router;
