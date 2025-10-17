import { Router } from "express";
import * as ctrl from "../controllers/tecnicoController.js";
import { createTecnicoRules, updateTecnicoRules } from "../validators/tecnicoValidator.js";
import { runValidation } from "../middlewares/validate.js";
import { authorize } from "../middlewares/auth.js";

const r = Router();
r.get("/", ctrl.list);
r.get("/:id", ctrl.get);
r.post("/", authorize("ADMIN"), createTecnicoRules, runValidation, ctrl.create);
r.put("/:id", authorize("ADMIN"), updateTecnicoRules, runValidation, ctrl.update);
r.delete("/:id", authorize("ADMIN"), ctrl.remove);
export default r;
