
// GET HTML ELEMENTS
const clockTime = document.getElementById("clockTime");
const clockDate = document.getElementById("clockDate");
const greeting = document.getElementById("greeting");
const period = document.getElementById("period");
const timezone = document.getElementById("timezone");

const format12 = document.getElementById("format12");
const format24 = document.getElementById("format24");

// DEFAULT TIME FORMAT
let is24Hour = false;


// FUNCTION TO UPDATE THE CLOCK
function updateClock() {

    // GET CURRENT DATE AND TIME
    const now = new Date();

    // GET HOURS
    const hours = now.getHours();

    // DETERMINE GREETING
    if (hours < 12) {
        greeting.textContent = "Good Morning";
    } 
    else if (hours < 17) {
        greeting.textContent = "Good Afternoon";
    } 
    else {
        greeting.textContent = "Good Evening";
    }

    // FORMAT TIME
    const timeOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: !is24Hour
    };

    const formattedTime = new Intl.DateTimeFormat(
        "en-US",
        timeOptions
    ).format(now);

    // DISPLAY TIME
    if (is24Hour) {
        clockTime.textContent = formattedTime;
        period.style.display = "none";
    } 
    else {
        const parts = new Intl.DateTimeFormat("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        }).formatToParts(now);

        const hour = parts.find(p => p.type === "hour").value;
        const minute = parts.find(p => p.type === "minute").value;
        const second = parts.find(p => p.type === "second").value;
        const dayPeriod = parts.find(p => p.type === "dayPeriod").value;

        clockTime.textContent = `${hour}:${minute}:${second}`;
        period.textContent = dayPeriod;
        period.style.display = "inline";
    }

    // DISPLAY DATE
    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    clockDate.textContent = new Intl.DateTimeFormat(
        "en-US",
        dateOptions
    ).format(now);

    // DISPLAY LOCAL TIMEZONE
    const localTimezone = Intl.DateTimeFormat()
        .resolvedOptions().timeZone;

    timezone.textContent = localTimezone;

    // UPDATE BUTTON STYLES
    format12.classList.toggle("active", !is24Hour);
    format24.classList.toggle("active", is24Hour);
}


// 12-HOUR FORMAT BUTTON
format12.addEventListener("click", function() {

    is24Hour = false;
    updateClock();

});


// 24-HOUR FORMAT BUTTON
format24.addEventListener("click", function() {

    is24Hour = true;
    updateClock();

});


// INITIAL CLOCK UPDATE
updateClock();


// AUTOMATIC UPDATE EVERY SECOND
setInterval(updateClock, 1000);
