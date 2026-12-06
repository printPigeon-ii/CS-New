document.addEventListener("DOMContentLoaded", function () {
  const user = JSON.parse(localStorage.getItem("carvaultUser"));
  let favouritesKey = null;
  let favourites = [];

  if (user && user.email) {
    favouritesKey = "carvaultFavourites_" + user.email.toLowerCase();
    favourites = JSON.parse(localStorage.getItem(favouritesKey)) || [];
  }

  function getCarId(button) {
    if (button.dataset.carId) {
      return String(button.dataset.carId);
    }

    const idFromUrl = new URLSearchParams(window.location.search).get("id");
    if (idFromUrl) {
      return String(idFromUrl);
    }

    const card = button.closest(".catalogue-card, .featured-card, .car-card");
    if (!card) {
      return null;
    }

    const link = card.querySelector('a[href*="car-details.html?id="]');
    if (!link) return null;

    return new URL(link.href, window.location.href).searchParams.get("id");
  }

  function updateFavouriteButton(button) {
    const carId = getCarId(button);
    if (!carId) {
      return;
    }

    const isFavourite = favourites.includes(carId);
    const isLargeButton = button.classList.contains("favourite-large");

    button.classList.toggle("liked", isFavourite);

    if (isLargeButton) {
      button.textContent = isFavourite ? "♥ Видалити з обраного" : "♡ Додати до обраного";
    } else {
      button.textContent = isFavourite ? "♥" : "♡";
    }
    button.setAttribute("aria-label", isFavourite ? "Видалити з обраного" : "Додати до обраного");
  }

  function updateFavouriteButtons() {
    document.querySelectorAll(".heart-button").forEach(updateFavouriteButton);
  }

  document.addEventListener("click", function (event) {
    const button = event.target.closest(".heart-button");
    if (!button) {
      return;
    }

    event.preventDefault();

    const currentUser = JSON.parse(localStorage.getItem("carvaultUser"));
    if (!currentUser || !currentUser.email) {
      alert("Увійдіть до акаунта, щоб зберігати автомобілі.");
      window.location.href = "login.html";
      return;
    }

    const carId = getCarId(button);
    if (!carId) {
      return;
    }

    const key = "carvaultFavourites_" + currentUser.email.toLowerCase();
    favourites = JSON.parse(localStorage.getItem(key)) || [];

    if (favourites.includes(carId)) {
      favourites = favourites.filter(function (id) {
        return id !== carId;
      });
    } else {
      favourites.push(carId);
    }

    localStorage.setItem(key, JSON.stringify(favourites));
    updateFavouriteButtons();
  });

  function addRecommendedBadges() {
    if (typeof cars === "undefined") {
      return;
    }

    document.querySelectorAll(".car-card, .featured-card").forEach(function (card) {
      const button = card.querySelector(".heart-button");
      const car = button ? cars[button.dataset.carId] : null;
      const image = card.querySelector(".car-image");

      if (!car || !car.recommended || !image) {
        return;
      }

      if (image.querySelector(".car-badge")) {
        return;
      }

      const badge = document.createElement("span");
      badge.className = "car-badge";
      badge.textContent = "Рекомендовано";
      image.appendChild(badge);
    });
  }

  function updateCartCount() {
    let cart = [];

    if (user && user.email) {
      const key = "carvaultCart_" + user.email.toLowerCase();
      cart = JSON.parse(localStorage.getItem(key)) || [];
    }

    document.querySelectorAll(".cart-count").forEach(function (counter) {
      counter.textContent = cart.length;
      counter.classList.toggle("has-items", cart.length > 0);
    });
  }

  function updateLoginLinks() {
    const hasSession =
      localStorage.getItem("carvaultLoggedIn") === "true" || sessionStorage.getItem("carvaultLoggedIn") === "true";
    const isLoggedIn = Boolean(hasSession && user && user.email);

    const links = document.querySelectorAll(".login-btn, .footer-login-link");

    links.forEach(function (link) {
      if (!isLoggedIn) {
        link.textContent = "Увійти";
        link.href = "login.html";
        return;
      }

      link.textContent = "Вийти";
      link.href = "#";
      link.addEventListener("click", function (event) {
        event.preventDefault();
        localStorage.removeItem("carvaultLoggedIn");
        sessionStorage.removeItem("carvaultLoggedIn");
        localStorage.removeItem("carvaultUser");
        window.location.href = "index.html";
      });
    });
  }

  function markActiveNavigation() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === currentPage);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      if (targetId === "#") {
        event.preventDefault();
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  updateFavouriteButtons();
  addRecommendedBadges();
  updateCartCount();
  updateLoginLinks();
  markActiveNavigation();
});
