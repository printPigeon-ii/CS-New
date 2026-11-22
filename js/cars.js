const cars = {

    1: {
        make: "BMW",
        model: "M3 Competition",
        name: "M3 Competition",
        description: "3.0 M3 Competition, автоматична коробка, xDrive",

        price: "£45,995",

        year: "2024",
        mileage: "8 200",
        fuel: "Бензин",
        transmission: "Автоматична",

        engine: "3.0L",
        power: 503,
        drive: "Повний",
        doors: "4",
        body: "Седан",
        colour: "Зелений",

        recommended: true,

        imageName: "BMW M3",

        mainImage: "images/cars/bmw-m3/main-lived.webp",
        
        gallery: [
        "images/cars/bmw-m3/main-lived.webp",
        "images/cars/bmw-m3/rear.jpg",
        "images/cars/bmw-m3/side.jpg",
        "images/cars/bmw-m3/interior.jpg"
        ],

        longDescription:
            "M3 не намагається бути непомітною, але й не змушує миритися з незручностями спортивної машини щодня. Тут чотири двері, нормальний багажник і зрозумілий салон — просто все відбувається значно швидше, коли ви цього хочете."
    },


    2: {
        make: "BMW",
        model: "M4 Competition",
        name: "M4 Competition",
        description: "3.0 M4 Competition, автоматична коробка",

        price: "£51,995",

        year: "2023",
        mileage: "11 500",
        fuel: "Бензин",
        transmission: "Автоматична",

        engine: "3.0L",
        power: 503,
        drive: "Повний",
        doors: "2",
        body: "Купе",
        colour: "Синій",

        recommended: false,

        imageName: "BMW M4",

        mainImage: "images/cars/bmw-m4/main-lived.webp",

        gallery: [
        "images/cars/bmw-m4/main-lived.webp",
        "images/cars/bmw-m4/rear.jpg",
        "images/cars/bmw-m4/side.jpg",
        "images/cars/bmw-m4/interior.jpg"
        ],

        longDescription:
            "M4 — це вибір на користь купе без спроб виправдати його практичністю. Низька посадка, довгі двері й виразний силует задають настрій ще до запуску двигуна. Усередині при цьому немає нічого незвичного: сідаєте й швидко звикаєте."
    },


    3: {
        make: "AUDI",
        model: "RS3 Sportback",
        name: "RS3 Sportback",
        description: "2.5 TFSI quattro S tronic",

        price: "£39,995",

        year: "2023",
        mileage: "12 400",
        fuel: "Бензин",
        transmission: "Автоматична",

        engine: "2.5L",
        power: 394,
        drive: "Повний",
        doors: "5",
        body: "Хетчбек",
        colour: "Сірий",

        recommended: true,

        imageName: "AUDI RS3",

        mainImage: "images/cars/audi-rs3/main-lived.webp",

        gallery: [
        "images/cars/audi-rs3/main-lived.webp",
        "images/cars/audi-rs3/rear.jpg",
        "images/cars/audi-rs3/side.jpg",
        "images/cars/audi-rs3/interior.png"
        ],

        longDescription:
            "RS3 легко прийняти за звичайний міський хетчбек, і в цьому половина його привабливості. Він компактний, має п'ять дверей і не вимагає особливих звичок, але п'ятициліндровий двигун швидко нагадує, що це далеко не звичайна Audi."
    },


    4: {
        make: "AUDI",
        model: "RS5 Coupe",
        name: "RS5 Coupe",
        description: "2.9 TFSI quattro Tiptronic",

        price: "£44,500",

        year: "2022",
        mileage: "17 800",
        fuel: "Бензин",
        transmission: "Автоматична",

        engine: "2.9L",
        power: 444,
        drive: "Повний",
        doors: "2",
        body: "Купе",
        colour: "Червоний",

        recommended: false,

        imageName: "AUDI RS5",

        mainImage: "images/cars/audi-rs5/main-lived.webp",

        gallery: [
        "images/cars/audi-rs5/main-lived.webp",
        "images/cars/audi-rs5/rear.jpg",
        "images/cars/audi-rs5/side.jpg",
        "images/cars/audi-rs5/interior.jpg"
        ],

        longDescription:
            "RS5 виглядає стриманіше за більшість швидких купе. У місті це просто зручна Audi з хорошим салоном, а на вільній дорозі повний привід і запас тяги дозволяють їхати саме так, як підказує настрій."
    },


    5: {
        make: "MERCEDES-BENZ",
        model: "C63 AMG",
        name: "C63 AMG",
        description: "AMG C63 Performance",

        price: "£52,500",

        year: "2024",
        mileage: "6 100",
        fuel: "Бензин",
        transmission: "Автоматична",

        engine: "4.0L",
        power: 503,
        drive: "Задній",
        doors: "4",
        body: "Седан",
        colour: "Сріблястий",

        recommended: true,

        imageName: "C63 AMG",

        mainImage: "images/cars/mercedes-c63/main-lived.webp",

        gallery: [
        "images/cars/mercedes-c63/main-lived.webp",
        "images/cars/mercedes-c63/rear.jpg",
        "images/cars/mercedes-c63/side.jpg",
        "images/cars/mercedes-c63/interior.jpg"
        ],

        longDescription:
            "C63 відчувається дорослішим і важчим за інші машини в добірці. Він не приховує свій характер: гучний, сильний і трохи надмірний. Водночас це чотиридверний седан, у якому можна спокійно провести звичайний день."
    },


    6: {
        make: "VOLKSWAGEN",
        model: "Golf R",
        name: "Golf R",
        description: "2.0 TSI 4MOTION DSG",

        price: "£35,995",

        year: "2023",
        mileage: "9 600",
        fuel: "Бензин",
        transmission: "Автоматична",

        engine: "2.0L",
        power: 315,
        drive: "Повний",
        doors: "5",
        body: "Хетчбек",
        colour: "Білий",

        recommended: false,

        imageName: "GOLF R",

        mainImage: "images/cars/golf-r/main-lived.webp",

        gallery: [
        "images/cars/golf-r/main-lived.webp",
        "images/cars/golf-r/rear.jpg",
        "images/cars/golf-r/side.jpg",
        "images/cars/golf-r/interior.jpg"
        ],

        longDescription:
            "Golf R підійде тому, кому не хочеться пояснювати свій вибір кожному зустрічному. Зовні він майже звичайний Golf, усередині такий само практичний, але повний привід і потужний мотор повністю змінюють його настрій."
    },

    7: {
        make: "PORSCHE",
        model: "Macan GTS",
        name: "Macan GTS",
        description: "Зручний кросовер, який не відчувається великим за кермом.",
        price: "£58,900",
        year: "2022",
        mileage: "24 300",
        fuel: "Бензин",
        transmission: "Автоматична",
        engine: "2.9L",
        power: 434,
        drive: "Повний",
        doors: "5",
        body: "Кросовер",
        colour: "Бордовий",
        recommended: true,
        imageName: "PORSCHE MACAN GTS",
        mainImage: "images/cars/porsche-macan/main.webp",
        gallery: ["images/cars/porsche-macan/main.webp"],
        longDescription: "Macan GTS — нормальний варіант для щоденних поїздок, якщо звичайний сімейний кросовер здається надто спокійним. Місця достатньо, посадка зручна, а розміри не заважають у місті."
    },

    8: {
        make: "VOLVO",
        model: "V60 Cross Country",
        name: "V60 Cross Country",
        description: "Практичний універсал для міста, траси й поганої дороги.",
        price: "£31,750",
        year: "2021",
        mileage: "38 600",
        fuel: "Бензин",
        transmission: "Автоматична",
        engine: "2.0L",
        power: 250,
        drive: "Повний",
        doors: "5",
        body: "Універсал",
        colour: "Зелений",
        recommended: false,
        imageName: "VOLVO V60",
        mainImage: "images/cars/volvo-v60/main.webp",
        gallery: ["images/cars/volvo-v60/main.webp"],
        longDescription: "V60 Cross Country не намагається виглядати спортивнішим, ніж він є. Це зручний універсал із великим багажником, м’якою підвіскою та повним приводом — хороший варіант для довгих поїздок і звичайних справ."
    },

    9: {
        make: "MAZDA",
        model: "MX-5",
        name: "MX-5 Sport",
        description: "Маленький родстер без зайвої потужності й складності.",
        price: "£24,400",
        year: "2022",
        mileage: "18 900",
        fuel: "Бензин",
        transmission: "Механічна",
        engine: "2.0L",
        power: 181,
        drive: "Задній",
        doors: "2",
        body: "Родстер",
        colour: "Червоний",
        recommended: true,
        imageName: "MAZDA MX-5",
        mainImage: "images/cars/mazda-mx5/main.webp",
        gallery: ["images/cars/mazda-mx5/main.webp"],
        longDescription: "MX-5 легка, проста й чесна. Багажник невеликий, у салоні тіснувато, зате звичайна заміська дорога тут цікавіша за гонитву за цифрами потужності."
    },

    10: {
        make: "HYUNDAI",
        model: "Ioniq 5",
        name: "Ioniq 5 AWD",
        description: "Просторий електромобіль із швидкою зарядкою та незвичним салоном.",
        price: "£33,900",
        year: "2023",
        mileage: "21 100",
        fuel: "Електро",
        transmission: "Автоматична",
        engine: "Електро",
        power: 320,
        drive: "Повний",
        doors: "5",
        body: "Кросовер",
        colour: "Сріблястий",
        recommended: false,
        imageName: "HYUNDAI IONIQ 5",
        mainImage: "images/cars/hyundai-ioniq5/main.webp",
        gallery: ["images/cars/hyundai-ioniq5/main.webp"],
        longDescription: "Ioniq 5 виглядає компактним, але всередині місця майже як у великому кросовері. Підлога рівна, посадка висока, керування просте. Підійде тому, хто готовий перейти на електрику без зайвого пафосу."
    },

    11: {
        make: "LAND ROVER",
        model: "Defender 110",
        name: "Defender 110 D300",
        description: "Великий дизельний позашляховик, у якому не страшна погана дорога.",
        price: "£61,500",
        year: "2021",
        mileage: "42 800",
        fuel: "Дизель",
        transmission: "Автоматична",
        engine: "3.0L",
        power: 296,
        drive: "Повний",
        doors: "5",
        body: "Позашляховик",
        colour: "Пісочний",
        recommended: false,
        imageName: "DEFENDER 110",
        mainImage: "images/cars/land-rover-defender/main.webp",
        gallery: ["images/cars/land-rover-defender/main.webp"],
        longDescription: "Defender великий і не дуже зручний на тісній парковці, зате дає багато місця та впевнено їде там, де звичайний кросовер доведеться берегти. У цього екземпляра дизель і сімейний п’ятидверний кузов."
    },

    12: {
        make: "TOYOTA",
        model: "GR86",
        name: "GR86",
        description: "Доступне задньопривідне купе з механічною коробкою.",
        price: "£27,800",
        year: "2022",
        mileage: "16 700",
        fuel: "Бензин",
        transmission: "Механічна",
        engine: "2.4L",
        power: 228,
        drive: "Задній",
        doors: "2",
        body: "Купе",
        colour: "Синій",
        recommended: true,
        imageName: "TOYOTA GR86",
        mainImage: "images/cars/toyota-gr86/main.webp",
        gallery: ["images/cars/toyota-gr86/main.webp"],
        longDescription: "GR86 не найшвидша машина в каталозі, але це й не головне. Низька посадка, механічна коробка та задній привід роблять її цікавою на звичайній дорозі, а ціна залишається розумною для спортивного купе."
    },

    13: {
        make: "FORD",
        model: "Focus",
        name: "Focus 1.6 Zetec",
        description: "Звичайний п’ятидверний Focus: недорогий, зрозумілий і без сюрпризів.",
        price: "£6,450",
        year: "2014",
        mileage: "108 300",
        fuel: "Бензин",
        transmission: "Механічна",
        engine: "1.6L",
        power: 123,
        drive: "Передній",
        doors: "5",
        body: "Хетчбек",
        colour: "Сірий",
        recommended: false,
        imageName: "FORD FOCUS",
        mainImage: "images/cars/ford-focus/main.webp",
        gallery: ["images/cars/ford-focus/main.webp"],
        longDescription: "Цей Focus уже не новий і пробіг це показує. Зате тут простий бензиновий мотор, механічна коробка й нормальний п’ятидверний кузов. Підійде як перша машина або недорогий автомобіль на щодень."
    },

    14: {
        make: "ŠKODA",
        model: "Octavia Estate",
        name: "Octavia 1.6 TDI Estate",
        description: "Дизельний універсал із великим багажником і помірною витратою.",
        price: "£9,800",
        year: "2016",
        mileage: "96 700",
        fuel: "Дизель",
        transmission: "Механічна",
        engine: "1.6L",
        power: 110,
        drive: "Передній",
        doors: "5",
        body: "Універсал",
        colour: "Бежевий",
        recommended: true,
        imageName: "SKODA OCTAVIA",
        mainImage: "images/cars/skoda-octavia/main.webp",
        gallery: ["images/cars/skoda-octavia/main.webp"],
        longDescription: "Octavia не про емоції, а про місце й витрати. У багажник поміщається багато, дизель зручний на трасі, а салон легко переживає сімейне використання. На кузові є нормальні для віку сліди експлуатації."
    },

    15: {
        make: "TOYOTA",
        model: "Yaris",
        name: "Yaris 1.33 Active",
        description: "Невелика міська Toyota з автоматом і простим салоном.",
        price: "£7,250",
        year: "2012",
        mileage: "82 400",
        fuel: "Бензин",
        transmission: "Автоматична",
        engine: "1.3L",
        power: 99,
        drive: "Передній",
        doors: "5",
        body: "Хетчбек",
        colour: "Блакитний",
        recommended: false,
        imageName: "TOYOTA YARIS",
        mainImage: "images/cars/toyota-yaris/main.webp",
        gallery: ["images/cars/toyota-yaris/main.webp"],
        longDescription: "Yaris невеликий зовні, але цілком нормальний для двох або невеликої сім’ї. Його легко паркувати, бензиновий мотор простий, а автомат зручний у місті. Розкішної комплектації тут немає — лише потрібні речі."
    },

    16: {
        make: "DACIA",
        model: "Duster",
        name: "Duster 1.5 dCi",
        description: "Простий кросовер із дизелем, повним приводом і чесним станом.",
        price: "£8,900",
        year: "2015",
        mileage: "112 600",
        fuel: "Дизель",
        transmission: "Механічна",
        engine: "1.5L",
        power: 109,
        drive: "Повний",
        doors: "5",
        body: "Кросовер",
        colour: "Білий",
        recommended: false,
        imageName: "DACIA DUSTER",
        mainImage: "images/cars/dacia-duster/main.webp",
        gallery: ["images/cars/dacia-duster/main.webp"],
        longDescription: "Duster простий усередині й не приховує свій вік, але дорожній просвіт і повний привід тут справжні. Хороший робочий варіант для поганих доріг, дачі або поїздок за місто."
    }

};

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
}

