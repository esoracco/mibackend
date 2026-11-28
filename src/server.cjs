// 1. Librerías
const dotenv = require('dotenv');
dotenv.config();

// Importamos la conexión a la base de datos
const { connectToMongoDB } = require('./conexion/conexion.cjs');

// 1.1 Puerto
const PORT = process.env.PORT || 3000;

// Conexión Local
const DB_MONGO_LOCAL = process.env.DB_MONGO_LOCAL;

// Conexión Atlas
const DB_MONGO_ATLAS = process.env.BD_MONGO_ATLAS;

// Importamos la app configurada
const app = require('./index.cjs');

// Conexión a la BD
connectToMongoDB(DB_MONGO_ATLAS);

// 2. Levantamos el servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});