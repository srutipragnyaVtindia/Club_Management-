import mongoose from "mongoose";

const NewsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    date: { type: Date, required: true },
    attachment: { type: String, required: true } // store file path
  },
  { timestamps: true }
);

export default mongoose.model("News", NewsSchema);
