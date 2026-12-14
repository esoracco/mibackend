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
app.use(express.static(path.join(__dirname, 'public')));
app.use('/pages', express.static(path.join(__dirname, 'public/pages')));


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