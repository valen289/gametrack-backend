//  Manejador de errores global
export const manejadorDeErrores = (error, req, res, next) => {
  console.error(error.stack);
  res.status(500).json({ mensaje: "Error interno del servidor" });
};
