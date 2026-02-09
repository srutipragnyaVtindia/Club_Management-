import express from "express";
import Transactionmethod from "../models/Transactionmethod.js";
import Transactiontype from "../models/Transactiontype.js";
import MemberTransaction from "../models/MemberTransaction.js";
import Member from "../models/Member.js";

const router = express.Router();

/**
 * ✅ GET: Fetch all member transactions (for admin list)
 */
router.get("/all", async (req, res) => {
  try {
    const transactions = await MemberTransaction.find()
      .populate("member", "firstname lastname membershipId")
      .populate("transactionMethod", "name")
      .populate("transactionType", "name")
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    console.error("Error fetching all transactions:", error);
    res.status(500).json({ message: "Error fetching transactions", error });
  }
});


/**
 * ✅ GET: Fetch all active transaction methods
 */
router.get("/methods", async (req, res) => {
  try {
    const methods = await Transactionmethod.find({ status: 1 }).sort({ name: 1 });
    res.json(methods);
  } catch (error) {
    res.status(500).json({ message: "Error fetching transaction methods", error });
  }
});

/**
 * ✅ GET: Fetch all active transaction types for a given method
 */
router.get("/types/:methodId", async (req, res) => {
  try {
    const { methodId } = req.params;
    const types = await Transactiontype.find({ method: methodId, status: 1 }).sort({ name: 1 });
    res.json(types);
  } catch (error) {
    res.status(500).json({ message: "Error fetching transaction types", error });
  }
});

/**
 * ✅ GET: Fetch all approved (non-admin) members
 */
