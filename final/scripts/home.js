import { getDishes } from "./dishes.js";
const featuredList = document.querySelector("#featured-list");
const featuredIds = [2, 8, 12];
function createFeaturedCard(dish){
    return `
        <article class="dish-card">
            <img src="images/${dish.image}" alt="Photo of ${dish.name}" width="400" height="300" loading="lazy">
            <h3>${dish.name}</h3>
            <p>Region: ${dish.region}</p>
            <p>Category: ${dish.category}</p>
            <p>Prep time: ${dish.prepTime}</p>
        </article>
    `;
}
async function showFeaturedDishes() {
    const dishes = await getDishes();
    const featured = dishes.filter((dish) => featuredIds.includes(dish.id));
    if(featured.length === 0){
        featuredList.innerHTML = "<p>Featured dishes are unavailable right now. Please visit the Dishes page</p>";
        return;
    }
    featuredList.innerHTML = featured.map(createFeaturedCard).join("");
}
showFeaturedDishes();