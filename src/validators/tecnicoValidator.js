import { body, param } from "express-validator";
export const createTecnicoRules = [
  body("nombre").notEmpty(),
  body("cedula").notEmpty().isLength({ min: 8 }),
  body("email").isEmail(),
  body("especialidad").notEmpty()
];
export const updateTecnicoRules = [
  param("id").isInt(),
  body("nombre").optional().notEmpty(),
  body("cedula").optional().isLength({ min: 8 }),
  body("email").optional().isEmail(),
  body("especialidad").optional().notEmpty()
];
