import jwt from "jsonwebtoken";
export const auth = (req, _res, next) => {
  const h = req.headers.authorization || "";
  const [, token] = h.split(" ");
  if (!token) return next({ status: 401, message: "Token requerido" });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // { id, role, nombre, email }
    next();
  } catch {
    next({ status: 401, message: "Token inválido o expirado" });
  }
};
export const authorize = (...roles) => (req, _res, next) => {
  if (!req.user) return next({ status: 401, message: "No autenticado" });
  if (!roles.includes(req.user.role)) return next({ status: 403, message: "Sin permisos" });
  next();
};
