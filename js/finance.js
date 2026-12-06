document.addEventListener("DOMContentLoaded", function () {
  const priceInput = document.getElementById("car-price");
  const depositInput = document.getElementById("deposit");
  const termInput = document.getElementById("term");
  const calculateButton = document.getElementById("calculate-button");
  const result = document.getElementById("monthly-payment");
  const error = document.getElementById("calculator-error");

  if (!priceInput || !depositInput || !termInput || !calculateButton || !result || !error) {
    return;
  }

  function calculatePayment() {
    const price = Number(priceInput.value);
    const deposit = Number(depositInput.value);
    const term = Number(termInput.value);

    error.textContent = "";

    if (price <= 0 || deposit < 0 || term <= 0) {
      result.textContent = "£0";
      error.textContent = "Перевірте введені суми та строк.";
      return;
    }

    if (deposit > price) {
      result.textContent = "£0";
      error.textContent = "Перший внесок не може бути більшим за вартість автомобіля.";
      return;
    }

    const monthlyPayment = Math.max(price - deposit, 0) / term;
    result.textContent =
      "£" +
      monthlyPayment.toLocaleString("en-GB", {
        maximumFractionDigits: 0,
      });
  }

  calculateButton.addEventListener("click", calculatePayment);
  calculatePayment();
});
