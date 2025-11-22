import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import conectarBD from "./config/bd.js";

//  Rutas importadas
import rutasJuegos from "./routes/rutasJuegos.js";
import rutasReseñas from "./routes/rutasReseñas.js";
import rutasEstadisticas from "./routes/rutasEstadisticas.js";
import rutasAutenticacion from "./routes/rutasAutenticacion.js";

// Middleware
import { manejadorDeErrores } from "./middleware/manejadorDeErrores.js";

dotenv.config();
const app = express();

//  Middlewares globales
app.use(cors());
app.use(express.json());

//  Conexión a MongoDB
conectarBD();

// Rutas de la API
app.use("/api/juegos", rutasJuegos);
app.use("/api/reviews", rutasReseñas);
app.use("/api/estadisticas", rutasEstadisticas);
app.use("/api/autenticacion", rutasAutenticacion);

//  Manejador de errores (siempre al final)
app.use(manejadorDeErrores);

//  Iniciar servidor
const PUERTO = process.env.PORT || 5000;
app.listen(PUERTO, () => console.log(`✅ Servidor corriendo en el puerto ${PUERTO}`));
