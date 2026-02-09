import express from "express";
import multer from "multer";
import fs from "fs";
import Photogallery from "../models/PhotoGallery.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads/gallery";
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
  }
});
const upload = multer({ storage });

// GET all photos
router.get("/", async (req, res) => {
  try {
    const photos = await Photogallery.find().sort({ createdAt: -1 });
    res.json(photos);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch photos" });
  }
});

// POST add photo
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !category) return res.status(400).json({ error: "Missing fields" });

    const filePath = req.file ? `/uploads/gallery/${req.file.filename}` : null;

    const photo = new Photogallery({ title, category, file: filePath });
    await photo.save();
    res.status(201).json(photo);
  } catch (err) {
    res.status(500).json({ error: "Failed to add photo" });
  }
});

// PUT update photo
router.put("/:id", upload.single("file"), async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category } = req.body;
    if (!title || !category) return res.status(400).json({ error: "Missing fields" });

    const updateData = { title, category };
    if (req.file) updateData.file = `/uploads/gallery/${req.file.filename}`;

    const photo = await Photogallery.findByIdAndUpdate(id, updateData, { new: true });
    if (!photo) return res.status(404).json({ error: "Photo not found" });

    res.json(photo);
  } catch (err) {
    res.status(500).json({ error: "Failed to update photo" });
  }
});

// DELETE photo
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const photo = await Photogallery.findById(id);
    if (!photo) return res.status(404).json({ error: "Photo not found" });

    // Remove file
    if (photo.file && fs.existsSync(`.${photo.file}`)) fs.unlinkSync(`.${photo.file}`);

    await photo.deleteOne();
    res.json({ message: "Photo deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete photo" });
  }
});

export default router;
