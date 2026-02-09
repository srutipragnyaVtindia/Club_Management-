import express from "express";
import multer from "multer";
import fs from "fs";
import Contact from "../models/Contact.js";

const router = express.Router();

// Multer setup (optional avatar upload)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads/contacts";
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
  }
});
const upload = multer({ storage });

// GET all contacts
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
});

/// POST add contact
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Name and email are required" });

    const contact = new Contact({ name, email, phone, message });
    await contact.save();
    res.status(201).json(contact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add contact" });
  }
});

// PUT update contact
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, message } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Name and email are required" });

    const updateData = { name, email, phone, message };
    const contact = await Contact.findByIdAndUpdate(id, updateData, { new: true });
    if (!contact) return res.status(404).json({ error: "Contact not found" });

    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: "Failed to update contact" });
  }
});


// DELETE contact
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id);
    if (!contact) return res.status(404).json({ error: "Contact not found" });

    // Remove avatar file if exists
    if (contact.avatar && fs.existsSync(`.${contact.avatar}`)) fs.unlinkSync(`.${contact.avatar}`);

    await contact.deleteOne();
    res.json({ message: "Contact deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete contact" });
  }
});

export default router;
