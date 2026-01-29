
const reqname = new XMLHttpRequest();
reqname.open("GET", "https://date.nager.at/api/v3/AvailableCountries");
reqname.send();

reqname.addEventListener('load', function () {
    if (reqname.status >= 200 && reqname.status < 300) {
        displaycountryoption(JSON.parse(reqname.response));
    }
});

function displaycountryoption(list) {
    let blackbox = ``;
    for (let index = 0; index < list.length; index++) {
        blackbox += `
          <div class="custom-select-option" data-value="${list[index].countryCode}"
               data-name="${list[index].name}">
            <img src="https://flagcdn.com/w40/${list[index].countryCode.toLowerCase()}.png" 
                 alt="${list[index].countryCode}" class="flag-img" 
                 onerror="this.style.display='none'">
            <span class="country-name">${list[index].name}</span>
            <span class="country-code">${list[index].countryCode}</span>
          </div>`;
    }
    document.getElementById("options").innerHTML = blackbox;
}

export default class Countryname {
    constructor(country, city, year) {
        this.country = country;
        this.city = city;
        this.year = year;
    }
}

const trigger = document.getElementById("drop-two");
const dropdown = document.getElementById("drop-one");

trigger.addEventListener("click", () => {
    trigger.classList.toggle("open");
    dropdown.classList.toggle("open");
});

let currentSelectedCountry = [];   

export function selectedcountry(country) {
    const trigger = document.getElementById("drop-two");

    trigger.innerHTML = `
        <span class="flag">
            <img id="trigger-flag" src="https://flagcdn.com/w40/${country.countryCode.toLowerCase()}.png"
                 alt="${country.countryCode}"
                 class="flag-img"
                 onerror="this.style.display='none'">
        </span>
        <span class="selected-text">${country.name}</span>
        <i class="arrow fa-solid fa-chevron-down"></i>
    `;

    currentSelectedCountry = {
        name: country.name,
        countryCode: country.countryCode,
        flagUrl: `https://flagcdn.com/w40/${country.countryCode.toLowerCase()}.png`,
        city: document.getElementById("global-city").value,
       year:2026
    }
    const savedcountry = [currentSelectedCountry];

    localStorage.setItem(
        "savedcountry",
        JSON.stringify(savedcountry)
    );
    ;

    const flagImg = document.querySelector("#selected-country-flag img");
    flagImg.src = currentSelectedCountry.flagUrl;
    flagImg.alt = country.name;
    document.getElementById("selected-country-name").textContent = country.name;
    document.getElementById("selected-city-name").textContent = `• ${currentSelectedCountry.city}`;
}
document.getElementById("options").addEventListener("click", function (e) {
    const option = e.target.closest(".custom-select-option");
    if (!option) return;

    selectedcountry({
        name: option.dataset.name,
        countryCode: option.dataset.value
    });
});
reqname.addEventListener('load', function () {
    if (reqname.status >= 200 && reqname.status < 300) {
        const countries = JSON.parse(reqname.response);
        displaycountryoption(countries);

        const randomIndex = Math.floor(Math.random() * countries.length);
        const randomCountry = countries[randomIndex];

        selectedcountry(randomCountry);
    }
});
document.getElementById("selected-country-flag").addEventListener("load",function(e){



})
const selectedDiv = document.getElementById("selected-destination");
const clearBtn = document.getElementById("clear-selection-btn");
const exploreBtn = document.getElementById("global-search-btn");

selectedDiv.style.display = "none";

// زح الـ localStorage
if (clearBtn) {
    clearBtn.addEventListener("click", function () {
        selectedDiv.style.display = "none";
    });
}

if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
        const savedcountry = JSON.parse(localStorage.getItem("savedcountry"));
        if (savedcountry && savedcountry.length > 0) {
            selectedDiv.style.display = "flex"; // يظهر الديف
        } else {
            selectedDiv.style.display = "none"; // يفضل مخفي
        }
    });
}

