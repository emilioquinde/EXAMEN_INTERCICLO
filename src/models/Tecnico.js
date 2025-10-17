import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import bcrypt from "bcryptjs";

export const Tecnico = sequelize.define("Tecnico", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  cedula: { type: DataTypes.STRING(20), allowNull: false, unique: true },
  email:  { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  especialidad: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("ADMIN","TECNICO"), allowNull: false, defaultValue: "TECNICO" },
  password: { type: DataTypes.STRING, allowNull: false }
}, {
  tableName: "tecnicos",
  timestamps: true,
  // Oculta password por defecto…
  defaultScope: { attributes: { exclude: ["password"] } },
  // …pero este scope lo INCLUYE explícitamente para el login
  scopes: { withPassword: { attributes: { include: ["password"] } } }
});

// Hash automático
Tecnico.addHook("beforeCreate", async (t) => {
  if (t.password) t.password = await bcrypt.hash(t.password, 10);
});
Tecnico.addHook("beforeUpdate", async (t) => {
  if (t.changed("password")) t.password = await bcrypt.hash(t.password, 10);
});

Tecnico.prototype.comparePassword = function (plain) {
  // usamos getDataValue para acceder aunque esté oculto en defaultScope
  return bcrypt.compare(plain, this.getDataValue("password"));
};
