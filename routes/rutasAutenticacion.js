import express from "express";
import {
  registrarUsuario,
  iniciarSesion,
  cerrarSesion,
} from "../controllers/controladorAutenticacion.js";

const enrutador = express.Router();


enrutador.post("/registrar", registrarUsuario);
enrutador.post("/iniciar-sesion", iniciarSesion);
enrutador.post("/cerrar-sesion", cerrarSesion);

export default enrutador;
