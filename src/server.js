import app from "./app.js";
import { sequelize } from "./config/database.js";
import "./models/associations.js";

const PORT = process.env.PORT || 3000;

(async () => {
  // ✅ No borres datos al iniciar
  await sequelize.sync(); // o: await sequelize.sync({ alter: true })
  app.listen(PORT, () => console.log(`API lista en http://localhost:${PORT}/docs`));
})();
