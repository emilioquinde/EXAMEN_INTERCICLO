import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
export const Cliente = sequelize.define("Cliente", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  cedula: { type: DataTypes.STRING(20), allowNull: false, unique: true },
  email:  { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  telefono: { type: DataTypes.STRING(30) },
  direccion: { type: DataTypes.STRING }
}, { tableName: "clientes", timestamps: true });
