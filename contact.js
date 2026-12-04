const form = document.querySelector("#contact-form");
const statusMessage = document.querySelector("#form-status");

const fields = {
    name: document.querySelector("#name"),
    email: document.querySelector("#email"),
    subject: document.querySelector("#subject"),
    message: document.querySelector("#message")
};

function showError(fieldName, message) {
    document.querySelector(`#${fieldName}-error`).textContent = message;
    fields[fieldName].setAttribute("aria-invalid", message ? "true" : "false");
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    Object.keys(fields).forEach((fieldName) => showError(fieldName, ""));
    statusMessage.textContent = "";
    statusMessage.className = "";

    let isValid = true;

    if (fields.name.value.trim().length < 2) {
        showError("name", "Please enter a name with at least 2 characters.");
        isValid = false;
    }

    if (!fields.email.validity.valid || !fields.email.value.trim()) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
    }

    if (!fields.subject.value.trim()) {
        showError("subject", "Please enter a subject.");
        isValid = false;
    }

    if (fields.message.value.trim().length < 10) {
        showError("message", "Please write at least 10 characters.");
        isValid = false;
    }

    if (!isValid) {
        statusMessage.textContent = "Please fix the fields marked above.";
        statusMessage.classList.add("failure");
        return;
    }

    statusMessage.textContent =
        "Thanks! The form looks good. Connect it to a form service to receive messages.";
    statusMessage.classList.add("success");
    form.reset();
});