import * as service from "../services/clienteService.js";
export const create = async (req, res, next) => { try { res.status(201).json(await service.createCliente(req.body)); } catch (e) { next(e); } };
export const list   = async (req, res, next) => { try { res.json(await service.listClientes()); } catch (e) { next(e); } };
export const get    = async (req, res, next) => { try { const c = await service.getCliente(req.params.id); if (!c) return res.status(404).json({ message: "Cliente no encontrado" }); res.json(c);} catch (e) { next(e); } };
export const update = async (req, res, next) => { try { const c = await service.updateCliente(req.params.id, req.body); if (!c) return res.status(404).json({ message: "Cliente no encontrado" }); res.json(c);} catch (e) { next(e); } };
export const remove = async (req, res, next) => { try { const ok = await service.deleteCliente(req.params.id); if (!ok) return res.status(404).json({ message: "Cliente no encontrado" }); res.status(204).send(); } catch (e) { next(e); } };
