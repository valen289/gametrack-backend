import express from "express";
import {
  obtenerReseñas,
  agregarReseña,
  actualizarReseña,
  eliminarReseña,
} from "../controllers/controladorReseñas.js";

const router = express.Router();

// CRUD reseñas
router.get("/:idJuego", obtenerReseñas);
router.post("/:idJuego", agregarReseña);
router.put("/:id", actualizarReseña);
router.delete("/:id", eliminarReseña);

export default router;
