const db = require("../models");
const Role = db.role;

const seedRoles = async () => {
  try {
    const count = await Role.count();
    if (count === 0) {
      await Role.bulkCreate([
        { id: 1, name: "user" },
        { id: 2, name: "instructor" },
        { id: 3, name: "admin" }
      ]);
      console.log("✅ Role zostały dodane do bazy.");
    }
  } catch (error) {
    console.error("❌ Błąd podczas seedowania ról:", error);
  }
};

module.exports = seedRoles;