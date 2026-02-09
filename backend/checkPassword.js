// checkPassword.js
import bcrypt from "bcryptjs";

const plainPassword = "yourPassword";
const hash = "yourPasswordHash";

const checkPassword = async () => {
  const isMatch = await bcrypt.compare(plainPassword, hash);
  console.log("Password match:", isMatch); // true = correct, false = wrong
};

checkPassword();
