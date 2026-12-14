// 1. Importamos el modelo de usuario
const User = require('../model/userModel.cjs');

// 2. Importamos bcrypt para encriptar y comparar la contraseña
const bcrypt = require('bcrypt');

// 3. Importamos validationResult de express-validator
const { validationResult } = require('express-validator');

// 4. Importamos la función enviar mail al usuario creado
const { enviarMailUser } = require('../helpers/sendMail.cjs');

const userRegister = async (req, res) => {
  // Revisamos si express-validator encontró errores en los campos
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array()[0].msg,
      errors: errors.array()
    });
  }

  const { name, email, password, country, terms } = req.body;

  try {
    // Verificamos si el correo ya está registrado en la base de datos
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: 'Este correo ya está registrado. Intenta iniciar sesión.'
      });
    }

    // Encriptamos la contraseña
    const saltRounds = 10;
    const salt = bcrypt.genSaltSync(saltRounds);
    const hashPassword = bcrypt.hashSync(password, salt);

    // Creamos y guardamos el nuevo usuario
    const newUser = new User({
      name,
      email,
      password: hashPassword,
      country,
      terms
    });

    await newUser.save();

    // Envío de mail al user creado
    await enviarMailUser(newUser.name, newUser.email);

    return res.status(201).json({
      message: 'Usuario creado correctamente',
      redirect: '/pages/success.html'
    });
  } catch (err) {
    console.log(err);
    // Por si salta la restricción unique de MongoDB (código 11000)
    if (err.code === 11000) {
      return res.status(409).json({
        message: 'Este correo ya está registrado. Intenta iniciar sesión.'
      });
    }
    return res.status(400).json({ message: 'Error al crear el usuario', error: err });
  }
};

const userLogin = async (req, res) => {
  // Revisamos si express-validator encontró errores en email o password
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array()[0].msg,
      errors: errors.array()
    });
  }

  const { email, password } = req.body;

  try {
    // 1. Buscamos si existe un usuario con ese email
    const userFound = await User.findOne({ email });
    if (!userFound) {
      return res.status(401).json({ message: 'Correo o contraseña incorrectos' });
    }

    // 2. Comparamos la contraseña enviada con el hash guardado en MongoDB
    const isMatch = bcrypt.compareSync(password, userFound.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Correo o contraseña incorrectos' });
    }

    // 3. Login correcto
    return res.status(200).json({
      message: 'Inicio de sesión exitoso',
      user: {
        id: userFound._id,
        name: userFound.name,
        email: userFound.email
      }
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: 'Error en el servidor al iniciar sesión' });
  }
};

// Exportamos ambos controladores para poder usarlos en el router
module.exports = { userRegister, userLogin };