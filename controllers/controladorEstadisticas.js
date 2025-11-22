import Juego from "../models/Juego.js";

export const obtenerEstadisticas = async (req, res) => {
  try {
    const juegos = await Juego.find();

    const total = juegos.length;

    const completados = juegos.filter(j => j.status === "Completado").length;

    const horasTotales = juegos.reduce((acc, j) => acc + (j.horas || 0), 0);

    const promedio =
      total > 0
        ? (juegos.reduce((acc, j) => acc + (j.rating || 0), 0) / total).toFixed(1)
        : 0;

    // Conteo real por estado
    const estados = ["Pendiente", "Jugando", "Completado", "Abandonado"];
    const porEstado = estados.map(e => ({
      estado: e,
      cantidad: juegos.filter(j => j.status === e).length,
    }));

    res.json({
      resumen: { total, completados, horasTotales, promedio },
      porEstado,
    });
  } catch (error) {
    console.error("Error estadísticas:", error);
    res.status(500).json({ mensaje: "Error al obtener estadísticas" });
  }
};
