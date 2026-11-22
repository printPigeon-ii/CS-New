document.addEventListener("DOMContentLoaded", function () {
    const user = JSON.parse(localStorage.getItem("carvaultUser"));
    if (!user || !user.email) {
        window.location.href = "login.html";
        return;
    }

    const cartKey = "carvaultCart_" + user.email.toLowerCase();
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    if (!cart.length) {
        window.location.href = "cart.html";
        return;
    }

    const form = document.getElementById("purchase-form");
    const firstName = document.getElementById("first-name");
    const email = document.getElementById("purchase-email");
    const message = document.getElementById("purchase-message");

    function priceToNumber(price) {
        return Number(price.replace("£", "").replace(/,/g, "").trim());
    }

    const selectedCars = cart.map(function (carId) {
        const car = cars[carId];
        if (!car) return null;
        return {
            id: String(carId),
            name: car.name,
            make: car.make,
            price: car.price,
            image: car.mainImage,
            year: car.year,
            mileage: car.mileage,
            fuel: car.fuel
        };
    }).filter(Boolean);

    const total = selectedCars.reduce(function (sum, car) {
        return sum + priceToNumber(car.price);
    }, 0);

    document.getElementById("purchase-total").textContent = "£" + total.toLocaleString("en-GB");
    email.value = user.email;
    if (user.name) firstName.value = user.name;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.checkValidity()) {
            message.textContent = "Будь ласка, заповніть усі поля.";
            form.reportValidity();
            return;
        }

        const order = {
            orderNumber: "CV" + Date.now().toString().slice(-8),
            date: new Date().toISOString(),
            customer: {
                firstName: firstName.value.trim(),
                lastName: document.getElementById("last-name").value.trim(),
                email: email.value.trim(),
                phone: document.getElementById("phone").value.trim(),
                address: document.getElementById("address").value.trim()
            },
            cars: selectedCars,
            total: total
        };

        const orderKey = "carvaultLastOrder_" + user.email.toLowerCase();
        localStorage.setItem(orderKey, JSON.stringify(order));
        localStorage.setItem(cartKey, "[]");
        window.location.href = "purchase-success.html";
    });
});
