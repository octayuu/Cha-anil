document.addEventListener("DOMContentLoaded", function() {
  document.body.classList.add("loaded");
});
window.addEventListener("scroll", () => {

  const header = document.querySelector("header");

  header.classList.toggle(
    "scrolled",
    window.scrollY > 40
  );

});