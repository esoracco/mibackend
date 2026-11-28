console.log('Register Page Loaded');

// Capturamos los datos del formulario de registro y lo enviamos al back

// 1. Capturamos el formulario
const registerForm = document.getElementById('registerForm');

// 2. Asignamos un evento al formulario
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // 3. Capturamos los datos del formulario y los convertimos a objeto
  const formData = new FormData(registerForm);
  const data = Object.fromEntries(formData.entries());

  // Aseguramos que el checkbox terms viaje como booleano (true/false)
  data.terms = formData.has('terms');

  console.log('Datos listos para enviar:', data);

  // 4. Enviamos los datos al back en formato JSON
  fetch('http://localhost:8080/user/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
    .then((res) => res.json())
    .then((respuesta) => {
      console.log('Respuesta del servidor:', respuesta);
    })
    .catch((err) => console.error(err));
});