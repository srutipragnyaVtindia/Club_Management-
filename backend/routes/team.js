import express from "express";
import multer from "multer";
import fs from "fs";
import Team from "../models/Team.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads/team";
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
  }
});
const upload = multer({ storage });

// GET all team members
router.get("/", async (req, res) => {
  try {
    const members = await Team.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch team members" });
  }
});

// POST add team member
router.post("/", upload.single("photo"), async (req, res) => {
  try {
    const { name, designation, facebook, twitter, instagram } = req.body;
    if (!name || !designation) return res.status(400).json({ error: "Name & designation are required" });

    const photoPath = req.file ? `/uploads/team/${req.file.filename}` : null;

    const member = new Team({ name, designation, facebook, twitter, instagram, photo: photoPath });
    await member.save();
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ error: "Failed to add member" });
  }
});

// PUT update team member
router.put("/:id", upload.single("photo"), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, designation, facebook, twitter, instagram } = req.body;
    if (!name || !designation) return res.status(400).json({ error: "Name & designation are required" });

    const updateData = { name, designation, facebook, twitter, instagram };
    if (req.file) updateData.photo = `/uploads/team/${req.file.filename}`;

    const member = await Team.findByIdAndUpdate(id, updateData, { new: true });
    if (!member) return res.status(404).json({ error: "Team member not found" });

    res.json(member);
  } catch (err) {
    res.status(500).json({ error: "Failed to update member" });
  }
});

// DELETE team member
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const member = await Team.findById(id);
    if (!member) return res.status(404).json({ error: "Team member not found" });

    if (member.photo && fs.existsSync(`.${member.photo}`)) fs.unlinkSync(`.${member.photo}`);

    await member.deleteOne();
    res.json({ message: "Team member deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete member" });
  }
});

export default router;
