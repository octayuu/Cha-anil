document.addEventListener("DOMContentLoaded", () => {

  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, {
    threshold: 0.2
  });

  elements.forEach(el => observer.observe(el));

  // PARALLAX SUAVE EN HERO
  window.addEventListener("scroll", () => {
    const hero = document.querySelector(".hero");
    let offset = window.scrollY;
    hero.style.backgroundPositionY = offset * 0.4 + "px";
  });

});