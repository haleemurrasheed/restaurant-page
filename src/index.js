import './styles.css';

import createHomePage from './home';
import createMenuPage from './menu';    
import createAboutPage from './about';  

//createHomePage();
//import { greeting } from "./greeting";
//console.log(greeting);
//console.log("Hello from our Restaurant!");
//alert("Hola Mundo!");

//Get button references
const homeBtn = document.getElementById('home-btn');
const menuBtn = document.getElementById('menu-btn');
const aboutBtn = document.getElementById('about-btn');

// Function to remove active class from all buttons
function clearActiveButtons() {
    homeBtn.classList.remove('active');
    menuBtn.classList.remove('active');
    aboutBtn.classList.remove('active');
}
// Function to set active button and load page
function loadPage(pageFunction, activeButton) {
    clearActiveButtons();
    activeButton.classList.add('active');
    pageFunction();

}
    //load homepage when the page first loads
loadPage(createHomePage, homeBtn);

//Set up event listeners
homeBtn.addEventListener('click', () => {
    loadPage(createHomePage, homeBtn);
});

menuBtn.addEventListener('click', () => {
    loadPage(createMenuPage, menuBtn);
});

aboutBtn.addEventListener('click', () => {
    loadPage(createAboutPage, aboutBtn);
});

console.log("Restaurant page loaded!");
