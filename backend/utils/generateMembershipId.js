// utils/generateMembershipId.js
import User from "../models/User.js";

export const generateMembershipId = async () => {
  // Find the latest membershipId number from existing users
  const lastUser = await User.findOne({ membershipId: { $exists: true } }).sort({ membershipId: -1 });
  
  let lastNumber = 0;
  if (lastUser && lastUser.membershipId) {
    const match = lastUser.membershipId.match(/UC-MEM-(\d+)/);
    if (match) lastNumber = parseInt(match[1], 10);
  }

  const nextNumber = lastNumber + 1;
  return `UC-MEM-${String(nextNumber).padStart(4, "0")}`;
};
