import express from "express";
import Membercategory from "../models/Membercategory.js";

const router = express.Router();

// 🔹 Get all member categories
router.get("/", async (req, res) => {
  try {
    const categories = await Membercategory.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    console.error("Error fetching member categories:", error);
    res.status(500).json({ message: "Error fetching member categories", error });
  }
});

// 🔹 Add new member category
router.post("/", async (req, res) => {
  try {
    const { categoryName, status } = req.body;

    if (!categoryName || !categoryName.trim()) {
      return res.status(400).json({ message: "Category name is required" });
    }

    const newCategory = new Membercategory({ categoryName, status });
    await newCategory.save();

    res.status(201).json(newCategory);
  } catch (error) {
    console.error("Error adding category:", error);
    res.status(500).json({ message: "Error adding category", error });
  }
});

// 🔹 Update member category
router.put("/:id", async (req, res) => {
  try {
    const { categoryName, status } = req.body;
    const updated = await Membercategory.findByIdAndUpdate(
      req.params.id,
      { categoryName, status },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    console.error("Error updating category:", error);
    res.status(500).json({ message: "Error updating category", error });
  }
});

// 🔹 Delete member category
router.delete("/:id", async (req, res) => {
  try {
    await Membercategory.findByIdAndDelete(req.params.id);
    res.json({ message: "Member category deleted successfully" });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(500).json({ message: "Error deleting category", error });
  }
});

export default router;
