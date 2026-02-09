import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
  mId: { type: Number, unique: true },
  membershipId: String,

  // 🔹 Basic details
  firstname: String,
  lastname: String,
  email: String,
  phone: String,
  dob: String,
  gender: String,
  
  blood_group: {
    type: String,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    required: true,
  },

  qualification: String,
  occupation: String,
  designation: String,
  member_image: String,
  club_address: String,
  employer_address: String,
  is_member: String,
  is_disqualified: String,
  username: String,
  password: String,

  // 🔹 Membership category & plan (with readable names)
  memberCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Membercategory",
    default: null,
  },
  memberCategoryName: {
    type: String,
    default: "",
  },
  membershipPlan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Membershipplan",
    default: null,
  },
  membershipPlanName: {
    type: String,
    default: "",
  },

  // 🔹 Membership details
  membershipDate: { type: Date, default: null },
  validity: { type: Date, default: null },
  walletBalance: { type: Number, default: 0 },
  isAdminregistration: { type: Boolean, default: false },
  isLifetime: {
    type: Boolean,
    default: false,
  },

  // 🔹 Admin approval & status flags
  isApproved: { type: Boolean, default: false },
  isActive: { type: Boolean, default: false },
  isAdmin: { type: Boolean, default: false },
  isRejected: { type: Boolean, default: false },
  rejectCause: { type: String, default: "" },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected", "inactive"],
    default: "pending",
  },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// 🔹 Auto-update 'updatedAt' before save
memberSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});

// 🔹 Auto-fill readable category & plan names (optional helper)
memberSchema.methods.populateReadableFields = async function () {
  try {
    if (this.memberCategory && !this.memberCategoryName) {
      const category = await mongoose.model("MemberCategory").findById(this.memberCategory);
      if (category) this.memberCategoryName = category.categoryName;
    }
    if (this.membershipPlan && !this.membershipPlanName) {
      const plan = await mongoose.model("Membershipplan").findById(this.membershipPlan);
      if (plan) this.membershipPlanName = plan.plan_name;
    }
  } catch (err) {
    console.error("Error populating readable fields:", err);
  }
};

export default mongoose.model("Member", memberSchema);
