import mongoose from "mongoose";

const PageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description1: { type: String },
    description2: { type: String },
    photo: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Page", PageSchema);
