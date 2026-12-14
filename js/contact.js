const contactForm = document.querySelector(".contact-form");
const contactDialog = document.querySelector(".contact-dialog");
const sendButton = contactForm.querySelector('button[type="submit"]');
const closeButton = contactDialog.querySelector(".contact-dialog-close");
const statusMessage = contactForm.querySelector(".contact-status");
const accessKey = contactForm.elements.namedItem("access_key");
const honeypot = contactForm.elements.namedItem("botcheck");
const textFields = [
    contactForm.elements.namedItem("name"),
    contactForm.elements.namedItem("message")
];

function setSending(sending) {
    sendButton.disabled = sending;
    contactForm.querySelectorAll(".contact-field :is(input, textarea)").forEach((field) => {
        field.readOnly = sending;
    });
}

async function submitMessage(event) {
    event.preventDefault();

    if (sendButton.disabled) {
        return;
    }

    statusMessage.textContent = "";
    textFields.forEach((field) => {
        field.setCustomValidity(field.value.trim() ? "" : "Udfyld dette felt.");
    });
    if (!contactForm.reportValidity()) {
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

    const data = Object.fromEntries(new FormData(contactForm));
    setSending(true);
    statusMessage.textContent = "Sender besked …";

    let accepted = false;
    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify(data),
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

textFields.forEach((field) => {
    field.addEventListener("input", () => field.setCustomValidity(""));
});

contactForm.addEventListener("submit", submitMessage);
contactDialog.addEventListener("click", closeOnBackdrop);
closeButton.addEventListener("click", () => contactDialog.close());
contactDialog.addEventListener("close", () => sendButton.focus());
sendButton.disabled = false;
