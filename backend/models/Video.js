import mongoose from "mongoose";

const VideoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    videoLink: { type: String, required: true }, // store YouTube/Vimeo iframe link
  },
  { timestamps: true }
);

export default mongoose.model("Video", VideoSchema);
