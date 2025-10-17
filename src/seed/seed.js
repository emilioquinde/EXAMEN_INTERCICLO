import { sequelize } from "../config/database.js";
import "../models/associations.js";
import { Cliente } from "../models/Cliente.js";
import { Tecnico } from "../models/Tecnico.js";
import { Ticket } from "../models/Ticket.js";

(async () => {
  await sequelize.sync({ force: true });

  const [admin, tec] = await Promise.all([
    Tecnico.create({ nombre: "Admin", cedula: "9999999999", email: "admin@tech.com", especialidad: "Sistemas", role: "ADMIN",  password: "Admin123*" }),
    Tecnico.create({ nombre: "Carlos Ruiz", cedula: "0607080910", email: "carlos@tech.com", especialidad: "Redes", role: "TECNICO", password: "Carlos123*" })
  ]);

  const [c1, c2] = await Promise.all([
    Cliente.create({ nombre: "Ana Pérez", cedula: "0102030405", email: "ana@correo.com", telefono: "099111222", direccion: "Av. Siempre Viva" }),
    Cliente.create({ nombre: "Luis Gómez", cedula: "1102030405", email: "luis@correo.com", telefono: "098333444", direccion: "Calle Sol" })
  ]);

  await Promise.all([
    Ticket.create({ titulo: "No conecta WiFi", descripcion: "Falla intermitente", prioridad: "ALTA", estado: "ABIERTO", clienteId: c1.id, tecnicoId: tec.id }),
    Ticket.create({ titulo: "PC lenta", descripcion: "Revisión general", prioridad: "MEDIA", estado: "EN_PROCESO", clienteId: c2.id, tecnicoId: tec.id })
  ]);

  console.log("Seed con seguridad listo.");
  process.exit(0);
})();
