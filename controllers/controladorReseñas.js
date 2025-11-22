import Reseña from "../models/Reseña.js";

//  Obtener reseñas por juego
export const obtenerReseñas = async (req, res) => {
  try {
    const reseñas = await Reseña.find({ idJuego: req.params.idJuego });
    res.json(reseñas);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

//  Agregar una reseña
export const agregarReseña = async (req, res) => {
  try {
    const reseña = new Reseña({
      idJuego: req.params.idJuego,
      nombreUsuario: req.body.nombreUsuario,
      calificacion: req.body.calificacion,
      comentario: req.body.comentario,
    });

    const guardada = await reseña.save();
    res.json(guardada);
  } catch (error) {
    res.status(400).json({ mensaje: error.message });
  }

};

//  Editar reseña
export const actualizarReseña = async (req, res) => {
  try {
    const actualizada = await Reseña.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(actualizada);
  } catch (error) {
    res.status(400).json({ mensaje: error.message });
  }
};

//  Eliminar reseña
export const eliminarReseña = async (req, res) => {
  try {
    await Reseña.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Reseña eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};
