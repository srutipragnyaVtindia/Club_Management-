import express from "express";
import multer from "multer";
import fs from "fs";
import Page from "../models/Page.js";

const router = express.Router();

// Multer setup for photo upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads/pages";
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
  }
});
const upload = multer({ storage });

// GET all pages
router.get("/", async (req, res) => {
  try {
    const pages = await Page.find().sort({ createdAt: -1 });
    res.json(pages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch pages" });
  }
});

// GET single page by id
router.get("/:id", async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ error: "Page not found" });
    res.json(page);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch page" });
  }
});

// POST add page
router.post("/", upload.single("photo"), async (req, res) => {
  try {
    const { title, slug, description1, description2 } = req.body;
    if (!title || !slug) return res.status(400).json({ error: "Title and Slug are required" });

    const photoPath = req.file ? `/uploads/pages/${req.file.filename}` : null;

    const page = new Page({ title, slug, description1, description2, photo: photoPath });
    await page.save();
    res.status(201).json(page);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add page" });
  }
});

// PUT update page
router.put("/:id", upload.single("photo"), async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description1, description2 } = req.body;

    if (!title) return res.status(400).json({ error: "Title is required" });

    const updateData = { title, description1, description2 };

    if (req.file) updateData.photo = `/uploads/pages/${req.file.filename}`;

    const page = await Page.findByIdAndUpdate(id, updateData, { new: true });
    if (!page) return res.status(404).json({ error: "Page not found" });

    res.json(page);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update page" });
  }
});

// DELETE page
router.delete("/:id", async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ error: "Page not found" });

    if (page.photo && fs.existsSync(`.${page.photo}`)) fs.unlinkSync(`.${page.photo}`);

    await page.deleteOne();
    res.json({ message: "Page deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete page" });
  }
});

export default router;
