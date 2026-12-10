// Update form completion progress bar by 25% per completed field (4 fields = 100%)
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const progressText = document.getElementById("progress-text");
const readyMsg = document.getElementById("ready-msg");

function updateFormProgress() {
    let filledCount = 0;

    trackedFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";

    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

trackedFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Coach Contact button interaction
const contactBtn = document.getElementById("contact-coach-btn");
const coachContactMsg = document.getElementById("coach-contact-msg");

contactBtn.addEventListener("click", function () {
    coachContactMsg.textContent = "Reach Coach Daniel at kampusfit.club@example.com or during evening gym sessions.";
});

// Form submission confirmation
const membershipForm = document.getElementById("membership-form");
const formFeedback = document.getElementById("form-feedback");

membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const userName = document.getElementById("full-name").value.trim();
    const chosenActivity = document.getElementById("activity").value;
    formFeedback.textContent = "Thanks, " + userName + "! Your interest in " + chosenActivity + " has been recorded.";
});