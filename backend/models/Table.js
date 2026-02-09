import mongoose from "mongoose";

const TableSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "Table1"
  location: String,
  active: { type: Boolean, default: true },
});

export default mongoose.model("Table", TableSchema);
