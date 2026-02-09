import express from "express";
import MaintainMinBalance from "../models/MaintainMinBalance.js";

const router = express.Router();

/* -------------------------
   ADD MIN BALANCE
------------------------- */
router.post("/", async (req, res) => {
  try {
    const { memberType, minBalance, status } = req.body;

    if (!memberType || !minBalance) {
      return res.status(400).json({ message: "Member type & min balance required" });
    }

    const data = await MaintainMinBalance.create({
      memberType,
      minBalance,
      status,
    });

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: "Add failed", error });
  }
});

/* -------------------------
   GET ALL (POPULATED)
------------------------- */
router.get("/", async (req, res) => {
  try {
    const data = await MaintainMinBalance.find()
      .populate("memberType", "categoryName status");

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Fetch failed", error });
  }
});

/* -------------------------
   UPDATE MIN BALANCE
------------------------- */
router.put("/:id", async (req, res) => {
  try {
    const updated = await MaintainMinBalance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Update failed", error });
  }
});

/* -------------------------
   DELETE MIN BALANCE
------------------------- */
router.delete("/:id", async (req, res) => {
  try {
    await MaintainMinBalance.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error });
  }
});

export default router;
