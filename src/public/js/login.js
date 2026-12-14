const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const submitBtn = document.getElementById('submitBtn');
const loginSuccess = document.getElementById('loginSuccess');

// Mostrar / ocultar contraseña con el botón del ojito
if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePasswordBtn.setAttribute('aria-pressed', String(isPassword));
  });
}

// Helper para mostrar errores debajo de cada input
const setFieldError = (fieldName, message) => {
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorEl) errorEl.textContent = message;
};

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    setFieldError('email', '');
    setFieldError('password', '');
    if (loginSuccess) loginSuccess.hidden = true;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Validación básica en el front
    if (!email) {
      setFieldError('email', 'Ingresa tu correo electrónico');
      return;
    }
    if (!password || password.length < 6) {
      setFieldError('password', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Iniciando sesión...';

    try {
      const res = await fetch('/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Correo o contraseña incorrectos');
      }

      // Mostrar mensaje verde que ya tienes en el HTML y redirigir
      if (loginSuccess) loginSuccess.hidden = false;
      setTimeout(() => {
        window.location.href = '/index.html';
      }, 1200);
    } catch (err) {
      setFieldError('password', err.message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Iniciar sesión';
    }
  });
}