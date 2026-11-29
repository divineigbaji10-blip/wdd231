import { places } from '../data/discover.mjs';
const cardsSection = document.querySelector('#discover-cards');
function displayPlaces(items){
    cardsSection.innerHTML = '';
    items.forEach((place) => {
        const card = document.createElement('article');
        card.classList.add('place-card', `card-${place.id}`);
        card.innerHTML = `
            <h2>${place.name}</h2>
            <figure>
                <img src="${place.image}" alt="${place.name}" loading="lazy" width="300" height="200">
            </figure>
            <address>${place.address}</address>
            <p>${place.description}</p>
            <button type="button">Learn more</button>
        `;
        cardsSection.appendChild(card);
    });
}
displayPlaces(places);

const visitMessage = document.querySelector('#visit-message')
const msPerDay = 1000*60*60*24
function showVisitMessage(){
    const now = Date.now();
    const stored = localStorage.getItem('lastVisit');
    if(!stored){
        visitMessage.textContent = 'Welcome! Let us know if you have any questions';
    } else{
        const difference = now - Number(stored);
        const days = Math.floor(difference/msPerDay);
        if(difference < msPerDay){
            visitMessage.textContent = 'Back so soon! Awesome!';
        } else if(days === 1){
            visitMessage.textContent = 'You last visited 1 day ago.';
        } else{
            visitMessage.textContent = `You last visited ${days} days ago.`;
        }
    }
    localStorage.setItem('lastVisit', now);
}
showVisitMessage();

document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#lastModified').textContent = document.lastModified;

const menuButton = document.querySelector('#menu-button');
const navMenu = document.querySelector('#nav-menu');
if(menuButton && navMenu) {
    menuButton.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        if(navMenu.classList.contains('open')) {
            menuButton.textContent = '✕';
            menuButton.setAttribute('aria-label', 'Close menu');
        } else{
            menuButton.textContent = '☰'
            menuButton.setAttribute('aria-label', 'Open menu');
        }

    });
}