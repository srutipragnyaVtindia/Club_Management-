import mongoose from "mongoose";

const memberCategorySchema = new mongoose.Schema(
  {
    categoryName: {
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

const Membercategory = mongoose.model("Membercategory", memberCategorySchema);

export default Membercategory;
