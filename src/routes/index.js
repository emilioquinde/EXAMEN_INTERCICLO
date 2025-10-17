import { Router } from "express";
import clienteRoutes from "./clienteRoutes.js";
import tecnicoRoutes from "./tecnicoRoutes.js";
import ticketRoutes from "./ticketRoutes.js";
import authRoutes from "./authRoutes.js";
import { auth, authorize } from "../middlewares/auth.js";

const r = Router();

// público
r.use("/auth", authRoutes);

// protegido (cualquier técnico autenticado)
r.use("/clientes", auth, clienteRoutes);
r.use("/tickets",  auth, ticketRoutes);

// técnicos: GET libre autenticado; crear/actualizar/eliminar solo ADMIN
r.use("/tecnicos", auth, tecnicoRoutes);

export default r;
