const OrderItemSchema = new mongoose.Schema({
  itemId: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true },
  name: String,
  price: Number,
  qty: { type: Number, default: 1 },
  status: { type: String, enum: ["pending","cooking","ready","served","cancelled"], default: "pending" },
  notes: String,
});
