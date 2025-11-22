import jwt from "jsonwebtoken";
import Usuario from "../models/Usuario.js";

// Middleware para proteger rutas privadas
export const proteger = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decodificado = jwt.verify(token, process.env.JWT_SECRET);

      req.usuario = await Usuario.findById(decodificado.id).select("-contraseña");
      next();
    } catch (error) {
      return res.status(401).json({ mensaje: "Token no válido o expirado" });
    }
  }

  if (!token) {
    return res.status(401).json({ mensaje: "No autorizado, falta token" });
  }
};
