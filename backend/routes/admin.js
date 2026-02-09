import express from "express";
import Member from "../models/Member.js";
import User from "../models/User.js";
import Membershipplan from "../models/Membershipplan.js";
import bcrypt from "bcryptjs";

const router = express.Router();

/* ============================================================
   ✅ GET — Pending Members
============================================================ */
router.get("/pending-members", async (req, res) => {
  try {
    const members = await Member.find({ isApproved: false, isRejected: false });
    res.json(members);
  } catch (err) {
    console.error("❌ Error fetching pending members:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================================================
   ✅ POST — Approve Member
============================================================ */
// POST approve member (admin panel)
// POST approve member (admin panel)
router.post("/approve-member/:id", async (req, res) => {
  try {
    const { role = "user" } = req.body || {}; // ✅ safe destructuring

    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    if (member.isApproved) return res.json({ message: "Already approved", member });

    // ✅ Fetch plan to calculate validity
    const plan = await Membershipplan.findById(member.membershipPlan);
    if (!plan) return res.status(400).json({ message: "Membership plan not found" });

    // ✅ Generate membershipDate & validity
    const membershipDate = new Date();
    const validity = plan.days > 0 ? new Date(membershipDate.getTime() + plan.days * 86400000) : null;

    // ✅ Hash password and create User
    const hashedPassword = await bcrypt.hash(member.password, 10);
    const membershipId = member.membershipId || `UCLB${String(member.mId).padStart(4, "0")}`;

    const user = new User({
      mId: member.mId,
      membershipId,
      name: `${member.firstname} ${member.lastname}`,
      email: member.email,
      phone: member.phone,
      username: member.username,
      password: hashedPassword,
      role,
      isAdmin: member.isAdmin || false,
      active: true,
    });

    await user.save();

    member.isApproved = true;
    member.isActive = true;
    member.status = "approved";
    member.membershipId = membershipId;
    member.membershipDate = membershipDate;
    member.validity = validity;

    await member.save();

    res.json({ message: "Member approved successfully!", member });
  } catch (err) {
    console.error("❌ Approve member error:", err);
    res.status(500).json({ message: "Server error" });
  }
});



/* ============================================================
   ✅ POST — Reject Member
============================================================ */
router.post("/reject-member/:id", async (req, res) => {
  try {
    const { rejectCause } = req.body;
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    member.isRejected = true;
    member.rejectCause = rejectCause || "No cause specified";
    member.isApproved = false;
    member.isActive = false;
    member.status = "rejected";
    await member.save();

    res.json({ message: "Member rejected successfully!", member });
  } catch (err) {
    console.error("❌ Reject member error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
