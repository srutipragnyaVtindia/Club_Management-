// backend/models/MemberGroup.js
import mongoose from "mongoose";

const memberGroupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: Number, // 1 = Active, 0 = Inactive
      enum: [0, 1],
      default: 1,
    },
  },
  { timestamps: true }
);

const MemberGroup = mongoose.model("MemberGroup", memberGroupSchema);

export default MemberGroup;
