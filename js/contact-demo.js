const contactForm = document.querySelector(".contact-form");
const contactDialog = document.querySelector(".contact-dialog");
const sendButton = contactForm.querySelector('button[type="submit"]');
const closeButton = contactDialog.querySelector(".contact-dialog-close");

function openDemoDialog(event) {
    // Browseren validerer felterne, inden submit-hændelsen udløses.
    event.preventDefault();
    contactDialog.showModal();
}

function closeOnBackdrop(event) {
    if (event.target !== contactDialog) {
        return;
    }

    const { left, right, top, bottom } = contactDialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom) {
        contactDialog.close();
    }
}

// Knappen kan først bruges, når dialogen og afbrydelsen af afsendelse er klar.
if (typeof contactDialog.showModal === "function") {
    contactForm.addEventListener("submit", openDemoDialog);
    contactDialog.addEventListener("click", closeOnBackdrop);
    closeButton.addEventListener("click", () => contactDialog.close());
    contactDialog.addEventListener("close", () => sendButton.focus());
    sendButton.disabled = false;
}
