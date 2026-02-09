import mongoose from "mongoose";

const memberTransactionSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      required: true,
    },
    transactionMethod: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transactionmethod",
      required: true,
    },
    transactionType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transactiontype",
      required: true,
    },
    amount: { type: Number, required: true },
    Description: {
      type: String,
      
      required: true,
    },
    status: { type: Number, default: 1 },

    oldBalance: {
  type: Number,
  required: true,
},
newBalance: {
  type: Number,
  required: true,
},


  },
  { timestamps: true }
);

const MemberTransaction = mongoose.model("MemberTransaction", memberTransactionSchema);
export default MemberTransaction;
