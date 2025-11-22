import jwt from "jsonwebtoken";
import Usuario from "../models/Usuario.js";

// Generar token
const generarToken = (id, rol) => {
  return jwt.sign({ id, rol }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

//  Registrar usuario
export const registrarUsuario = async (req, res) => {
  const { nombreUsuario, correo, contraseña, rol } = req.body;

  try {
    const existeUsuario = await Usuario.findOne({ correo });
    if (existeUsuario)
      return res.status(400).json({ mensaje: "El usuario ya existe" });

    const usuario = await Usuario.create({
      nombreUsuario,
      correo,
      contraseña,
      rol,
    });

    res.json({
      _id: usuario._id,
      nombreUsuario: usuario.nombreUsuario,
      correo: usuario.correo,
      rol: usuario.rol,
      token: generarToken(usuario._id, usuario.rol),
    });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

//  Iniciar sesión
export const iniciarSesion = async (req, res) => {
  const { correo, contraseña } = req.body;

  try {
    const usuario = await Usuario.findOne({ correo });
    if (usuario && (await usuario.compararContraseña(contraseña))) {
      res.json({
        _id: usuario._id,
        nombreUsuario: usuario.nombreUsuario,
        correo: usuario.correo,
        rol: usuario.rol,
        token: generarToken(usuario._id, usuario.rol),
      });
    } else {
      res.status(401).json({ mensaje: "Credenciales inválidas" });
    }
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

//  Cerrar sesión (solo el front-end elimina el token)
export const cerrarSesion = (req, res) => {
  res.json({ mensaje: "Sesión cerrada correctamente" });
};
