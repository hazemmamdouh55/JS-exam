

const savedcountry = JSON.parse(localStorage.getItem("savedcountry"));
const exploreBtn = document.getElementById("global-search-btn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {

        if (!savedcountry || savedcountry.length === 0) {
            console.log("no country exist");
            return;
        }

        const countryCode = savedcountry[0].countryCode;
        const city = savedcountry[0].city;

        const reqEvents = new XMLHttpRequest();
        reqEvents.open(
            "GET",
            `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${encodeURIComponent(city)}&countryCode=${countryCode}&size=10`
        );
        reqEvents.send();

        reqEvents.onload = function () {
            if (reqEvents.status >= 200 && reqEvents.status < 300) {
                const data = JSON.parse(reqEvents.response);
                const events = data._embedded?.events || [];
                displayEvents(events);
            } else {
                console.error("Failed to fetch events", reqEvents.status);
            }
        };

    });
}

function displayEvents(list) {
    let blackbox = ``;

    list.forEach(e => {
        const name = e.name;
        const date = e.dates?.start?.localDate || "TBD";
        const time = e.dates?.start?.localTime || "";
        const venue = e._embedded?.venues?.[0]?.name || "Unknown Venue";
        const city = e._embedded?.venues?.[0]?.city?.name || "";
        const img = e.images?.[0]?.url || "https://via.placeholder.com/400x200";
        const url = e.url || "#";

        blackbox += `
        <div class="event-card">
            <div class="event-card-image">
                <img src="${img}" alt="${name}">
            </div>
            <div class="event-card-body">
                <h3>${name}</h3>
                <div class="event-card-info">
                    <div>${date} ${time}</div>
                    <div>${venue}, ${city}</div>
                </div>
                <div class="event-card-footer">
                    <a href="${url}" target="_blank">Buy Tickets</a>
                </div>
            </div>
        </div>`;
    });

    document.getElementById("events-content").innerHTML = blackbox;
}
