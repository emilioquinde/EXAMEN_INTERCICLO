import { Cliente } from "../models/Cliente.js";
export const createCliente = async (data) => Cliente.create(data);
export const listClientes = async () => Cliente.findAll();
export const getCliente = async (id) => Cliente.findByPk(id);
export const updateCliente = async (id, data) => {
  const c = await Cliente.findByPk(id);
  if (!c) return null;
  await c.update(data);
  return c;
};
export const deleteCliente = async (id) => {
  const c = await Cliente.findByPk(id);
  if (!c) return false;
  await c.destroy();
  return true;
};
