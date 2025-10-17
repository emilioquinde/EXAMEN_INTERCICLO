import * as service from "../services/ticketService.js";
export const create = async (req, res, next) => { try { res.status(201).json(await service.createTicket(req.body)); } catch (e) { next(e); } };
export const list   = async (req, res, next) => { try { const { estado, prioridad, page, size } = req.query; res.json(await service.listTickets({ estado, prioridad, page, size })); } catch (e) { next(e); } };
export const get    = async (req, res, next) => { try { const t = await service.getTicket(req.params.id); if (!t) return res.status(404).json({ message: "Ticket no encontrado" }); res.json(t);} catch (e) { next(e); } };
export const update = async (req, res, next) => { try { const t = await service.updateTicket(req.params.id, req.body); if (!t) return res.status(404).json({ message: "Ticket no encontrado" }); res.json(t);} catch (e) { next(e); } };
export const remove = async (req, res, next) => { try { const ok = await service.deleteTicket(req.params.id); if (!ok) return res.status(404).json({ message: "Ticket no encontrado" }); res.status(204).send(); } catch (e) { next(e); } };
