// Script.js
// Toggle Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click",() => 
{
    mobileMenu.classList.toggle("active");
});