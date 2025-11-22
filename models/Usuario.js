import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const esquemaUsuario = new mongoose.Schema({
  nombreUsuario: { type: String, required: true, unique: true },
  correo: { type: String, required: true, unique: true },
  contraseña: { type: String, required: true },
  rol: { type: String, enum: ["admin", "usuario"], default: "usuario" },
});

//  Encriptar la contraseña antes de guardar
esquemaUsuario.pre("save", async function (next) {
  if (!this.isModified("contraseña")) return next();
  const salt = await bcrypt.genSalt(10);
  this.contraseña = await bcrypt.hash(this.contraseña, salt);
  next();
});

//  Comparar contraseñas ingresadas
esquemaUsuario.methods.compararContraseña = async function (contraseñaIngresada) {
  return await bcrypt.compare(contraseñaIngresada, this.contraseña);
};

const Usuario = mongoose.model("Usuario", esquemaUsuario);
export default Usuario;
