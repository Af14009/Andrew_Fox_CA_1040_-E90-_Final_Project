// menu button for small screens
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  // so screen readers know if it's open
  if (navLinks.classList.contains("show")) {
    menuButton.setAttribute("aria-expanded", "true");
  } else {
    menuButton.setAttribute("aria-expanded", "false");
  }
});

// keeps the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