function priceToNumber(price) {
    return Number(price.replace("£", "").replace(/[,\s]/g, ""));
}

function getCountText(count) {
    if (count === 1) return "1 автомобіль";
    if (count >= 2 && count <= 4) return count + " автомобілі";
    return count + " автомобілів";
}

function showCarDetails() {
    const carId = new URLSearchParams(window.location.search).get("id");
    const car = cars[carId];

    if (!car) {
        if (carId) {
            setText("car-name", "Автомобіль не знайдено");
            setText("car-description", "Схоже, цього автомобіля вже немає в колекції.");
        }
        return;
    }

    document.title = "Milehouse | " + car.name;

    const fields = {
        "breadcrumb-name": car.name,
        "car-make": car.make,
        "car-name": car.name,
        "car-description": car.description,
        "car-price": car.price,
        "car-year": car.year,
        "car-mileage": car.mileage + " км",
        "car-fuel": car.fuel,
        "car-transmission": car.transmission,
        "long-description": car.longDescription,
        "spec-make": car.make,
        "spec-model": car.model,
        "spec-year": car.year,
        "spec-mileage": car.mileage + " км",
        "spec-fuel": car.fuel,
        "spec-transmission": car.transmission,
        "spec-engine": car.engine,
        "spec-power": car.power + " к.с.",
        "spec-drive": car.drive,
        "spec-doors": car.doors,
        "spec-body": car.body,
        "spec-colour": car.colour
    };

    Object.entries(fields).forEach(function (entry) {
        setText(entry[0], entry[1]);
    });

    const mainImage = document.getElementById("car-image");
    if (mainImage && car.gallery[0]) {
        mainImage.src = car.gallery[0];
        mainImage.alt = car.name;
    }

    document.querySelectorAll(".thumbnail").forEach(function (thumbnail, index) {
        const image = car.gallery[index];
        thumbnail.style.display = image ? "block" : "none";
        thumbnail.classList.toggle("active", index === 0);

        if (image) {
            thumbnail.dataset.image = image;
            const preview = thumbnail.querySelector("img");
            if (preview) {
                preview.src = image;
                preview.alt = car.name + ", фото " + (index + 1);
            }
        }
    });

    const badge = document.getElementById("gallery-badge");
    if (badge) badge.style.display = car.recommended ? "block" : "none";

    const addButton = document.getElementById("add-to-cart");
    if (addButton) {
        addButton.addEventListener("click", function () {
            addCarToCart(carId, addButton);
        });
    }
}

