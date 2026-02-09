import express from "express";
import OtherTransactionMaster from "../models/OtherTransactionMaster.js";
import Membercategory from "../models/Membercategory.js";
import MaintainMinBalance from "../models/MaintainMinBalance.js";
import Transactionmethod from "../models/Transactionmethod.js";

const router = express.Router();

/* -------- GET ALL -------- */
router.get("/", async (req, res) => {
  try {
    const list = await OtherTransactionMaster.find()
      .populate("memberType", "categoryName")
      .populate("transactionMethod", "name");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* -------- ADD -------- */
router.post("/", async (req, res) => {
  try {
    const { memberType, transactionName, amount, transactionMethod } = req.body;

    if (!memberType || !transactionMethod || !transactionName || !amount)
      return res.status(400).json({ error: "All fields required" });

    const method = await Transactionmethod.findById(transactionMethod);

    if (!method)
      return res.status(400).json({ error: "Invalid transaction method" });

    // For DEBIT → Validate minBalance
    if (method.name.toLowerCase() === "debit") {
      const minBal = await MaintainMinBalance.findOne({ memberType });

      if (!minBal)
        return res.status(400).json({
          error: "Minimum balance not found for this member category",
        });

      if (Number(amount) > Number(minBal.minBalance)) {
        return res.status(400).json({
          error: `Amount must be LESS than minimum balance (${minBal.minBalance})`,
        });
      }
    }

    const saved = await OtherTransactionMaster.create(req.body);
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* -------- UPDATE -------- */
router.put("/:id", async (req, res) => {
  try {
    const updated = await OtherTransactionMaster.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* -------- DELETE -------- */
router.delete("/:id", async (req, res) => {
  try {
    await OtherTransactionMaster.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


/* -------- APPLY -------- */
router.post("/apply", async (req, res) => {
  try {
    const { memberType, transactionMethod, transactionType, amount, description } = req.body;

    if (!transactionMethod || !transactionType || !amount)
      return res.status(400).json({ error: "Required fields missing" });

    const method = await Transactionmethod.findById(transactionMethod);
    if (!method) return res.status(400).json({ error: "Invalid method" });

    const isDebit = method.name.toLowerCase().includes("debit");

    // 🔹 Fetch members
    let members = [];

    if (memberType === "ALL") {
      members = await Member.find({ isApproved: true, isAdmin: { $ne: true } });
    } else {
      members = await Member.find({
        memberType,
        isApproved: true,
        isAdmin: { $ne: true },
      });
    }

    if (!members.length)
      return res.status(404).json({ error: "No members found" });

    let success = [];
    let skipped = [];

    for (const member of members) {
      const oldBalance = member.walletBalance || 0;
      let newBalance = oldBalance;

      // 🔸 DEBIT validation
      if (isDebit) {
        const minBal = await MaintainMinBalance.findOne({
          memberType: member.memberType,
        });

        if (!minBal || oldBalance - amount < minBal.minBalance) {
          skipped.push({
            memberId: member._id,
            name: `${member.firstname} ${member.lastname}`,
            walletBalance: oldBalance,
            minBalance: minBal?.minBalance ?? 0,
          });
          continue;
        }

        newBalance -= Number(amount);
      } else {
        // CREDIT
        newBalance += Number(amount);
      }

      // 🔹 Update wallet
      member.walletBalance = newBalance;
      await member.save();

      // 🔹 Save ledger
      await MemberTransaction.create({
        member: member._id,
        transactionMethod,
        transactionType,
        amount,
        Description: description,
        oldBalance,
        newBalance,
        status: 1,
      });

      success.push({
        memberId: member._id,
        name: `${member.firstname} ${member.lastname}`,
        oldBalance,
        newBalance,
      });
    }

    res.json({
      message: "Bulk transaction processed",
      totalMembers: members.length,
      successCount: success.length,
      skippedCount: skipped.length,
      skippedMembers: skipped,
    });
  } catch (err) {
    console.error("Bulk transaction error:", err);
    res.status(500).json({ error: err.message });
  }
});


export default router;
