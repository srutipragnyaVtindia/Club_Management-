// backend/routes/memberGroupRoutes.js
import express from "express";
import MemberGroup from "../models/MemberGroup.js";

const router = express.Router();

// ✅ Get all Member Groups
router.get("/", async (req, res) => {
  try {
    const members = await MemberGroup.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Add a Member Group
router.post("/", async (req, res) => {
  try {
    const { name, status } = req.body;
    const member = new MemberGroup({ name, status });
    await member.save();
    res.status(201).json(member);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Update Member Group
router.put("/:id", async (req, res) => {
  try {
    const { name, status } = req.body;
    const updated = await MemberGroup.findByIdAndUpdate(
      req.params.id,
      { name, status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Delete Member Group
router.delete("/:id", async (req, res) => {
  try {
    await MemberGroup.findByIdAndDelete(req.params.id);
    res.json({ message: "Member group deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
