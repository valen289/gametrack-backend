import mongoose from "mongoose";

const juegoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  genero: { type: String, required: true },
  descripcion: { type: String },
  anoLanzamiento: { type: Number },
  urlImagen: { type: String },
  status: { type: String, default: "Pendiente" },
  horas: { type: Number, default: 0 },
  rating: { type: Number, default: 0, min: 0, max: 5 }, 
});

const Juego = mongoose.model("Juego", juegoSchema);
export default Juego;
