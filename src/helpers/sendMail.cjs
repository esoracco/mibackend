//importamos nodemailer para enviar mails

const nodemailer = require('nodemailer');

//importamos el archivo.env
const dotenv = require('dotenv');
dotenv.config();

//importamos juicejs para la plantilla de

//creamos la funcion enviarMailUser para enviar un mail al usuario creado
const enviarMailUser = async (name, email) => {


    // Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

try {
  
    const info = await transporter.sendMail({
  from: `"FastBite 🍕" <${process.env.EMAIL_USER}>`,
  to: email,
  subject: `¡Hola ${name}! Tu pedido está en camino 🍔`,
  text: `Hola ${name}, gracias por tu pedido en FastBite. Pronto estará en tu puerta.`,
  html: `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>FastBite</title>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    /* ============ RESET ============ */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      background-color: #f7f7f9;
      font-family: 'Poppins', Arial, sans-serif;
    }

    /* ============ VARIABLES (FastBite) ============ */
    :root {
      --color-primary: #FF5A1F;
      --color-primary-dark: #e04a12;
      --color-secondary: #1F2937;
      --color-secondary-dark: #111827;
      --color-accent: #FFB703;
      --color-text: #1F2937;
      --color-text-muted: #6B7280;
      --color-text-light: #FFFFFF;
      --color-bg-alt: #F3F4F6;
      --radius-lg: 16px;
      --radius-full: 9999px;
    }

    /* ============ LAYOUT ============ */
    .email-wrapper {
      width: 100%;
      background-color: #f7f7f9;
      padding: 32px 16px;
    }
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
    }

    /* ============ HEADER / HERO ============ */
    .page-hero {
      background: linear-gradient(135deg, #1F2937 0%, #111827 100%);
      color: #ffffff;
      padding: 40px 32px;
      text-align: center;
    }
    .logo {
      display: inline-block;
      font-size: 26px;
      font-weight: 800;
      color: #ffffff;
      text-decoration: none;
      margin-bottom: 24px;
    }
    .logo strong { color: #FF5A1F; }
    .logo-icon { font-size: 28px; margin-right: 6px; }

    .badge {
      display: inline-block;
      background: rgba(255, 90, 31, 0.18);
      color: #FFB703;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 14px;
      border-radius: 9999px;
      margin-bottom: 16px;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }

    .hero-title {
      color: #ffffff;
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 12px;
      line-height: 1.25;
    }
    .hero-subtitle {
      color: rgba(255, 255, 255, 0.75);
      font-size: 16px;
      font-weight: 300;
      margin: 0;
      line-height: 1.6;
    }

    /* ============ BODY ============ */
    .email-body {
      padding: 40px 32px;
      color: #1F2937;
      font-size: 16px;
      line-height: 1.7;
    }
    .email-body p { margin: 0 0 16px; }
    .email-body p:last-child { margin-bottom: 0; }
    .text-muted { color: #6B7280; }

    /* ============ ORDER CARD ============ */
    .order-card {
      background: #F3F4F6;
      border-radius: 16px;
      padding: 24px;
      margin: 24px 0;
    }
    .order-card__title {
      font-size: 14px;
      font-weight: 600;
      color: #6B7280;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0 0 16px;
    }
    .order-item {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid #E5E7EB;
      font-size: 15px;
      color: #1F2937;
    }
    .order-item:last-child { border-bottom: none; }
    .order-total {
      display: flex;
      justify-content: space-between;
      padding-top: 16px;
      margin-top: 8px;
      border-top: 2px solid #1F2937;
      font-weight: 700;
      font-size: 18px;
      color: #1F2937;
    }
    .order-total span:last-child { color: #FF5A1F; }

    /* ============ BUTTONS ============ */
    .btn {
      display: inline-block;
      padding: 14px 28px;
      border-radius: 9999px;
      font-family: 'Poppins', Arial, sans-serif;
      font-size: 15px;
      font-weight: 600;
      text-decoration: none;
      text-align: center;
      transition: all 0.2s ease;
      margin: 6px 4px;
    }
    .btn--primary {
      background: #FF5A1F;
      color: #ffffff !important;
    }
    .btn--outline {
      background: transparent;
      color: #FF5A1F !important;
      border: 2px solid #FF5A1F;
    }

    .actions {
      text-align: center;
      margin: 32px 0 8px;
    }

    /* ============ FOOTER ============ */
    .email-footer {
      background: #F3F4F6;
      padding: 28px 32px;
      text-align: center;
      font-size: 13px;
      color: #6B7280;
      line-height: 1.6;
    }
    .email-footer a { color: #FF5A1F; text-decoration: none; }
    .footer-social {
      margin-bottom: 12px;
      font-size: 20px;
      letter-spacing: 8px;
    }
    .footer-divider {
      height: 1px;
      background: #E5E7EB;
      margin: 16px 0;
      border: none;
    }

    /* ============ RESPONSIVE ============ */
    @media only screen and (max-width: 600px) {
      .email-wrapper { padding: 16px 8px !important; }
      .page-hero { padding: 32px 20px !important; }
      .email-body { padding: 28px 20px !important; }
      .hero-title { font-size: 22px !important; }
      .email-footer { padding: 24px 20px !important; }
      .btn { display: block !important; width: 100% !important; box-sizing: border-box; }
    }
  </style>
</head>
<body>
  <div class="email-wrapper">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
      <tr>
        <td align="center">
          <div class="email-container">

            <!-- HEADER / HERO -->
            <div class="page-hero">
              <a href="https://fastbite.com" class="logo">
                <span class="logo-icon">🍕</span>Fast<strong>Bite</strong>
              </a>
              <div class="badge">Pedido confirmado</div>
              <h1 class="hero-title">¡Hola, ${name}! 👋</h1>
              <p class="hero-subtitle">
                Gracias por tu pedido. Estamos preparando todo para que llegue calentito a tu puerta.
              </p>
            </div>

            <!-- BODY -->
            <div class="email-body">
              <p>Hola <strong>${name}</strong>,</p>
              <p class="text-muted">
                Hemos recibido tu pedido correctamente. Aquí tienes el resumen:
              </p>

              <!-- ORDER CARD -->
              <div class="order-card">
                <p class="order-card__title">Resumen del pedido</p>
                <div class="order-item">
                  <span>🍕 Pizza Margherita x1</span>
                  <span>$9.990</span>
                </div>
                <div class="order-item">
                  <span>🍔 Burger Clásica x2</span>
                  <span>$15.980</span>
                </div>
                <div class="order-item">
                  <span>🥤 Bebida 500ml x2</span>
                  <span>$4.000</span>
                </div>
                <div class="order-total">
                  <span>Total</span>
                  <span>$29.970</span>
                </div>
              </div>

              <p class="text-muted">
                Tiempo estimado de entrega: <strong style="color:#1F2937;">35–45 min</strong>.
                Podrás seguir el estado de tu pedido en tiempo real.
              </p>

              <!-- ACTIONS -->
              <div class="actions">
                <a href="https://fastbite.com/order" class="btn btn--primary">📦 Ver mi pedido</a>
                <a href="https://fastbite.com/menu" class="btn btn--outline">🍕 Ver el menú</a>
              </div>
            </div>

            <!-- FOOTER -->
            <div class="email-footer">
              <div class="footer-social">🍕 🍔 🥤</div>
              <p style="margin:0 0 8px;">
                <strong style="color:#1F2937;">FastBite</strong> — Comida rápida, sin vueltas.
              </p>
              <hr class="footer-divider">
              <p style="margin:0; font-size:12px;">
                ¿Dudas? Escríbenos a
                <a href="mailto:soporte@fastbite.com">soporte@fastbite.com</a>
              </p>
              <p style="margin:8px 0 0; font-size:11px; color:#9CA3AF;">
                © ${new Date().getFullYear()} FastBite. Todos los derechos reservados.
              </p>
            </div>

          </div>
        </td>
      </tr>
    </table>
  </div>
</body>
</html>
  `,
});
console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  return true;
} catch (err) {
  console.error("Error while sending mail:", err);
  return false;
}   
}

//exportamos la funcion enviarMailUser para poder usarla en el controlador
module.exports = { enviarMailUser };