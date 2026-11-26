const db = require("../models");
const User = db.user;
const bcrypt = require("bcryptjs");

const seedUsers = async () => {
  try {
    const userCount = await User.count();
    if (userCount === 0) {
      const admin = await User.create({
        username: "admin",
        email: "admin@grammarmaster.pl",
        password: bcrypt.hashSync("admin123", 8),
        isVerified: true,
        verificationToken: null
      });
      await admin.setRoles([3]);

      const instructor = await User.create({
        username: "instruktor",
        email: "instruktor@grammarmaster.pl",
        password: bcrypt.hashSync("nauczyciel123", 8),
        isVerified: true,
        verificationToken: null
      });
      await instructor.setRoles([2]);

      console.log("✅ Konta systemowe (Admin/Instruktor) utworzone jako zweryfikowane.");
    }
  } catch (error) {
    console.error("❌ Błąd podczas seedowania użytkowników:", error);
  }
};

module.exports = seedUsers;