import mongoose from "mongoose";

const maintainMinBalanceSchema = new mongoose.Schema(
  {
    memberType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Membercategory",
      required: true,
    },
    minBalance: {
      type: Number,
      required: true,
    },
    status: {
      type: Number,
      default: 1, // 1 = Active, 0 = Inactive
    },
  },
  { timestamps: true }
);

export default mongoose.model("MaintainMinBalance", maintainMinBalanceSchema);
