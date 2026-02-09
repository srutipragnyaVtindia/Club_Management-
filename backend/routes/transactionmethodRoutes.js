import express from "express";
import Transactionmethod from "../models/Transactionmethod.js";

const router = express.Router();

// GET all transaction methods
router.get("/", async (req, res) => {
  try {
    const methods = await Transactionmethod.find().sort({ createdAt: -1 });
    res.json(methods);
  } catch (error) {
    res.status(500).json({ message: "Error fetching transaction methods", error });
  }
});

// POST new transaction method
router.post("/", async (req, res) => {
  try {
    const { name, status } = req.body;
    const newMethod = new Transactionmethod({ name, status });
    await newMethod.save();
    res.status(201).json(newMethod);
  } catch (error) {
    res.status(500).json({ message: "Error adding transaction method", error });
  }
});

// PUT update transaction method
router.put("/:id", async (req, res) => {
  try {
    const { name, status } = req.body;
    const updated = await Transactionmethod.findByIdAndUpdate(
      req.params.id,
      { name, status },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating transaction method", error });
  }
});

// DELETE transaction method
router.delete("/:id", async (req, res) => {
  try {
    await Transactionmethod.findByIdAndDelete(req.params.id);
    res.json({ message: "Transaction method deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting transaction method", error });
  }
});

export default router;
