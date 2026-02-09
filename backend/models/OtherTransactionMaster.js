import mongoose from "mongoose";

const otherTransactionMasterSchema = new mongoose.Schema(
  {
    applyTo: {
      type: String,
      enum: ["ALL", "CATEGORY"], // tabs
      required: true,
      default: "CATEGORY",
    },

    memberType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Membercategory",
      required: function () {
        return this.applyTo === "CATEGORY";
      },
    },

    transactionName: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    description: {
      type: String,
      default: "",
    },

    status: {
      type: Number,
      default: 1,
    },

    transactionMethod: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transactionmethod",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "OtherTransactionMaster",
  otherTransactionMasterSchema
);
