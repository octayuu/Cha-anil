function abrirPanel(tipo) {
  const panel = document.getElementById("panel");
  const contenido = document.getElementById("contenido-panel");

  let html = "";

  if (tipo === "instagram") {
    html = `
      <h2><i class="fab fa-instagram"></i> Instagram</h2>
      <p>Síguenos escaneando o entra directamente:</p>

      <img src="Imagenes/QR_CHAN.jpg" class="qr">

      <a href="https://www.instagram.com/experiencia_cha.anil/" target="_blank" class="btn">
        Ir a Instagram
      </a>
    `;
  }

  if (tipo === "correo") {
    html = `
<h2><i class="fas fa-envelope"></i> Correo</h2>
<p>Escríbenos directamente:</p>

<a href="https://mail.google.com/mail/?view=cm&fs=1&to=experienciachaanilatencion@gmail.com" target="_blank" class="btn">
  Enviar correo
</a>
</a>
    `;
  }

  if (tipo === "telefono") {
    html = `
      <h2><i class="fas fa-phone"></i> Teléfono</h2>
      <p>Llámanos:</p>

      <div class="texto-contacto">
        +52 55 4787 2145
      </div>
    `;
  }

  if (tipo === "ubicacion") {
    html = `
      <h2><i class="fas fa-map-marker-alt"></i> Ubicación</h2>
      <p>Encuéntranos aquí:</p>

      <a href="https://maps.app.goo.gl/y5Ss4rP1yguZR1cH7" target="_blank" class="btn">
        Abrir en Google Maps
      </a>
    `;
  }

  contenido.innerHTML = html;
  panel.classList.add("activo");
}

function cerrarPanel() {
  document.getElementById("panel").classList.remove("activo");
}