import mongoose from "mongoose";

const esquemaReseña = new mongoose.Schema({
  idJuego: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Juego",
    required: true,
  },
  nombreUsuario: { type: String, required: true },
  calificacion: { type: Number, required: true, min: 1, max: 10 },
  comentario: { type: String },
});

const Reseña = mongoose.model("Reseña", esquemaReseña);
export default Reseña;
