document.addEventListener("DOMContentLoaded", function () {
    const grid = document.getElementById("favourites-grid");
    const emptyState = document.getElementById("empty-favourites");
    const countLabel = document.getElementById("favourites-count");
    const user = JSON.parse(localStorage.getItem("carvaultUser"));

    if (!user || !user.email) {
        countLabel.textContent = "Увійдіть, щоб побачити добірку";
        emptyState.style.display = "block";
        return;
    }

    const storageKey = "carvaultFavourites_" + user.email.toLowerCase();
    let favourites = JSON.parse(localStorage.getItem(storageKey)) || [];

    function getCountText(count) {
        if (count === 1) return "1 автомобіль";
        if (count >= 2 && count <= 4) return count + " автомобілі";
        return count + " автомобілів";
    }

    function render() {
        grid.innerHTML = "";
        countLabel.textContent = getCountText(favourites.length);
        emptyState.style.display = favourites.length ? "none" : "block";
        grid.style.display = favourites.length ? "grid" : "none";

        favourites.forEach(function (carId) {
            const car = cars[carId];
            if (!car) return;

            const card = document.createElement("article");
            card.className = "saved-card";
            card.innerHTML = `
                <div class="saved-card-image">
                    <img src="${car.mainImage}" alt="${car.name}">
                    <button class="saved-remove" data-car-id="${carId}" type="button" aria-label="Видалити зі збережених">×</button>
                </div>
                <div class="saved-card-copy">
                    <p>${car.make} · ${car.year}</p>
                    <h2>${car.name}</h2>
                    <span>${car.mileage} км · ${car.fuel}</span>
                    <div>
                        <strong>${car.price}</strong>
                        <a href="car-details.html?id=${carId}" class="text-link">Детальніше</a>
                    </div>
                </div>`;
            grid.appendChild(card);
        });
    }

    grid.addEventListener("click", function (event) {
        const button = event.target.closest(".saved-remove");
        if (!button) return;

        const carId = String(button.dataset.carId);
        favourites = favourites.filter(function (id) {
            return String(id) !== carId;
        });
        localStorage.setItem(storageKey, JSON.stringify(favourites));
        render();
    });

    render();
});
