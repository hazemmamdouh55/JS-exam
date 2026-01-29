import "./views/dashbord.js"
import Countryname from "./views/dashbord.js";
import "./views/longholiday.js";
import "./views/holidays.js";
import "./views/event.js"
import "./views/exchange.js"
function countrydrop(){

}
document.querySelector("#global-search-btn").addEventListener("click", () => {
    const city = document.querySelector("#global-city").value;
    const year = document.querySelector("#global-year").value;

    const trigger = document.getElementById("drop-two");
    const countryName = trigger.querySelector(".selected-text")?.textContent || "";
    const countryCode = trigger.querySelector(".flag-img")?.alt || "";

    const currentcountry = new Countryname(countryCode, city, year);
    console.log(currentcountry);

    document.getElementById("selected-country-flag").innerHTML = 
        `<img src="https://flagcdn.com/w80/${countryCode.toLowerCase()}.png" alt="${countryName}">`;
    document.getElementById("selected-country-name").textContent = countryName;
    document.getElementById("selected-city-name").textContent = `• ${city}`;
});

const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".view");

navItems.forEach(item => {
    item.addEventListener("click", function(e) {
        e.preventDefault();

        const targetId = item.dataset.view + "-view";
        const targetSection = document.getElementById(targetId);

        if (!targetSection) return;

        sections.forEach(sec => sec.classList.remove("active"));

        targetSection.classList.add("active");

        navItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
    });
});
// Function to show or hide the loading overlay
export function toggleLoader(show = true, text = "Loading...") {
    const overlay = document.getElementById("loading-overlay");
    const loadingText = document.getElementById("loading-text");

    if (!overlay) return; // لو مش موجود، لا تعمل شيء

    // تعيين النص لو محتاج
    loadingText.textContent = text;

    if (show) {
        overlay.classList.remove("hidden"); // أظهر اللودر
    } else {
        overlay.classList.add("hidden"); // اخفي اللودر
    }
}
