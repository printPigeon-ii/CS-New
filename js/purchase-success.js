document.addEventListener("DOMContentLoaded", function () {
    const user = JSON.parse(localStorage.getItem("carvaultUser"));
    if (!user || !user.email) {
        window.location.href = "login.html";
        return;
    }

    const orderKey = "carvaultLastOrder_" + user.email.toLowerCase();
    const order = JSON.parse(localStorage.getItem(orderKey));
    const numberLabel = document.getElementById("order-number");
    const carsList = document.getElementById("success-cars");

    if (!order) {
        numberLabel.textContent = "Заявку не знайдено";
        carsList.innerHTML = "<p>Тут з’явиться ваш останній вибір після оформлення.</p>";
        return;
    }

    numberLabel.textContent = order.orderNumber;
    carsList.innerHTML = "";

    order.cars.forEach(function (car) {
        const item = document.createElement("article");
        item.className = "receipt-car";
        item.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <div>
                <p>${car.make} · ${car.year}</p>
                <h3>${car.name}</h3>
                <span>${car.mileage} км · ${car.fuel}</span>
                <strong>${car.price}</strong>
            </div>`;
        carsList.appendChild(item);
    });
});
