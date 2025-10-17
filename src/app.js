import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import dotenv from "dotenv";

dotenv.config();
const swaggerDoc = YAML.load("./src/docs/openapi.yaml");

const app = express();

// Seguridad y utilidades
app.use(helmet());
app.use(morgan("dev"));
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") || "*", credentials: false }));
app.use(express.json({ limit: "200kb" }));

// Rate limit en /api y /auth
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }); // 300 req / 15 min por IP
app.use("/api", limiter);
app.use("/auth", limiter);

// Docs públicas
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));

// Rutas
app.use("/api", routes);

// Errores
app.use(notFound);
app.use(errorHandler);

export default app;
