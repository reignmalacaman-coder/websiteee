// Small interaction for the registration form demo.
// This does not send information to a server.

const registrationForm = document.getElementById("registration-form");
const formMessage = document.getElementById("form-message");

registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formMessage.textContent =
        "Thank you for your interest! This is a demo form and your details were not sent or saved.";

    registrationForm.reset();
});
