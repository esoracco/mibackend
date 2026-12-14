console.log('Register Page Loaded');

// 1. Capturamos el formulario y los elementos de mensajes
const registerForm = document.getElementById('registerForm');
const emailError = document.querySelector('[data-error-for="email"]');
const registerSuccess = document.getElementById('registerSuccess');
const registerError = document.getElementById('registerError');

// 2. Asignamos el evento submit al formulario
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Limpiamos mensajes previos antes de enviar
  if (emailError) emailError.textContent = '';
  if (registerSuccess) registerSuccess.hidden = true;
  if (registerError) {
    registerError.hidden = true;
    registerError.textContent = '';
  }

  // 3. Capturamos los datos del formulario y los convertimos a objeto
  const formData = new FormData(registerForm);
  const data = Object.fromEntries(formData.entries());

  // Aseguramos que el checkbox terms viaje como booleano (true/false)
  data.terms = formData.has('terms');

  console.log('Datos listos para enviar:', data);

  // 4. Enviamos los datos al back en formato JSON
  fetch('/user/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
    .then(async (res) => {
      const respuesta = await res.json();
      // Si el servidor devuelve error (ej. 409 correo ya existe), lo mandamos al .catch
      if (!res.ok) {
        throw new Error(respuesta.message || 'Error al registrar usuario');
      }
      return respuesta;
    })
    .then((respuesta) => {
      console.log('Respuesta del servidor:', respuesta);
      if (registerSuccess) registerSuccess.hidden = false;
      setTimeout(() => {
        window.location.href = respuesta.redirect || '/pages/success.html';
      }, 1200);
    })
    .catch((err) => {
      console.error(err);
      // Mostramos el error debajo del input de correo y en el recuadro rojo destacado
      if (emailError) emailError.textContent = err.message;
      if (registerError) {
        registerError.textContent = `⚠️ ${err.message}`;
        registerError.hidden = false;
      }
    });
});