function addCarToCart(carId, button) {
    const user = JSON.parse(localStorage.getItem("carvaultUser"));
    if (!user || !user.email) {
        alert("Увійдіть до акаунта, щоб додати автомобіль до кошика.");
        window.location.href = "login.html";
        return;
    }

    const key = "carvaultCart_" + user.email.toLowerCase();
    const cart = JSON.parse(localStorage.getItem(key)) || [];
    const currentId = String(carId);

    if (!cart.some(function (id) { return String(id) === currentId; })) {
        cart.push(currentId);
        localStorage.setItem(key, JSON.stringify(cart));
    }

    document.querySelectorAll(".cart-count").forEach(function (counter) {
        counter.textContent = cart.length;
    });
    button.textContent = "✓ Додано до кошика";
}

function setupGallery() {
    document.addEventListener("click", function (event) {
        const thumbnail = event.target.closest(".thumbnail");
        const mainImage = document.getElementById("car-image");
        if (!thumbnail || !mainImage || !thumbnail.dataset.image) return;

        mainImage.src = thumbnail.dataset.image;
        document.querySelectorAll(".thumbnail").forEach(function (item) {
            item.classList.remove("active");
        });
        thumbnail.classList.add("active");
    });
}

function setupCatalogue() {
    const container = document.getElementById("cars-container");
    if (!container) return;

    const controls = {
        make: document.getElementById("make"),
        model: document.getElementById("model"),
        body: document.getElementById("body"),
        fuel: document.getElementById("fuel"),
        drive: document.getElementById("drive"),
        transmission: document.getElementById("transmission"),
        minPower: document.getElementById("min-power"),
        minPrice: document.getElementById("min-price"),
        maxPrice: document.getElementById("max-price"),
        sort: document.getElementById("sort")
    };

    const resultsCount = document.querySelector(".results-count");
    const noResults = document.getElementById("no-results");

    function fillSelect(select, values, firstLabel) {
        select.innerHTML = '<option value="">' + firstLabel + "</option>";
        values.forEach(function (value) {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            select.appendChild(option);
        });
    }

    function renderCards() {
        container.innerHTML = "";

        Object.entries(cars).forEach(function (entry) {
            const id = entry[0];
            const car = entry[1];
            const card = document.createElement("article");
            card.className = "catalogue-card";
            card.dataset.carId = id;
            card.innerHTML = `
                <div class="catalogue-image">
                    <img class="car-card-image" src="${car.mainImage}" alt="${car.make} ${car.name}">
                    <span class="stock-label">В наявності</span>
                    ${car.recommended ? '<span class="car-badge">Радимо подивитися</span>' : ""}
                    <button class="heart-button" type="button" data-car-id="${id}" aria-label="Додати до обраного">♡</button>
                </div>
                <div class="catalogue-info">
                    <p class="car-make">${car.make} · ${car.year}</p>
                    <h3>${car.name}</h3>
                    <p class="car-note">${car.description}</p>
                    <div class="car-specs">
                        <span>${car.body}</span>
                        <span>${car.drive} привід</span>
                        <span>${car.power} к.с.</span>
                    </div>
                    <div class="car-details">
                        <span>${car.mileage} км</span>
                        <span>${car.fuel}</span>
                        <span>${car.transmission === "Автоматична" ? "Автомат" : "Механіка"}</span>
                    </div>
                    <div class="catalogue-bottom">
                        <strong>${car.price}</strong>
                        <a href="car-details.html?id=${id}">Відкрити авто →</a>
                    </div>
                </div>`;
            container.appendChild(card);
        });
    }

    function cardCar(card) {
        return cars[card.dataset.carId];
    }

    function matchesFilters(car) {
        const values = {
            make: car.make,
            model: car.model,
            body: car.body,
            fuel: car.fuel,
            drive: car.drive,
            transmission: car.transmission
        };

        const textMatches = Object.keys(values).every(function (key) {
            return !controls[key].value ||
                values[key].toUpperCase() === controls[key].value.toUpperCase();
        });
        const powerMatches = !controls.minPower.value ||
            car.power >= Number(controls.minPower.value);
        const minMatches = !controls.minPrice.value ||
            priceToNumber(car.price) >= Number(controls.minPrice.value);
        const maxMatches = !controls.maxPrice.value ||
            priceToNumber(car.price) <= Number(controls.maxPrice.value);

        return textMatches && powerMatches && minMatches && maxMatches;
    }

    function filterCars() {
        let visible = 0;

        container.querySelectorAll(".catalogue-card").forEach(function (card) {
            const show = matchesFilters(cardCar(card));
            card.hidden = !show;
            if (show) visible++;
        });

        resultsCount.textContent = getCountText(visible);
        noResults.style.display = visible ? "none" : "block";

        document.querySelectorAll(".body-choice").forEach(function (button) {
            button.classList.toggle("active", button.dataset.body === controls.body.value);
        });
    }

    function sortCars() {
        const cards = Array.from(container.querySelectorAll(".catalogue-card"));
        const sortType = controls.sort.value;

        cards.sort(function (firstCard, secondCard) {
            const first = cardCar(firstCard);
            const second = cardCar(secondCard);

            if (sortType === "recommended") {
                return Number(second.recommended) - Number(first.recommended);
            }
            if (sortType === "price-low") {
                return priceToNumber(first.price) - priceToNumber(second.price);
            }
            if (sortType === "price-high") {
                return priceToNumber(second.price) - priceToNumber(first.price);
            }
            if (sortType === "power-high") {
                return second.power - first.power;
            }
            if (sortType === "mileage-low") {
                return Number(first.mileage.replace(/\s/g, "")) -
                    Number(second.mileage.replace(/\s/g, ""));
            }
            return Number(second.year) - Number(first.year);
        });

        cards.forEach(function (card) {
            container.appendChild(card);
        });
    }

    const allCars = Object.values(cars);
    fillSelect(controls.make, [...new Set(allCars.map(function (car) { return car.make; }))].sort(), "Усі марки");
    fillSelect(controls.model, allCars.map(function (car) { return car.model; }).sort(), "Усі моделі");

    renderCards();

    const params = new URLSearchParams(window.location.search);
    controls.make.value = params.get("make") || "";
    controls.model.value = params.get("model") || "";
    controls.body.value = params.get("body") || "";
    controls.maxPrice.value = params.get("price") || "";

    document.querySelector(".apply-filters").addEventListener("click", filterCars);
    document.querySelector(".clear-filters").addEventListener("click", function () {
        Object.values(controls).forEach(function (control) {
            if (control !== controls.sort) control.value = "";
        });
        filterCars();
    });
    document.querySelectorAll(".body-choice").forEach(function (button) {
        button.addEventListener("click", function () {
            controls.body.value = controls.body.value === button.dataset.body
                ? ""
                : button.dataset.body;
            filterCars();
        });
    });
    controls.sort.addEventListener("change", sortCars);

    filterCars();
    sortCars();
}

function setupBackLink() {
    const catalogueLink = document.getElementById("back-to-cars");
    const favouritesLink = document.getElementById("back-to-favourites");
    if (!catalogueLink || !favouritesLink) return;

    if (document.referrer.includes("favourites.html")) {
        catalogueLink.style.display = "none";
        favouritesLink.style.display = "inline-flex";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    showCarDetails();
    setupGallery();
    setupCatalogue();
    setupBackLink();
});



