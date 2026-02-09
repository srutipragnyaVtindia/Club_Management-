import express from "express";
import multer from "multer";
import Report from "../models/Report.js";

const router = express.Router();

// ✅ Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Ensure this folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});


const upload = multer({ storage });

// ✅ Create Report
router.post("/", upload.single("attachment"), async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    if (!req.body || !req.body.title || !req.body.category || !req.body.year) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const { title, category, year } = req.body;
    const attachment = req.file ? `/uploads/${req.file.filename}` : null;

    const newReport = new Report({ title, category, year, attachment });
    await newReport.save();

    res.status(201).json(newReport);
  } catch (err) {
    console.error("Error creating report:", err);
    res.status(500).json({ error: "Server error while creating report" });
  }
});


// ✅ Fetch Reports
router.get("/", async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    console.error("Error fetching reports:", err);
    res.status(500).json({ error: "Server error while fetching reports" });
  }
});


// ✅ Update Report
router.put("/:id", upload.single("attachment"), async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.body || !req.body.title || !req.body.category || !req.body.year) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const { title, category, year } = req.body;
    const attachment = req.file ? `/uploads/${req.file.filename}` : undefined;

    const updateData = { title, category, year };
    if (attachment) updateData.attachment = attachment;

    const report = await Report.findByIdAndUpdate(id, updateData, { new: true });
    if (!report) return res.status(404).json({ error: "Report not found" });

    res.json(report);
  } catch (err) {
    console.error("Error updating report:", err);
    res.status(500).json({ error: "Server error while updating report" });
  }
});


// ✅ Delete Report
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Report.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: "Report not found" });

    res.json({ message: "Report deleted successfully" });
  } catch (err) {
    console.error("Error deleting report:", err);
    res.status(500).json({ error: "Server error while deleting report" });
  }
});

export default router;
