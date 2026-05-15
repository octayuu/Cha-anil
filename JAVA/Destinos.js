// Fade-in body
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});


// =========================
// CARRUSEL
// =========================
const track = document.querySelector(".carousel-track");
const images = document.querySelectorAll(".carousel-track img");

let index = 0;

if (track && images.length > 0) {

    document.querySelector(".next")?.addEventListener("click", () => {
        index++;
        if (index >= images.length) index = 0;
        update();
    });

    document.querySelector(".prev")?.addEventListener("click", () => {
        index--;
        if (index < 0) index = images.length - 1;
        update();
    });

    function update() {
        const width = images[0].clientWidth;
        track.style.transform = `translateX(-${index * width}px)`;
    }
}


// =========================
// BOTÓN DESTINO
// =========================
document.getElementById("btnDestino")?.addEventListener("click", () => {
    window.location.href = "Servicios.html";
});


// =========================
// SCROLL REVEAL
// =========================
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const elementos = document.querySelectorAll('.reveal');

function mostrarScroll() {
    const scrollTop = window.innerHeight;

    elementos.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < scrollTop - 100) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', mostrarScroll);
mostrarScroll();