import mongoose from "mongoose";

const transactionMethodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: Number,
      default: 1, // 1 = Active, 0 = Inactive
    },
  },
  { timestamps: true }
);

const Transactionmethod = mongoose.model("Transactionmethod", transactionMethodSchema);

export default Transactionmethod;
