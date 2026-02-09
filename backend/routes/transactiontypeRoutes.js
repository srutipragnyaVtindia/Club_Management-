import express from "express";
import Transactiontype from "../models/Transactiontype.js";
import Transactionmethod from "../models/Transactionmethod.js";

const router = express.Router();

// GET all transaction types (populate method)
router.get("/", async (req, res) => {
  try {
    const types = await Transactiontype.find()
      .populate("method", "name") // populate transaction method name
      .sort({ createdAt: -1 });
    res.json(types);
  } catch (error) {
    res.status(500).json({ message: "Error fetching transaction types", error });
  }
});

// GET all transaction methods for dropdown
router.get("/methods", async (req, res) => {
  try {
    const methods = await Transactionmethod.find({ status: 1 }).sort({ name: 1 });
    res.json(methods);
  } catch (err) {
    res.status(500).json({ message: "Error fetching methods", err });
  }
});

// POST new transaction type
router.post("/", async (req, res) => {
  try {
    const { name, method, status } = req.body;
    const newType = new Transactiontype({ name, method, status });
    await newType.save();
    res.status(201).json(newType);
  } catch (error) {
    res.status(500).json({ message: "Error adding transaction type", error });
  }
});

// PUT update transaction type
router.put("/:id", async (req, res) => {
  try {
    const { name, method, status } = req.body;
    const updated = await Transactiontype.findByIdAndUpdate(
      req.params.id,
      { name, method, status },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating transaction type", error });
  }
});

// DELETE transaction type
router.delete("/:id", async (req, res) => {
  try {
    await Transactiontype.findByIdAndDelete(req.params.id);
    res.json({ message: "Transaction type deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting transaction type", error });
  }
});

export default router;
