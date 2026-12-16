const contactForm = document.querySelector(".contact-form");
const contactDialog = document.querySelector(".contact-dialog");
const sendButton = contactForm.querySelector('button[type="submit"]');
const closeButton = contactDialog.querySelector(".contact-dialog-close");
const statusMessage = contactForm.querySelector(".contact-status");
const accessKey = contactForm.elements.namedItem("access_key");
const honeypot = contactForm.elements.namedItem("botcheck");
const requiredFields = [
    contactForm.elements.namedItem("name"),
    contactForm.elements.namedItem("email"),
    contactForm.elements.namedItem("message")
];
let isSending = false;

function setSending(sending) {
    isSending = sending;
    // Knappen kan beholde tastaturfokus under afsendelsen.
    sendButton.setAttribute("aria-disabled", String(sending));
    requiredFields.forEach((field) => {
        field.readOnly = sending;
    });
}

function validateField(field) {
    const error = document.getElementById(`${field.id}-error`);
    let message = "";
    if (!field.value.trim()) {
        message = "Udfyld dette felt.";
    } else if (field.validity.typeMismatch) {
        message = "Indtast en e-mailadresse i formatet navn@eksempel.dk.";
    }

    error.textContent = message;
    error.hidden = !message;
    if (message) {
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", error.id);
    } else {
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
    }
    return !message;
}

async function submitMessage(event) {
    event.preventDefault();

    if (isSending) {
        return;
    }

    statusMessage.textContent = "";
    const invalidFields = requiredFields.filter((field) => !validateField(field));
    if (invalidFields.length) {
        statusMessage.textContent = "Ret de markerede felter, og prøv igen.";
        invalidFields[0].focus();
        return;
    }

    if (honeypot.checked) {
        statusMessage.textContent = "Formularen kunne ikke sendes. Kontakt mig gerne direkte via e-mail.";
        return;
    }

    if (!accessKey.value.trim() || accessKey.value === "YOUR_ACCESS_KEY_HERE") {
        statusMessage.textContent = "Formularen er ikke klar til afsendelse. Kontakt mig gerne direkte via e-mail.";
        return;
    }

    const data = new FormData(contactForm);
    setSending(true);
    statusMessage.textContent = "Sender besked …";

    let accepted = false;
    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: data,
            signal: AbortSignal.timeout(15000)
        });
        const result = response.ok ? await response.json() : null;
        accepted = result?.success === true;
        if (!accepted) {
            statusMessage.textContent = "Beskeden kunne ikke sendes. Prøv igen, eller skriv direkte via e-mail.";
        }
    } catch {
        statusMessage.textContent = "Afsendelsen kunne ikke bekræftes. Kontakt mig gerne direkte via e-mail.";
    } finally {
        setSending(false);
    }

    if (accepted) {
        contactForm.reset();
        statusMessage.textContent = "";
        if (typeof contactDialog.showModal === "function") {
            contactDialog.showModal();
        } else {
            statusMessage.textContent = document.querySelector("#contact-dialog-message").textContent;
        }
    }

    if (document.activeElement === document.body) {
        sendButton.focus();
    }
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

requiredFields.forEach((field) => {
    field.addEventListener("input", () => {
        if (field.hasAttribute("aria-invalid")) {
            validateField(field);
        }
    });
});

contactForm.noValidate = true;
contactForm.addEventListener("submit", submitMessage);
contactDialog.addEventListener("click", closeOnBackdrop);
closeButton.addEventListener("click", () => contactDialog.close());
contactDialog.addEventListener("close", () => sendButton.focus());
sendButton.disabled = false;
