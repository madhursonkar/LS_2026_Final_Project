// ============================================
// CUSTOM MODAL
// ============================================
// Note: theme detection now lives in theme-init.js, loaded earlier in
// <body> on every page. This file only handles the shared modal popup
// used by settings.js (showAlert / showError / showConfirm).

const overlay = document.getElementById("modal-overlay");

const modalIcon = document.getElementById("modal-icon");

const modalTitle = document.getElementById("modal-title");

const modalMessage = document.getElementById("modal-message");

const modalButtons = document.getElementById("modal-buttons");

function closeModal() {
  overlay.style.display = "none";
}

function showAlert(title, message) {
  modalIcon.innerHTML = "✅";

  modalTitle.textContent = title;

  modalMessage.textContent = message;

  modalButtons.innerHTML = `
        <button class="modal-btn modal-ok">
            OK
        </button>
    `;

  modalButtons.querySelector("button").onclick = closeModal;

  overlay.style.display = "flex";
}

function showError(title, message) {
  modalIcon.innerHTML = "❌";

  modalTitle.textContent = title;

  modalMessage.textContent = message;

  modalButtons.innerHTML = `
        <button class="modal-btn modal-danger">
            OK
        </button>
    `;

  modalButtons.querySelector("button").onclick = closeModal;

  overlay.style.display = "flex";
}

function showConfirm(title, message, onYes) {
  modalIcon.innerHTML = "⚠";

  modalTitle.textContent = title;

  modalMessage.textContent = message;

  modalButtons.innerHTML = `

        <button class="modal-btn modal-cancel">

            Cancel

        </button>

        <button class="modal-btn modal-danger">

            Reset

        </button>

    `;

  modalButtons.children[0].onclick = closeModal;

  modalButtons.children[1].onclick = () => {
    closeModal();

    onYes();
  };

  overlay.style.display = "flex";
}

overlay.onclick = (e) => {
  if (e.target === overlay) {
    closeModal();
  }
};