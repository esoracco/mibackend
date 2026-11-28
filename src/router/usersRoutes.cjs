// Importamos express y utilizamos su enrutador
const express = require('express');
const router = express.Router();

// Importamos el controlador ANTES de usar las rutas
const { userRegister } = require('../controllers/userController.cjs');

// Responde a la ruta /user/register y enviamos la req al controlador
router.post('/register', userRegister);

// Exportamos el router
module.exports = router;