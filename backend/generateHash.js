import bcrypt from "bcryptjs";

const plainPassword = "yourPassword"; // your intended password

bcrypt.hash(plainPassword, 10, (err, hash) => {
  if (err) return console.error(err);
  console.log("New hashed password:", hash);
});
