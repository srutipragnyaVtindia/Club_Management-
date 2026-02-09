import express from "express";
import Member from "../models/Member.js";

const router = express.Router();

// ✅ Helper to generate next mId manually
async function getNextMemberId() {
  const lastMember = await Member.findOne().sort({ mId: -1 }).limit(1);
  return lastMember ? lastMember.mId + 1 : 1;
}

// ✅ Member Registration Route
router.post("/", async (req, res) => {
  try {
    const { username } = req.body;

    // Check for duplicate username
    const existing = await Member.findOne({ username });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Sorry, username already exists, please try a different one." });
    }

    // Get next mId
    const mId = await getNextMemberId();

    // Create new member with default pending status
    const newMember = new Member({
      ...req.body,
      mId,
      isApproved: false,
      isActive: false,
      isAdmin: false,
      isRejected: false,
      rejectCause: "",
      status: "pending",
    });

    await newMember.save();
    res.json({
      message: "Registration successful! Waiting for admin approval.",
      member: newMember,
    });
  } catch (err) {
    console.error("Register member error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
