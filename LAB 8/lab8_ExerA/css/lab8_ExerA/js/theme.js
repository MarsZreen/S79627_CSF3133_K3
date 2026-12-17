document.addEventListener("DOMContentLoaded", function () {
  // 1. Set current year in footer
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Close mobile navbar collapse menu after tapping a nav link
  const navbarCollapseEl = document.getElementById("resortNav");
  const navLinks = document.querySelectorAll("#resortNav .nav-link");
  if (navbarCollapseEl && window.bootstrap) {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl, { toggle: false });
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navbarCollapseEl.classList.contains("show")) {
          bsCollapse.hide();
        }
      });
    });
  }

  // 3. Highlight nav link for the section currently in view
  const sections = ["home", "about", "rooms", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let currentId = "home";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      link.classList.toggle("active", href === "#" + currentId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Pre-select room in enquiry form when a room's "Book" button is clicked
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll("[data-select-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (roomSelect) {
        roomSelect.value = btn.getAttribute("data-select-room");
      }
    });
  });

  // 5. Bootstrap validation + alert feedback for booking enquiry form
  const form = document.getElementById("enquiryForm");
  const successAlert = document.getElementById("enquirySuccess");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        if (successAlert) successAlert.classList.add("d-none");
        return;
      }
      form.classList.add("was-validated");
      if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
});