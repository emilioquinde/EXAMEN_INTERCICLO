import * as service from "../services/tecnicoService.js";
export const create = async (req, res, next) => { try { res.status(201).json(await service.createTecnico(req.body)); } catch (e) { next(e); } };
export const list   = async (req, res, next) => { try { res.json(await service.listTecnicos()); } catch (e) { next(e); } };
export const get    = async (req, res, next) => { try { const t = await service.getTecnico(req.params.id); if (!t) return res.status(404).json({ message: "Técnico no encontrado" }); res.json(t);} catch (e) { next(e); } };
export const update = async (req, res, next) => { try { const t = await service.updateTecnico(req.params.id, req.body); if (!t) return res.status(404).json({ message: "Técnico no encontrado" }); res.json(t);} catch (e) { next(e); } };
export const remove = async (req, res, next) => { try { const ok = await service.deleteTecnico(req.params.id); if (!ok) return res.status(404).json({ message: "Técnico no encontrado" }); res.status(204).send(); } catch (e) { next(e); } };
