//1. importamos el modelo de usuario
const User = require('../model/userModel.cjs');

// 2. importamos bcrypt para encriptar la contraseña
const bcrypt = require('bcrypt');

//importamos la funcion envir mail al usuario creado
const { enviarMailUser } = require('../helpers/sendMail.cjs');

const userRegister = async (req, res) => {

  console.log(req.body);

  // Se puede crear nuevas varibales con la info del body
  const nombre = req.body.name;
  const correo = req.body.email;
  const contraseña = req.body.password;
  const país = req.body.country;
  const términos = req.body.terms;

  // Desestructurar el body: la info del req
  const { name, email, password, country, terms } = req.body;

  // Usar el password para encriptarlo
  //1 Genero la salt
  const saltRounds = 10;
  const salt = bcrypt.genSaltSync(saltRounds);

  console.log('La salt es: ', salt);

  //2. Encripto la contraseña
  const hashPassword = bcrypt.hashSync(password, salt);

  console.log('El password hash es: ', hashPassword);

//creamos un objeto del usuario nuevo
  const newUser = new User({
    name,
    email,
    password: hashPassword,
    country,
    terms
  }); 



  // Guardamos el user en la base de datos
  try {
    await newUser.save();

    // Envío de mail al user creado: orden correcto (name, email) y con await
    const confirmMailUser = await enviarMailUser(newUser.name, newUser.email);

    if (confirmMailUser) {
      console.log('Mail enviado correctamente al usuario');
    } else {
      console.log('Error al enviar el mail al usuario');
    }

    res.json({ message: 'Usuario creado correctamente', user: newUser });
  } catch (err) {
    console.log(err);
    res.json({ message: 'Error al crear el usuario', error: err });
  }
};

module.exports = { userRegister };