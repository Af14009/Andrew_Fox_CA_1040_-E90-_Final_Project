// Gallery page - filter buttons and the popup viewer

const buttons = document.querySelectorAll(".filter-buttons button");
const pictures = document.querySelectorAll(".gallery figure");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    const category = this.dataset.category;

    for (let j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("selected");
    }
    this.classList.add("selected");

    // This will hide any projects that aren't in the picked category
    for (let k = 0; k < pictures.length; k++) {
      if (category == "all" || pictures[k].dataset.category == category) {
        pictures[k].style.display = "block";
      } else {
        pictures[k].style.display = "none";
      }
    }
  });
}

//This adds the popup viewer
const viewer = document.getElementById("viewer");
const bigImage = document.getElementById("viewer-image");
const caption = document.getElementById("viewer-caption");
const closeButton = document.getElementById("close-button");
const images = document.querySelectorAll(".gallery img");

for (let i = 0; i < images.length; i++) {
  images[i].addEventListener("click", function () {
    bigImage.src = this.src;
    bigImage.alt = this.alt;
    caption.textContent = this.nextElementSibling.textContent; // this is the correllated figcaption
    viewer.classList.add("open");
    closeButton.focus();
  });
}

closeButton.addEventListener("click", function () {
  viewer.classList.remove("open");
});

// Esc will also close the popup window too!
document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    viewer.classList.remove("open");
  }
});
