function updateTimes() {
  // City 1 (London)
  let cityOneElement = document.querySelector("#city-1");
  let cityOneDateElement = cityOneElement.querySelector(".date");
  let cityOneTimeElement = cityOneElement.querySelector(".time");
  let cityOnesTime = moment().tz("Europe/London");

  cityOneDateElement.innerHTML = cityOnesTime.format("MMMM Do YYYY");
  cityOneTimeElement.innerHTML =
    cityOnesTime.format("h:mm:ss") +
    ` <small>${cityOnesTime.format("A")}</small>`;

  // City 2 (Johannesburg)
  let cityTwoElement = document.querySelector("#city-2");
  if (cityTwoElement) {
    // only update if it exists
    let cityTwoDateElement = cityTwoElement.querySelector(".date");
    let cityTwoTimeElement = cityTwoElement.querySelector(".time");
    let cityTwosTime = moment().tz("Africa/Johannesburg");

    cityTwoDateElement.innerHTML = cityTwosTime.format("MMMM Do YYYY");
    cityTwoTimeElement.innerHTML =
      cityTwosTime.format("h:mm:ss") +
      ` <small>${cityTwosTime.format("A")}</small>`;
  }
}

function changeCity(event) {
  let cityTimezoneElement = event.target.value;
  if (cityTimezoneElement === "current location") {
    cityTimezoneElement = moment.tz.guess();
  }

  let cityNames = cityTimezoneElement.split("/")[1].replace("_", " ");
  let cityTimezone = moment().tz(cityTimezoneElement);
  let citiesElement = document.querySelector(".cities");

  citiesElement.innerHTML = `
    <div class="city">
      <div>
        <h2>${cityNames}</h2>
        <div class="date">${cityTimezone.format("MMMM Do YYYY")}</div>
      </div>
      <div class="time">${cityTimezone.format("h:mm:ss")} 
        <small>${cityTimezone.format("A")}</small>
      </div>
    </div>
    <a href="index.html">Show all the cities</a>
  `;
}

// Run the clock for default cities
updateTimes();
setInterval(updateTimes, 1000);

// Add event listener for dropdown
let collectionCityElement = document.querySelector("#collection-city");
collectionCityElement.addEventListener("change", changeCity);
