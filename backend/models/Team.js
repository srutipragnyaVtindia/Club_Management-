import mongoose from "mongoose";

const TeamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  photo: { type: String },
  facebook: { type: String, default: "" },
  twitter: { type: String, default: "" },
  instagram: { type: String, default: "" },
}, { timestamps: true });

export default mongoose.model("Team", TeamSchema);
