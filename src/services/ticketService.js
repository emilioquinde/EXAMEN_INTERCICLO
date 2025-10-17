import { Ticket } from "../models/Ticket.js";
import { Cliente } from "../models/Cliente.js";
import { Tecnico } from "../models/Tecnico.js";
export const createTicket = async (data) => {
  const cliente = await Cliente.findByPk(data.clienteId);
  if (!cliente) throw { status: 400, message: "clienteId no existe" };
  const tecnico = await Tecnico.findByPk(data.tecnicoId);
  if (!tecnico) throw { status: 400, message: "tecnicoId no existe" };
  return Ticket.create(data);
};
export const listTickets = async ({ estado, prioridad, page = 1, size = 10 }) => {
  const where = {};
  if (estado) where.estado = estado;
  if (prioridad) where.prioridad = prioridad;
  const offset = (page - 1) * size;
  const { rows, count } = await Ticket.findAndCountAll({
    where,
    include: [{ model: Cliente }, { model: Tecnico }],
    limit: size, offset,
    order: [["createdAt","DESC"]]
  });
  return { data: rows, meta: { total: count, page, size, pages: Math.ceil(count/size) } };
};
export const getTicket = async (id) => Ticket.findByPk(id, { include: [Cliente, Tecnico] });
export const updateTicket = async (id, data) => {
  if (data.clienteId) {
    const c = await Cliente.findByPk(data.clienteId);
    if (!c) throw { status: 400, message: "clienteId no existe" };
  }
  if (data.tecnicoId) {
    const t = await Tecnico.findByPk(data.tecnicoId);
    if (!t) throw { status: 400, message: "tecnicoId no existe" };
  }
  const ticket = await Ticket.findByPk(id);
  if (!ticket) return null;
  await ticket.update(data);
  return getTicket(id);
};
export const deleteTicket = async (id) => {
  const t = await Ticket.findByPk(id);
  if (!t) return false;
  await t.destroy();
  return true;
};
