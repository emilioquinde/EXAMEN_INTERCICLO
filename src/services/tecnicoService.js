import { Tecnico } from "../models/Tecnico.js";
export const createTecnico = async (data) => Tecnico.create(data);
export const listTecnicos = async () => Tecnico.findAll();
export const getTecnico = async (id) => Tecnico.findByPk(id);
export const updateTecnico = async (id, data) => {
  const t = await Tecnico.findByPk(id);
  if (!t) return null;
  await t.update(data);
  return t;
};
export const deleteTecnico = async (id) => {
  const t = await Tecnico.findByPk(id);
  if (!t) return false;
  await t.destroy();
  return true;
};
