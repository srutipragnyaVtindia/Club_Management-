import mongoose from "mongoose";

const WaiterAssignmentSchema = new mongoose.Schema({
  waiter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  table: { type: mongoose.Schema.Types.ObjectId, ref: "Table", required: true },
});

export default mongoose.model("WaiterAssignment", WaiterAssignmentSchema);
