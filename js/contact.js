document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");
    const message = document.getElementById("contact-success");

    if (!form || !message) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        message.textContent = "Готово. Це демонстраційна форма, тому повідомлення нікуди не надсилалося.";
        form.reset();
    });
});
