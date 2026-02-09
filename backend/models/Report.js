import mongoose from "mongoose";

const ReportSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ["Annual Report", "Audit Report"], required: true },
  year: { type: String, required: true },
  attachment: { type: String },
}, { timestamps: true });

export default mongoose.model("Report", ReportSchema);
