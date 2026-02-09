import mongoose from "mongoose";
import { OrderItemSchema } from "./OrderItem.js"; // or inline

const OrderSchema = new mongoose.Schema({
  table: { type: mongoose.Schema.Types.ObjectId, ref: "Table", required: true },
  waiter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  member: { type: mongoose.Schema.Types.ObjectId, ref: "Member" }, // optional for walk-ins
  items: [OrderItemSchema],
  subtotal: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["draft","submitted","cooking","ready","served","billed","paid","cancelled"],
    default: "draft"
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date,
  payment: {
    method: String, // wallet, cash, card
    paidAmount: Number,
    paidAt: Date,
  },
  notes: String,
}, { timestamps: true });

export default mongoose.model("Order", OrderSchema);