router.get("/members", async (req, res) => {
  try {
    const members = await Member.find({ isApproved: true, isAdmin: { $ne: true } }).sort({ firstname: 1 });
    res.json(members);
  } catch (err) {
    console.error("Error fetching members:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * ✅ GET: Filter member by ID, Membership ID, or Card ID
 * Must have at least 1 criterion
 */
router.get("/member/filter", async (req, res) => {
  try {
    const { memberId, membershipId, cardId } = req.query;

    if (!memberId && !membershipId && !cardId) {
      return res.status(400).json({ message: "Please provide at least one search field." });
    }

    let query = {};
    if (memberId) query._id = memberId;
    if (membershipId) query.membershipId = membershipId;
    if (cardId) query.cardId = cardId;

    const member = await Member.findOne(query);
    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    res.json(member);
  } catch (err) {
    console.error("Error filtering member:", err);
    res.status(500).json({ message: "Server error" });
  }
});


/**
 * ✅ POST: Add a new member transaction (auto-detect Credit/Debit from type)
 */
router.post("/add", async (req, res) => {
  try {
    const { member, transactionType, amount, Description, status } = req.body;

    if (!member || !transactionType || !amount || !Description) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // 🔹 Fetch transaction type + method
    const typeDetails = await Transactiontype.findById(transactionType).populate("method");
    if (!typeDetails) return res.status(400).json({ message: "Invalid transaction type." });
    const methodDetails = typeDetails.method;
    if (!methodDetails) return res.status(400).json({ message: "Transaction method not found." });

    // 🔹 Member details
    const memberDoc = await Member.findById(member);
    if (!memberDoc) return res.status(404).json({ message: "Member not found." });

    const oldBalance = memberDoc.walletBalance || 0;
    let newBalance = oldBalance;

    // 🔹 Balance check and update
    if (methodDetails.name.toLowerCase().includes("credit")) {
      newBalance += Number(amount);
    } else if (methodDetails.name.toLowerCase().includes("debit")) {
      if (oldBalance < Number(amount)) {
        return res.status(400).json({ message: "Insufficient balance" });
      }
      newBalance -= Number(amount);
    }

    // 🔹 Save updated balance
    memberDoc.walletBalance = newBalance;
    await memberDoc.save();

    // 🔹 Create transaction with balance info
    const newTransaction = new MemberTransaction({
      member,
      transactionMethod: methodDetails._id,
      transactionType,
      amount,
      Description,
      oldBalance,
      newBalance,
      status: status ?? 1,
    });
    await newTransaction.save();

    console.log(`✅ Wallet updated for ${memberDoc.firstname}: ${oldBalance} → ${newBalance}`);

    res.status(201).json({
      message: "Transaction saved successfully",
      newTransaction,
      updatedWallet: newBalance,
    });
  } catch (error) {
    console.error("Error adding transaction:", error);
    res.status(500).json({ message: "Error adding transaction", error });
  }
});


/**
 * ✅ GET: Fetch transactions for a specific member
 */
router.get("/member/:memberId", async (req, res) => {
  try {
    const { memberId } = req.params;
    const transactions = await MemberTransaction.find({ member: memberId })
      .populate("transactionMethod")
      .populate("transactionType")
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    console.error("Error fetching member transactions:", error);
    res.status(500).json({ message: "Error fetching member transactions", error });
  }
});

/**
 * 📱 POST: Mobile Member Wallet Summary (using mId)
 */
router.post("/member-transaction", async (req, res) => {
  try {
    const { mId } = req.body;

    if (!mId) {
      return res.status(400).json({
        success: false,
        message: "mId is required",
      });
    }

    // 🔹 Find member by mId (NOT _id)
    const member = await Member.findOne({ mId });
    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // 🔹 Fetch all transactions of this member
    const transactions = await MemberTransaction.find({ member: member._id })
      .populate("transactionMethod", "name");

    let totalCredit = 0;
    let totalDebit = 0;

    transactions.forEach((tx) => {
      const isCredit = tx.transactionMethod?.name
        ?.toLowerCase()
        .includes("credit");

      if (isCredit) {
        totalCredit += Number(tx.amount);
      } else {
        totalDebit += Number(tx.amount);
      }
    });

    res.status(200).json({
      success: true,
      data: {
        mId: member.mId,
        membershipId: member.membershipId,
        memberName: `${member.firstname} ${member.lastname}`,
        memberCategory: member.memberCategoryName,
        validTill: member.validity,
        walletBalance: member.walletBalance || 0,
        totalTransactions: transactions.length,
        totalCredit,
        totalDebit,
      },
    });
  } catch (error) {
    console.error("Mobile wallet summary error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});
/**
 * 📱 POST: MOBILE – Transaction History by mId (Grouped + Wallet Balance)
 */
router.post("/transaction-history", async (req, res) => {
  try {
    const { mId } = req.body;

    if (!mId) {
      return res.status(400).json({
        success: false,
        message: "mId is required",
      });
    }

    // 🔹 Find member
    const member = await Member.findOne({ mId });
    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // 🔹 Fetch transactions
    const transactions = await MemberTransaction.find({
      member: member._id,
      status: 1,
    })
      .populate("transactionMethod", "name")
      .populate("transactionType", "name")
      .sort({ createdAt: -1 });

    const grouped = {};

    transactions.forEach((t) => {
      const methodName = t.transactionMethod?.name || "";
      const typeName = t.transactionType?.name || "Other";

      const flow = methodName.toLowerCase().includes("credit")
        ? "CREDIT"
        : "DEBIT";

      const key = `${flow}_${typeName}`;

      if (!grouped[key]) {
        grouped[key] = {
          method: methodName,
          type: typeName,
          amount: 0,
          flow,
          lastUsed: t.createdAt,
        };
      }

      grouped[key].amount += Number(t.amount);

      if (t.createdAt > grouped[key].lastUsed) {
        grouped[key].lastUsed = t.createdAt;
      }
    });

    const history = Object.values(grouped).map((item) => ({
      method: item.method,
      type: item.type,
      amount: item.amount,
      flow: item.flow,
      date: item.lastUsed,
    }));

    res.status(200).json({
      success: true,
      member: {
        mId: member.mId,
        name: `${member.firstname} ${member.lastname}`,
        membershipId: member.membershipId,
        walletBalance: member.walletBalance || 0, // ✅ FINAL BALANCE
      },
      transactions: history,
    });
  } catch (error) {
    console.error("❌ Mobile transaction history error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});
/**
 * ✅ POST: MOBILE – Transaction History Details (By Type)
 */
router.post("/transaction-history-details", async (req, res) => {
  try {
    const { mId, type } = req.body;

    if (!mId || !type) {
      return res.status(400).json({
        success: false,
        message: "mId and type are required",
      });
    }

    // 🔹 Find member
    const member = await Member.findOne({ mId });
    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // 🔹 Find transaction type (Bar / Sports / Wallet)
    const transactionType = await Transactiontype.findOne({
      name: new RegExp(`^${type}$`, "i"),
    });

    if (!transactionType) {
      return res.status(404).json({
        success: false,
        message: "Transaction type not found",
      });
    }

    // 🔹 Fetch transactions for selected type
    const transactions = await MemberTransaction.find({
      member: member._id,
      transactionType: transactionType._id,
      status: 1,
    })
      .sort({ createdAt: -1 });

    // 🔹 Format response for mobile UI
    const history = transactions.map((t) => ({
      amount: t.amount,
      date: t.createdAt,
    }));

    res.json({
      success: true,
      member: {
        mId: member.mId,
        name: `${member.firstname} ${member.lastname}`,
        membershipId: member.membershipId,
      },
      type: transactionType.name,
      totalTransactions: history.length,
      transactions: history,
    });
  } catch (error) {
    console.error("❌ Transaction details error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

export default router;





