const express = require('express');
const router = express.Router();

// Importamos express-validator y los controladores de usuario
const { check } = require('express-validator');
const { userRegister, userLogin } = require('../controllers/userController.cjs');

// Ruta de registro con validaciones de express-validator
router.post('/register', [
  check('name').isString().isLength({ min: 3, max: 30 }).withMessage('El nombre debe tener entre 3 y 30 caracteres'),
  check('email').isEmail().withMessage('Por favor, introduce un correo electrónico válido'),
  check('password').isLength({ min: 6, max: 12 }).withMessage('La contraseña debe tener entre 6 y 12 caracteres'),
  check('country').isString().notEmpty().withMessage('Por favor, selecciona un país'),
  check('terms').isBoolean().withMessage('Debes aceptar los términos y condiciones')
], userRegister);

// Ruta de inicio de sesión
router.post('/login', [
  check('email').isEmail().withMessage('Por favor, introduce un correo electrónico válido'),
  check('password').notEmpty().withMessage('Ingresa tu contraseña')
], userLogin);

// Exportamos el router
module.exports = router;