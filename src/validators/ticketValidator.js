import { body, param, query } from "express-validator";
export const createTicketRules = [
  body("titulo").notEmpty(),
  body("descripcion").optional(),
  body("prioridad").optional().isIn(["BAJA","MEDIA","ALTA"]),
  body("estado").optional().isIn(["ABIERTO","EN_PROCESO","CERRADO"]),
  body("clienteId").isInt().withMessage("clienteId requerido y numérico"),
  body("tecnicoId").isInt().withMessage("tecnicoId requerido y numérico")
];
export const updateTicketRules = [
  param("id").isInt(),
  body("titulo").optional().notEmpty(),
  body("descripcion").optional(),
  body("prioridad").optional().isIn(["BAJA","MEDIA","ALTA"]),
  body("estado").optional().isIn(["ABIERTO","EN_PROCESO","CERRADO"]),
  body("clienteId").optional().isInt(),
  body("tecnicoId").optional().isInt()
];
export const listTicketQueryRules = [
  query("estado").optional().isIn(["ABIERTO","EN_PROCESO","CERRADO"]),
  query("prioridad").optional().isIn(["BAJA","MEDIA","ALTA"]),
  query("page").optional().toInt(),
  query("size").optional().toInt()
];
