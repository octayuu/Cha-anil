window.addEventListener("load", function() {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("fade-out");

    setTimeout(() => {
      console.log("Redirigiendo...");
      window.location.replace("./Principal.html");
    }, 1000);
    
  }, 3000);
});