function toggleCountryInfo() {
    const placeholder = document.getElementById("country-info-placeholder");
    const details = document.getElementById("country-info-details");

    const savedcountry = JSON.parse(localStorage.getItem("savedcountry"));

    if (savedcountry && savedcountry.length > 0) {
        // في دولة
        placeholder.style.display = "none";
        details.style.display = "block";
    } else {
        // مفيش دولة
        placeholder.style.display = "block";
        details.style.display = "none";
    }
}




//detalis\


function getCountryInfo() {

    const savedcountry = JSON.parse(localStorage.getItem("savedcountry"));

    if (!savedcountry || savedcountry.length === 0) {
        console.log("no country exist");
        return;
    }

    const countryCode = savedcountry[0].countryCode;

    const reqInfo = new XMLHttpRequest();
    reqInfo.open(
        "GET",
        `https://restcountries.com/v3.1/alpha/${countryCode}`
    );
    reqInfo.send();

    reqInfo.addEventListener("load", function () {
        if (reqInfo.status >= 200 && reqInfo.status < 300) {
            const country = JSON.parse(reqInfo.response)[0];
            renderCountryInfo(country);
        }
    });
}
function setValue(label, value) {
    const el = [...document.querySelectorAll(".dashboard-country-detail")]
        .find(d => d.querySelector(".label")?.textContent === label);
    if (el && value !== undefined) {
        el.querySelector(".value").textContent = value;
    }
}

function renderCountryInfo(country) {

    // Header
    const flagImg = document.querySelector(".dashboard-country-flag");
    if(flagImg){
        flagImg.src = country.flags.png;
        flagImg.alt = country.name.common;
    }

    const titleH3 = document.querySelector(".dashboard-country-title h3");
    if(titleH3) titleH3.textContent = country.name.common;

    const officialName = document.querySelector(".official-name");
    if(officialName) officialName.textContent = country.name.official;

    const region = document.querySelector(".region");
    if(region) region.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${country.region} • ${country.subregion || ""}`;

    // Details grid
    setValue("Capital", country.capital?.[0] || "—");
    setValue("Population", country.population?.toLocaleString() || "—");
    setValue("Area", country.area ? `${country.area.toLocaleString()} km²` : "—");
    setValue("Continent", country.continents?.[0] || "—");
    setValue("Calling Code", country.idd ? `${country.idd.root}${country.idd.suffixes?.[0] || ""}` : "—");
    setValue("Driving Side", country.car?.side || "—");
    setValue("Week Starts", country.startOfWeek || "—");

    const currencyBox = document.querySelector(".dashboard-country-extra:nth-child(1) .extra-tags");
    if(currencyBox){
        currencyBox.innerHTML = "";
        if(country.currencies){
            Object.values(country.currencies).forEach(c => {
                currencyBox.innerHTML += `<span class="extra-tag">${c.name} (${c.symbol})</span>`;
            });
        }
    }

    
    const langBox = document.querySelector(".dashboard-country-extra:nth-child(2) .extra-tags");
    if(langBox){
        langBox.innerHTML = "";
        if(country.languages){
            Object.values(country.languages).forEach(lang => {
                langBox.innerHTML += `<span class="extra-tag">${lang}</span>`;
            });
        }
    }

    // Borders
    const borderBox = document.querySelector(".dashboard-country-extra:nth-child(3) .extra-tags");
    if(borderBox){
        borderBox.innerHTML = "";
        if(country.borders && country.borders.length > 0){
            country.borders.forEach(code => {
                borderBox.innerHTML += `<span class="extra-tag border-tag">${code}</span>`;
            });
        } else {
            borderBox.innerHTML = `<span class="extra-tag">None</span>`;
        }
    }

    // Google Maps
    const mapLink = document.querySelector(".btn-map-link");
    if(mapLink) mapLink.href = country.maps.googleMaps;
}

// تشغيل عند الضغط على Explore
document.getElementById("global-search-btn")
    .addEventListener("click", getCountryInfo);

