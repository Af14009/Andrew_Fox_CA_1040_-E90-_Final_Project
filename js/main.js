// I wanted to add a menu button for small screens
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  // This will tell screen readers if it's open
  if (navLinks.classList.contains("show")) {
    menuButton.setAttribute("aria-expanded", "true");
  } else {
    menuButton.setAttribute("aria-expanded", "false");
  }
});

//This simply keeps the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
