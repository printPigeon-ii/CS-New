document.addEventListener("DOMContentLoaded", function () {
    const items = document.getElementById("cart-items");
    const emptyState = document.getElementById("empty-cart");
    const content = document.getElementById("cart-content");
    const countBadge = document.getElementById("cart-count");
    const subtitle = document.getElementById("cart-subtitle");
    const summaryCount = document.getElementById("summary-count");
    const totalLabel = document.getElementById("cart-total");
    const user = JSON.parse(localStorage.getItem("carvaultUser"));

    if (!user || !user.email) {
        subtitle.textContent = "Увійдіть, щоб побачити свій вибір";
        emptyState.style.display = "block";
        content.style.display = "none";
        return;
    }

    const storageKey = "carvaultCart_" + user.email.toLowerCase();
    let cart = JSON.parse(localStorage.getItem(storageKey)) || [];

    function priceToNumber(price) {
        return Number(price.replace("£", "").replace(/,/g, "").trim());
    }

    function getCountText(count) {
        if (count === 1) return "1 автомобіль";
        if (count >= 2 && count <= 4) return count + " автомобілі";
        return count + " автомобілів";
    }

    function render() {
        items.innerHTML = "";
        const hasCars = cart.length > 0;
        let total = 0;

        emptyState.style.display = hasCars ? "none" : "block";
        content.style.display = hasCars ? "grid" : "none";
        subtitle.textContent = getCountText(cart.length);
        summaryCount.textContent = cart.length;
        countBadge.textContent = cart.length;

        cart.forEach(function (carId) {
            const car = cars[carId];
            if (!car) return;

            total += priceToNumber(car.price);
            const item = document.createElement("article");
            item.className = "basket-item";
            item.innerHTML = `
                <img src="${car.mainImage}" alt="${car.name}">
                <div class="basket-item-copy">
                    <p>${car.make} · ${car.year}</p>
                    <h2>${car.name}</h2>
                    <span>${car.mileage} км · ${car.fuel}</span>
                    <a href="car-details.html?id=${carId}" class="text-link">Переглянути авто</a>
                </div>
                <div class="basket-item-side">
                    <strong>${car.price}</strong>
                    <button class="remove-cart-button" data-car-id="${carId}" type="button">Видалити</button>
                </div>`;
            items.appendChild(item);
        });

        totalLabel.textContent = "£" + total.toLocaleString("en-GB");
    }

    items.addEventListener("click", function (event) {
        const button = event.target.closest(".remove-cart-button");
        if (!button) return;

        const carId = String(button.dataset.carId);
        cart = cart.filter(function (id) {
            return String(id) !== carId;
        });
        localStorage.setItem(storageKey, JSON.stringify(cart));
        render();
    });

    document.getElementById("clear-cart").addEventListener("click", function () {
        cart = [];
        localStorage.setItem(storageKey, "[]");
        render();
    });

    document.getElementById("checkout-button").addEventListener("click", function () {
        if (cart.length) window.location.href = "purchase.html";
    });

    render();
});
