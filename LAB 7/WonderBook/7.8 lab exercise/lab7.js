let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  if (slides.length > 0) {
    slides[slideIndex - 1].style.display = "block";
  }
  setTimeout(showSlides, 3000);
}

showSlides();

let currentProgress = 85;

function adjustProgress(delta) {
  currentProgress += delta;
  if (currentProgress < 0) currentProgress = 0;
  if (currentProgress > 100) currentProgress = 100;
  const bar = document.getElementById("labProgress");
  bar.style.width = currentProgress + "%";
  bar.textContent = currentProgress + "%";
}

const collapsibles = document.getElementsByClassName("collapsible");
for (let i = 0; i < collapsibles.length; i++) {
  collapsibles[i].addEventListener("click", function () {
    const content = this.nextElementSibling;
    content.style.display = content.style.display === "block" ? "none" : "block";
  });
}