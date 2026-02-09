import mongoose from "mongoose";

const membershipPlanSchema = new mongoose.Schema(
  {
    plan_name: { type: String, required: true }, // e.g. Life Member, Annual Member
    value: { type: Number, required: true }, // fees or cost
    days: { type: Number, required: true }, // 0 = lifetime
    memberCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Membercategory",
      required: true,
    },
    status: { type: Number, default: 1 }, // 1 = Active, 0 = Inactive
  },
  { timestamps: true }
);

export default mongoose.model("Membershipplan", membershipPlanSchema);
