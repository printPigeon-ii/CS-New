document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const message = document.getElementById("contact-success");

  if (!form || !message) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    message.textContent = "Форму перевірено. Повідомлення не надсилалося.";
    form.reset();
  });
});
