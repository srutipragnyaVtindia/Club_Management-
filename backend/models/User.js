import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  mId: { type: Number, required: true },
  membershipId: String,

  // Only user-related fields
  name: String,
  email: String,
  phone: String,
  username: String,
  password: String, // hashed

  role: { type: String, default: "user" },
  isAdmin: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);
