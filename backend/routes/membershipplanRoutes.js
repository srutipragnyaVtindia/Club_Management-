import express from "express";
import Membershipplan from "../models/Membershipplan.js";
import Membercategory from "../models/Membercategory.js";

const router = express.Router();


// ✅ Get all membership plans (with populated category name)
router.get("/", async (req, res) => {
  try {
    const plans = await Membershipplan.find({})
      .populate({
        path: "memberCategory",
        model: "Membercategory",
        select: "categoryName",
      })
      .sort({ createdAt: -1 });

    console.log("✅ Plans fetched:", plans);
    res.json(plans);
  } catch (error) {
    console.error("❌ Error fetching membership plans:", error.message);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});


// ✅ Get all member categories (for dropdown)
router.get("/categories", async (req, res) => {
  try {
    const categories = await Membercategory.find({ status: 1 }).sort({ categoryName: 1 });
    res.json(categories);
  } catch (error) {
    console.error("Error fetching member categories:", error);
    res.status(500).json({ message: "Error fetching member categories", error });
  }
});

// ✅ Add new plan
router.post("/", async (req, res) => {
  try {
    const { plan_name, value, days, status, memberCategory } = req.body;
    const newPlan = new Membershipplan({ plan_name, value, days, status, memberCategory });
    await newPlan.save();
    res.status(201).json(newPlan);
  } catch (error) {
    console.error("Error adding membership plan:", error);
    res.status(500).json({ message: "Error adding membership plan", error });
  }
});

// ✅ Update plan
router.put("/:id", async (req, res) => {
  try {
    const { plan_name, value, days, status, memberCategory } = req.body;
    const updated = await Membershipplan.findByIdAndUpdate(
      req.params.id,
      { plan_name, value, days, status, memberCategory },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    console.error("Error updating membership plan:", error);
    res.status(500).json({ message: "Error updating membership plan", error });
  }
});

// ✅ Delete plan
router.delete("/:id", async (req, res) => {
  try {
    await Membershipplan.findByIdAndDelete(req.params.id);
    res.json({ message: "Membership plan deleted successfully" });
  } catch (error) {
    console.error("Error deleting membership plan:", error);
    res.status(500).json({ message: "Error deleting membership plan", error });
  }
});

export default router;
