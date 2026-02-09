// utils/getNextMemberId.js
import Member from "../models/Member.js";

export const getNextMemberId = async () => {
  const lastMember = await Member.findOne().sort({ mId: -1 });
  return lastMember ? lastMember.mId + 1 : 1;
};
