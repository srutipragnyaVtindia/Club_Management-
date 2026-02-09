import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import News from "../models/News.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = "./uploads/news";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// GET all news
router.get("/", async (req, res) => {
  try {
    const news = await News.find().sort({ date: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single news
router.get("/:id", async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ error: "Not found" });
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE news
router.post("/", upload.single("attachment"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Attachment required" });
    const news = new News({
      title: req.body.title,
      date: req.body.date,
      attachment: `/uploads/news/${req.file.filename}`,
    });
    await news.save();
    res.status(201).json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE news
router.put("/:id", upload.single("attachment"), async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ error: "Not found" });

    news.title = req.body.title || news.title;
    news.date = req.body.date || news.date;

    if (req.file) {
      try {
        const oldFile = path.join(".", news.attachment);
        if (news.attachment && fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
      } catch (err) {
        console.error("Old attachment delete failed:", err);
      }
      news.attachment = `/uploads/news/${req.file.filename}`;
    }

    await news.save();
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE news
// DELETE news
router.delete("/:id", async (req, res) => {
    try {
      const { id } = req.params;
  
      // Delete document directly
      const deletedNews = await News.findByIdAndDelete(id);
  
      if (!deletedNews) {
        return res.status(404).json({ error: "News not found" });
      }
  
      // Delete attachment if exists
      if (deletedNews.attachment) {
        const filePath = "." + deletedNews.attachment; // "./uploads/news/filename"
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
  
      res.json({ message: "News deleted successfully" });
    } catch (err) {
      console.error("Error deleting news:", err);
      res.status(500).json({ error: err.message });
    }
  });
  
  
export default router;

