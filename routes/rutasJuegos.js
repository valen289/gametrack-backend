import { Router } from "express";
import {
  obtenerJuegos,
  agregarJuego,
  actualizarJuego,
  eliminarJuego,
} from "../controllers/controladorJuegos.js";

const router = Router();

router.get("/", obtenerJuegos);
router.post("/", agregarJuego);
router.put("/:id", actualizarJuego);
router.delete("/:id", eliminarJuego);

export default router;
