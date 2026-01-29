const savedcountry = JSON.parse(localStorage.getItem("savedcountry"));


const exploreBtn = document.getElementById("global-search-btn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {

        const savedcountry = JSON.parse(localStorage.getItem("savedcountry"));

        if (!savedcountry || savedcountry.length === 0) {
            console.log("no country exist");
            return;
        }

        const countryCode = savedcountry[0].countryCode;
        const year = savedcountry[0].year || 2026;

        const reqHoliday = new XMLHttpRequest();
        reqHoliday.open(
            "GET",
            `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`
        );
        reqHoliday.send();

        reqHoliday.addEventListener("load", function () {
            if (reqHoliday.status >= 200 && reqHoliday.status < 300) {
                const holidays = JSON.parse(reqHoliday.response);
                displayHolidays(holidays);
            } else {
                console.error("Failed to fetch holidays", reqHoliday.status);
            }
        });
    });
}


function displayHolidays(list) {
    let blackbox = ``;

    for (let index = 0; index < list.length; index++) {
        const dateObj = new Date(list[index].date);
        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("en-US", { month: "short" });
        const weekday = dateObj.toLocaleString("en-US", { weekday: "long" });

        blackbox += `
           <div class="holiday-card">
                <div class="holiday-card-header">
                  <div class="holiday-date-box">
                      <span class="day">${day}</span>
                      <span class="month">${month}</span>
                  </div>
                  <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
                </div>
                <h3>${list[index].localName}</h3>
                <p class="holiday-name">${list[index].name}</p>
                <div class="holiday-card-footer">
                  <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${weekday}</span>
                  <span class="holiday-type-badge">Public</span>
                </div>
           </div>`;
    }

    document.getElementById("holidays-content").innerHTML = blackbox;
}
