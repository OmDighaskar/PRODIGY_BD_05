require("dotenv").config();
const { sequelize } = require("../models");

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected");

    await sequelize.sync({ force: true });
    console.log("✅ Tables created successfully");

    process.exit();
  } catch (err) {
    console.error("❌ Sync error:", err);
  }
})();