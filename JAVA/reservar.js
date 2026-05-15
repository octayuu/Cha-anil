document.addEventListener("DOMContentLoaded", () => {

const { jsPDF } = window.jspdf;

/* =========================
   PAQUETES
========================= */
const paquetes = [
{
id: 1,
nombre: "EXPERIENCIA CONEXION",
precio: 253680,
descripcion: "Equipos de 15 personas\nIncluye vuelos, hospedaje y actividades",
resumen: `
Programa empresarial diseñado para equipos pequeños de 15 integrantes.

✈︎ Vuelos ida y regreso  
☰ Hospedaje (3 Días, 2 Noches)  
☷ Alimentación completa  
▣ Salas y jardines  
◆ Logística integral  

Duración: 3 días / 2 noches
`
},
{
id: 2,
nombre: "EXPERIENCIA INTEGRACION",
precio: 338240,
descripcion: "Equipos de 20 personas\nEnfoque en colaboración estratégica",
resumen: `
Experiencia enfocada en equipos medianos de 20 personas.

✈︎ Vuelos ida y regreso  
☰ Hospedaje (3 Días, 2 Noches)  
☷ Alimentación completa  
▣ Salas y jardines  
◆ Logística integral  

Duración: 3 días / 2 noches
`
},
{
id: 3,
nombre: "EXPERIENCIA TRANSFORMACION",
precio: 507360,
descripcion: "Equipos de 30 personas\nTransformación organizacional",
resumen: `
Programa premium de alto impacto para equipos grandes.

✈︎ Vuelos ida y regreso  
☰ Hospedaje (3 Días, 2 Noches)  
☷ Alimentación completa  
▣ Salas y jardines  
◆ Logística integral  

Duración: 3 días / 2 noches
`
}
];
function formatearDescripcion(texto) {

    const lineas = texto
        .trim()
        .split("\n")
        .map(l => l.trim())
        .filter(l => l);

    let intro = "";
    let features = [];
    let duracion = "";

    lineas.forEach(l => {

        if (l.includes("Vuelos") ||
            l.includes("Hospedaje") ||
            l.includes("Alimentación") ||
            l.includes("Salas") ||
            l.includes("Logística")) {

            features.push(l);

        } else if (l.toLowerCase().includes("duración")) {
            duracion = l;

        } else {
            intro += `<p>${l}</p>`;
        }
    });

    return `
        ${intro}

        <div class="features">
            ${features.map(f => `
                <div class="feature-item">
                    <span>•</span>
                    <div>${f}</div>
                </div>
            `).join("")}
        </div>

        <div class="duracion">${duracion}</div>
    `;
}

let seleccionado = null;

/* =========================
   ELEMENTOS
========================= */
const grid = document.getElementById("paquetesGrid");
const detalle = document.getElementById("detalle");
const pago = document.getElementById("pago");

/* =========================
   RENDER
========================= */
paquetes.forEach(p => {
grid.innerHTML += `
<div class="paquete-card">
<h3>${p.nombre}</h3>
<p class="paquete-precio">$${p.precio.toLocaleString()}</p>
<div class="descripcion">${p.descripcion}</div>
<button class="btn-paquete" data-id="${p.id}">Reservar experiencia</button>
</div>
`;
});

/* =========================
   SELECCIÓN
========================= */
document.querySelectorAll(".btn-paquete").forEach(btn => {
btn.addEventListener("click", () => {

seleccionado = paquetes.find(p => p.id == btn.dataset.id);

detalle.classList.remove("hidden");
pago.classList.add("hidden");

nombrePaquete.textContent = seleccionado.nombre;
descripcionPaquete.innerHTML = formatearDescripcion(seleccionado.resumen);

precioBase.textContent = `$${seleccionado.precio.toLocaleString()}`;
total.textContent = `$${seleccionado.precio.toLocaleString()}`;

detalle.scrollIntoView({ behavior: "smooth" });

});
});

/* =========================
   FECHAS
========================= */
fechaInicio.addEventListener("change", () => {
let inicio = new Date(fechaInicio.value);
let fin = new Date(inicio);
fin.setDate(fin.getDate() + 2);
fechaFin.value = fin.toISOString().split("T")[0];
});

/* =========================
   VALIDAR FORM
========================= */
function validarFormulario() {
const campos = ["empresa","nombre","correo","telefono","fechaInicio"];

for (let id of campos) {
const el = document.getElementById(id);
if (!el || !el.value.trim()) {
alert("Completa todos los campos");
return false;
}
}
return true;
}

/* =========================
   CONTINUAR
========================= */
document.getElementById("continuarBtn").onclick = () => {
if (!validarFormulario()) return;

detalle.classList.add("hidden");
pago.classList.remove("hidden");
pago.scrollIntoView({ behavior: "smooth" });
};

/* =========================
   CAMPO PAGO DINÁMICO
========================= */
document.querySelectorAll("input[name='pago']").forEach(radio => {
radio.addEventListener("change", () => {

let extra = document.getElementById("camposPago");

if (!extra) {
extra = document.createElement("div");
extra.id = "camposPago";
document.querySelector("#pago .card").appendChild(extra);
}

if (radio.value === "Transferencia") {

const referencia = "REF-" + Math.floor(Math.random()*999999);

extra.innerHTML = `
<label>Banco</label>
<select id="banco">
<option value="">Selecciona banco</option>
<option>BBVA</option>
<option>Santander</option>
<option>HSBC</option>
<option>Scotiabank</option>
</select>

<label>CLABE</label>
<input type="text" value="012345678901234567" readonly>

<label>Referencia</label>
<input type="text" value="${referencia}" readonly>
`;
}

if (radio.value === "Debito" || radio.value === "Credito") {
extra.innerHTML = `
<input type="text" placeholder="Número de tarjeta">
<input type="text" placeholder="Nombre en tarjeta">
<input type="text" placeholder="MM/AA">
<input type="text" placeholder="CVV">
`;
}

});
});

/* =========================
   VALIDAR PAGO
========================= */
function validarPago() {

const metodo = document.querySelector("input[name='pago']:checked");
if (!metodo) {
alert("Selecciona método de pago");
return false;
}

const extra = document.getElementById("camposPago");

if (metodo.value === "Transferencia") {
const banco = document.getElementById("banco");
if (!banco?.value) {
alert("Selecciona banco");
return false;
}
}

if (metodo.value === "Debito" || metodo.value === "Credito") {
if (extra) {
const inputs = extra.querySelectorAll("input");
for (let i of inputs) {
if (!i.value.trim()) {
alert("Completa datos de tarjeta");
return false;
}
}
}
}

return true;
}

/* =========================
   CONFIRMAR + PDF (ARREGLADO)
========================= */
document.getElementById("confirmarBtn").onclick = () => {

if (!seleccionado) {
    alert("Selecciona paquete");
    return;
}

if (!validarPago()) return;

const metodo = document.querySelector("input[name='pago']:checked").value;

const doc = new jsPDF();

/* COLORES */
const morado = [123, 44, 255];
const negro = [15, 15, 15];
const gris = [180,180,180];

const fecha = new Date();
const fechaTexto = fecha.toLocaleDateString();

/* =========================
   FONDO GENERAL
========================= */
doc.setFillColor(...negro);
doc.rect(0, 0, 210, 297, "F");

/* =========================
   HEADER GRADIENT FAKE
========================= */
doc.setFillColor(90, 30, 200);
doc.rect(0, 0, 210, 20, "F");

doc.setFillColor(...morado);
doc.rect(0, 20, 210, 15, "F");

doc.setTextColor(255,255,255);
doc.setFontSize(18);
doc.text("CHA'ANIL", 20, 22);

doc.setFontSize(9);
doc.text("Experiencias empresariales premium", 20, 30);

/* =========================
   BLOQUE FACTURA
========================= */
doc.setFillColor(255,255,255);
doc.roundedRect(15, 45, 180, 230, 6, 6, "F");

/* =========================
   INFO SUPERIOR
========================= */
doc.setTextColor(0,0,0);

doc.setFontSize(10);
doc.text("Emitido por:", 25, 60);

doc.setFontSize(9);
doc.text("CHA'ANIL", 25, 66);
doc.text("Tel: +52 5547872145", 25, 71);
doc.text("experienciachaanilatencion@gmail.com", 25, 76);
doc.text("Condesa, CDMX", 25, 81);

/* FACTURA DERECHA */
doc.setFontSize(14);
doc.text("FACTURA", 150, 60);

doc.setFontSize(9);
doc.text(`Fecha: ${fechaTexto}`, 150, 66);
doc.text(`Folio: CH-${Math.floor(Math.random()*99999)}`, 150, 71);

/* LINEA */
doc.setDrawColor(220);
doc.line(25, 90, 185, 90);

/* =========================
   CLIENTE
========================= */
doc.setFontSize(10);
doc.text("Cliente", 25, 100);

doc.setFontSize(9);
doc.text(`Empresa: ${empresa.value}`, 25, 106);
doc.text(`Nombre: ${nombre.value}`, 25, 111);

/* =========================
   EXPERIENCIA (NUEVO)
========================= */
doc.setFillColor(245,245,245);
doc.roundedRect(25, 120, 160, 35, 4, 4, "F");

doc.setFontSize(10);
doc.text(seleccionado.nombre, 30, 130);

doc.setFontSize(8);
doc.setTextColor(80);
doc.text("Incluye:", 30, 138);

doc.setTextColor(0);

/* features */
const features = [
"Vuelos ida y regreso",
"Hospedaje 2 noches",
"Alimentación completa",
"Logística integral"
];

let fy = 143;
features.forEach(f => {
    doc.text(`• ${f}`, 30, fy);
    fy += 5;
});

/* =========================
   TABLA
========================= */
let y = 165;

doc.setFillColor(240,240,240);
doc.rect(25, y, 160, 10, "F");

doc.setFontSize(9);
doc.text("Concepto", 28, y+7);
doc.text("Cant.", 120, y+7);
doc.text("Precio", 180, y+7, { align: "right" });

y += 12;

doc.setFontSize(10);
doc.text(seleccionado.nombre, 28, y);
doc.text("1", 125, y);
doc.text(`$${seleccionado.precio.toLocaleString()}`, 180, y, { align: "right" });

/* =========================
   CALCULOS
========================= */
const subtotal = seleccionado.precio;
const iva = subtotal * 0.16;
const total = subtotal + iva;

/* =========================
   BOX TOTAL PRO
========================= */
let bx = 110;
let by = 185;

doc.setFillColor(20,20,20);
doc.roundedRect(bx, by, 75, 45, 5, 5, "F");

doc.setTextColor(255);
doc.setFontSize(9);

doc.text("Subtotal", bx+5, by+10);
doc.text(`$${subtotal.toLocaleString()}`, bx+70, by+10, { align: "right" });

doc.text("IVA 16%", bx+5, by+18);
doc.text(`$${iva.toLocaleString()}`, bx+70, by+18, { align: "right" });

doc.setDrawColor(80);
doc.line(bx+5, by+23, bx+70, by+23);

doc.setTextColor(...morado);
doc.setFontSize(12);

doc.text("TOTAL", bx+5, by+35);
doc.text(`$${total.toLocaleString()}`, bx+70, by+35, { align: "right" });

/* =========================
   PAGO
========================= */
doc.setTextColor(0);
doc.setFontSize(9);

doc.text(`Método de pago: ${metodo}`, 25, 245);

/* =========================
   QR
========================= */
const qrCanvas = document.createElement("canvas");

new QRCode(qrCanvas, {
    text: `https://chaanil.com/verificacion?total=${total}`,
    width: 100,
    height: 100
});

setTimeout(() => {

    doc.addImage(qrCanvas.toDataURL(), "PNG", 140, 235, 30, 30);

    /* FOOTER */
    doc.setFontSize(8);
    doc.setTextColor(120);

    doc.text("Gracias por confiar en CHA'ANIL", 25, 270);

    /* NOMBRE ARCHIVO */
    const nombreArchivo = `Chaanil_Experiencia_${seleccionado.nombre.replace(/\s+/g,"_")}_${fechaTexto.replace(/\//g,"-")}.pdf`;

    doc.save(nombreArchivo);

    window.location.href = "Gracias.html";

}, 500);

};
});