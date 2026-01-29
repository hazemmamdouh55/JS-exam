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

        const reqlongHoliday = new XMLHttpRequest();
        reqlongHoliday.open(
            "GET",
            `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`
        );
        reqlongHoliday.send();

        reqlongHoliday.addEventListener("load", function () {
            if (reqlongHoliday.status >= 200 && reqlongHoliday.status < 300) {
                const holidays = JSON.parse(reqlongHoliday.response);
                displayHolidays(holidays);
            }
        });
    });
}



function displayHolidays(list) {
    let blackbox = ``;

    for (let index = 0; index < list.length; index++) {

        const start = new Date(list[index].startDate);
        const end = new Date(list[index].endDate);

        const startDay = start.getDate();
        const endDay = end.getDate();

        const startMonth = start.toLocaleString("en-US", { month: "short" });
        const endMonth = end.toLocaleString("en-US", { month: "short" });

        const infoClass = list[index].needBridgeDay ? "warning" : "success";
        const infoText = list[index].needBridgeDay
            ? "Requires taking a bridge day off"
            : "No extra days off needed!";

        blackbox += `
        <div class="lw-card">
            <div class="lw-card-header">
              <span class="lw-badge">
                <i class="fa-solid fa-calendar-days"></i>
                ${list[index].dayCount} Days
              </span>
              <button class="holiday-action-btn">
                <i class="fa-regular fa-heart"></i>
              </button>
            </div>

            <h3>Long Weekend #${index + 1}</h3>

            <div class="lw-dates">
              <i class="fa-regular fa-calendar"></i>
              ${startMonth} ${startDay} - ${endMonth} ${endDay}, ${start.getFullYear()}
            </div>

            <div class="lw-info-box ${infoClass}">
              <i class="fa-solid fa-info-circle"></i>
              ${infoText}
            </div>
        </div>`;
    }

    document.getElementById("lw-content").innerHTML = blackbox;
}

