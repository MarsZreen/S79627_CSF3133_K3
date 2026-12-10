let progress = 0;

function updateProgress(change) {
  progress += change;
  if (progress < 0) progress = 0;
  if (progress > 100) progress = 100;

  const bar = document.getElementById("progressBar");
  bar.style.width = progress + "%";
  bar.textContent = progress + "%";
}