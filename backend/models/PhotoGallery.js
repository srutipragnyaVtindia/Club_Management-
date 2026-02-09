import mongoose from "mongoose";

const PhotogallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ["Activities", "Other"], required: true },
  file: { type: String }, // store file path
}, { timestamps: true });

export default mongoose.model("Photogallery", PhotogallerySchema);
