import mongoose from "mongoose";

const conectarBD = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB conectado correctamente");
  } catch (error) {
    console.error("❌ Error al conectar con MongoDB:", error.message);
    process.exit(1); // Detiene la ejecución si falla la conexión
  }
};

export default conectarBD;
