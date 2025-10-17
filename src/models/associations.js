import { Cliente } from "./Cliente.js";
import { Tecnico } from "./Tecnico.js";
import { Ticket } from "./Ticket.js";
Cliente.hasMany(Ticket, { foreignKey: "clienteId", onDelete: "RESTRICT" });
Ticket.belongsTo(Cliente, { foreignKey: "clienteId" });
Tecnico.hasMany(Ticket, { foreignKey: "tecnicoId", onDelete: "RESTRICT" });
Ticket.belongsTo(Tecnico, { foreignKey: "tecnicoId" });
export { Cliente, Tecnico, Ticket };
