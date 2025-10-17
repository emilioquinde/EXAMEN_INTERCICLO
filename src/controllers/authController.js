import jwt from "jsonwebtoken";
import { Tecnico } from "../models/Tecnico.js";

const sign = (user) =>
  jwt.sign(
    { id: user.id, role: user.role, nombre: user.nombre, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES || "8h" }
  );

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const t = await Tecnico.scope("withPassword").findOne({ where: { email } });
    if (!t) return res.status(401).json({ message: "Credenciales inválidas" });
    const ok = await t.comparePassword(password);
    if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });
    const token = sign(t);
    const safe = await Tecnico.findByPk(t.id); // sin password
    res.json({ token, user: safe });
  } catch (e) { next(e); }
};
