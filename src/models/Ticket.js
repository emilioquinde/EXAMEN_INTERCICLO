import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
export const Ticket = sequelize.define("Ticket", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  titulo: { type: DataTypes.STRING, allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  prioridad: { type: DataTypes.ENUM("BAJA","MEDIA","ALTA"), allowNull: false, defaultValue: "MEDIA" },
  estado: { type: DataTypes.ENUM("ABIERTO","EN_PROCESO","CERRADO"), allowNull: false, defaultValue: "ABIERTO" }
}, { tableName: "tickets", timestamps: true });
