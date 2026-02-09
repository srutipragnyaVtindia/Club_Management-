import mongoose from "mongoose";

const transactionTypeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    method: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transactionmethod", // Foreign key
      required: true,
    },
    status: {
      type: Number,
      default: 1, // 1 = Active, 0 = Inactive
    },
  },
  { timestamps: true }
);

const Transactiontype = mongoose.model("Transactiontype", transactionTypeSchema);

export default Transactiontype;
