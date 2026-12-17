document.addEventListener("DOMContentLoaded", function () {
  const cart = [];
  const badgeEl = document.getElementById("cartCountBadge");
  const cartListEl = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotalText");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const yearEl = document.getElementById("storeYear");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const toastInstance = toastEl && window.bootstrap ? new bootstrap.Toast(toastEl, { delay: 2200 }) : null;

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }

    if (!cartListEl || !cartTotalEl) return;

    if (cart.length === 0) {
      cartListEl.innerHTML = '<li class="list-group-item text-muted">Your cart is currently empty.</li>';
      cartTotalEl.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cartListEl.innerHTML = "";
    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><strong>RM ${item.price.toFixed(2)}</strong>`;
      cartListEl.appendChild(li);
    });

    cartTotalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name") || "Gadget";
      const price = parseFloat(btn.getAttribute("data-price") || "0");
      cart.push({ name, price });
      renderCart();

      if (toastBodyEl) {
        toastBodyEl.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to cart.`;
      }
      if (toastInstance) {
        toastInstance.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }
      contactForm.classList.add("was-validated");
      if (contactFeedback) {
        contactFeedback.classList.remove("d-none");
      }
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }
});