import { isFavorite, toggleFavorite } from "./favorites.js";
import { getDishes } from "./dishes.js";
const dishList = document.querySelector("#dish-list");
const modal = document.querySelector("#dish-modal");
const modalClose = document.querySelector("#modal-close");
let allDishes = [];
const regionFilter = document.querySelector("#region-filter");
const dishCount = document.querySelector("#dish-count")
function createDishCard(dish){
    return`
        <article class="dish-card">
            <img src="images/${dish.image}" alt="${dish.name}" width="400" height="300" loading="lazy">
            <h2>${dish.name}</h2>
            <p>Region: ${dish.region}</p>
            <p>Category: ${dish.category}</p>
            <p>Prep time: ${dish.prepTime}</p>
            <button type="button" class="details-button" data-id="${dish.id}">View details</button>
            <button type="button" class="favorite-button" data-id="${dish.id}" aria-pressed="${isFavorite(dish.id)}" aria-label="Favorite ${dish.name}">${isFavorite(dish.id) ? "♥" : "♡"}</button>
        </article>
    `;
}
function displayDishes(dishes){
    if(dishes.length === 0){
        dishList.innerHTML = "<p>No dishes to show here yet. Tap the heart on a dish to save it as a favorite.</p>";
    } else{
        dishList.innerHTML = dishes.map(createDishCard).join("");
    }
    dishCount.textContent = `Showing ${dishes.length} of ${allDishes.length} dishes`;
}

function openModal(dish){
    document.querySelector("#modal-title").textContent = dish.name;
    document.querySelector("#modal-meta").textContent = `${dish.region} | ${dish.category} | ${dish.prepTime}`;
    document.querySelector("#modal-description").textContent = dish.description;
    document.querySelector("#modal-ingredients").innerHTML = dish.ingredients
        .map((item) => `<li>${item}</li>`)
        .join("");
    modal.showModal();
}
dishList.addEventListener("click", (event) => {
    const favoriteButton = event.target.closest(".favorite-button");
    if(favoriteButton){
        const nowfavorite = toggleFavorite(Number(favoriteButton.dataset.id));
        favoriteButton.setAttribute("aria-pressed", nowfavorite);
        favoriteButton.textContent = nowfavorite ? "♥" : "♡";
        if(regionFilter.value === "favorites"){
            displayDishes(getSelectedDishes());
        }
        return;
    }
    const detailsButton = event.target.closest(".details-button");
    if(!detailsButton){
        return;
    }
    const dish = allDishes.find((item) => item.id === Number(detailsButton.dataset.id));
    openModal(dish);
})
modalClose.addEventListener("click", () => {
    modal.close();
})

function getRegionGroup(dish){
    return dish.region.split(" (")[0];
}

function getSelectedDishes(){
    const selected = regionFilter.value;
    if(selected === "all"){
        return allDishes;
    }
    if(selected === "favorites"){
        return allDishes.filter((dish) => isFavorite(dish.id));
    }
    return allDishes.filter((dish) => getRegionGroup(dish) === selected);
}
regionFilter.addEventListener("change", () => {
    displayDishes(getSelectedDishes());
});

async function loadAndDisplayDishes(){
    const dishes = await getDishes();
    if(dishes.length === 0){
        dishList.innerHTML = "<p>Sorry, the dishes could not be loaded. Please try again later.</p>";
        return;
    }
    allDishes = dishes;
    displayDishes(dishes);
}
loadAndDisplayDishes();