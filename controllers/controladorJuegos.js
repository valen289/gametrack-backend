import Juego from "../models/Juego.js";

//  Crear nuevo juego
export const agregarJuego = async (req, res) => {
  try {
    const nuevo = new Juego({
      titulo: req.body.titulo,
      genero: req.body.genero,
      descripcion: req.body.descripcion || "",
      anoLanzamiento: Number(req.body.anoLanzamiento) || null,
      urlImagen: req.body.urlImagen || "",
      status: req.body.status || "Pendiente",
      horas: Number(req.body.horas) || 0,
      rating: Number(req.body.rating) || 0,
    });

    const guardado = await nuevo.save();
    res.status(201).json(guardado);
  } catch (error) {
    console.error("❌ Error al agregar:", error);
    res.status(500).json({ mensaje: "Error al agregar el juego", error: error.message });
  }
};

//  Actualizar juego
export const actualizarJuego = async (req, res) => {
  try {
    const { id } = req.params;

    const datos = {
      titulo: req.body.titulo,
      genero: req.body.genero,
      descripcion: req.body.descripcion || "",
      anoLanzamiento: Number(req.body.anoLanzamiento) || null,
      urlImagen: req.body.urlImagen || "",
      status: req.body.status || "Pendiente",
      horas: Number(req.body.horas) || 0,
      rating: Number(req.body.rating) || 0,
    };

    const actualizado = await Juego.findByIdAndUpdate(id, datos, {
      new: true,
      runValidators: true,
    });

    if (!actualizado) {
      return res.status(404).json({ mensaje: "Juego no encontrado" });
    }

    res.json(actualizado);
  } catch (error) {
    console.error(" Error al actualizar:", error);
    res.status(500).json({ mensaje: "Error al actualizar el juego", error: error.message });
  }
};

//  Eliminar juego
export const eliminarJuego = async (req, res) => {
  try {
    const eliminado = await Juego.findByIdAndDelete(req.params.id);
   if (!eliminado) {
  console.error(" ID no encontrado:", req.params.id);
  return res.status(404).json({ mensaje: "Juego no encontrado" });
}

    
    res.json({ mensaje: "Juego eliminado", id: req.params.id });
  } catch (error) {
    console.error(" Error al eliminar:", error);
    res.status(500).json({ mensaje: error.message });
  }
};

//  Obtener todos
export const obtenerJuegos = async (req, res) => {
  try {
    const juegos = await Juego.find();
    res.json(juegos);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};
