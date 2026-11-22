document.addEventListener("DOMContentLoaded", function () {
    const priceInput = document.getElementById("car-price");
    const depositInput = document.getElementById("deposit");
    const termInput = document.getElementById("term");
    const calculateButton = document.getElementById("calculate-button");
    const result = document.getElementById("monthly-payment");

    if (!priceInput || !depositInput || !termInput || !calculateButton || !result) {
        return;
    }

    function calculatePayment() {
        const price = Number(priceInput.value);
        const deposit = Number(depositInput.value);
        const term = Number(termInput.value);

        if (price <= 0 || deposit < 0 || term <= 0) {
            result.textContent = "£0";
            return;
        }

        const monthlyPayment = Math.max(price - deposit, 0) / term;
        result.textContent = "£" + monthlyPayment.toLocaleString("en-GB", {
            maximumFractionDigits: 0
        });
    }

    calculateButton.addEventListener("click", calculatePayment);
    calculatePayment();
});
