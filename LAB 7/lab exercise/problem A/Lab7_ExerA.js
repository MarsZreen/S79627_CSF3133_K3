// Automatic slideshow cycling through .slide elements every 3 seconds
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

// Volunteer registration progress bar with percentage text, Reset button, and 100% full state
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset-btn");
const progressBar = document.getElementById("bar");
const statusMsg = document.getElementById("status-msg");

function renderProgress() {
    if (progress >= 100) {
        progress = 100;
        progressBar.style.width = "100%";
        progressBar.textContent = "100%";
        statusMsg.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        if (progress < 0) progress = 0;
        progressBar.style.width = progress + "%";
        progressBar.textContent = progress + "%";
        statusMsg.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        renderProgress();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    renderProgress();
});

// Independent collapsible FAQ toggles
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = btn.nextElementSibling;
        panel.style.display = panel.style.display === "block" ? "none" : "block";
    });
});