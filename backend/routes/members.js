import express from "express";
import Member from "../models/Member.js";
import User from "../models/User.js";
import Membershipplan from "../models/Membershipplan.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// ✅ Get next available mId
async function getNextMemberId() {
  const lastMember = await Member.findOne().sort({ mId: -1 }).limit(1);
  return lastMember ? lastMember.mId + 1 : 1001;
}

// ✅ Generate membershipId
function generateMembershipId(mId) {
  return `UCLB${String(mId).padStart(4, "0")}`;
}

// ✅ Approve Member
router.put("/:id/approve", async (req, res) => {
  try {
    const member = await Member.findById(req.params.id).populate({
      path: "membershipPlan",
      populate: { path: "memberCategory" },
    });

    if (!member) return res.status(404).json({ message: "Member not found" });
    if (member.isApproved) return res.json({ message: "Already approved", member });

    // Generate IDs if missing
    let mId = member.mId || (await getNextMemberId());
    const membershipId = generateMembershipId(mId);

    // Generate membershipDate
    const membershipDate = new Date();

    // Calculate validity based on plan
    let validity = null;
    if (member.membershipPlan) {
      const plan = await Membershipplan.findById(member.membershipPlan).populate("memberCategory");
      if (plan) {
        validity = plan.days > 0
          ? new Date(membershipDate.getTime() + plan.days * 24 * 60 * 60 * 1000)
          : null;
        member.membershipCategoryName = plan.memberCategory?.name || "";
      }
    }

    // Hash password for users table
    const hashedPassword = await bcrypt.hash(member.password, 10);

    // Create user record
    const user = new User({
      mId,
      membershipId,
      name: `${member.firstname} ${member.lastname}`,
      email: member.email,
      phone: member.phone,
      username: member.username,
      password: hashedPassword,
      role: member.isAdmin ? "developer" : "user",
      isAdmin: member.isAdmin || false,
      active: true,
    });
    await user.save();

    // Update member details
    member.mId = mId;
    member.membershipId = membershipId;
    member.membershipDate = membershipDate;
    member.validity = validity;
    member.isApproved = true;
    member.isActive = true;
    member.isRejected = false;
    member.status = "approved";

    await member.save();

    res.json({
      message: "Member approved successfully!",
      member,
      validity: validity ? validity.toDateString() : "Lifetime",
    });
  } catch (err) {
    console.error("❌ Approval error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
