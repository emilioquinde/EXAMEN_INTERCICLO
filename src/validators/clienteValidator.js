import { body, param } from "express-validator";
export const createClienteRules = [
  body("nombre").notEmpty().withMessage("nombre es requerido"),
  body("cedula").notEmpty().withMessage("cedula es requerida").isLength({ min: 8 }).withMessage("cedula inválida"),
  body("email").isEmail().withMessage("email inválido")
];
export const updateClienteRules = [
  param("id").isInt(),
  body("nombre").optional().notEmpty(),
  body("cedula").optional().isLength({ min: 8 }),
  body("email").optional().isEmail()
];
