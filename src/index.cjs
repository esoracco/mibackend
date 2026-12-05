//1 Importar las librerías
const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const morgan = require('morgan');

//importamos la ruta de usuarios
const usersRoutes = require('./router/usersRoutes.cjs');

//2. Creamos la app
const app = express();

//3. Middleware
//3.1 Front
const publicPath = path.join(__dirname, 'public');
console.log('Ruta buscada:', publicPath);
console.log('Existe public?:', fs.existsSync(publicPath));
if (fs.existsSync(publicPath)) {
  console.log('Contenido de public:', fs.readdirSync(publicPath));
}

app.use(express.static(publicPath));

//3.2 Back
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

//rutas de Api
//enviamos a la req al enrutador de usuarios
app.use('/user', usersRoutes);

//Exportamos la app
module.exports = app;