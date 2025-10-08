function updateTimes() {
  let cityOneElement = document.querySelector("#city-1");
  let cityOneDateElement = cityOneElement.querySelector(".date");
  let cityOneTimeElement = cityOneElement.querySelector(".time");
  let cityOnesTime = moment().tz("Europe/London");

  cityOneDateElement.innerHTML = cityOnesTime.format("MMMM Do YYYY");
  cityOneTimeElement.innerHTML = cityOnesTime.format(
    "h:mm:ss [<small>]A[</small>]"
  );
  let cityTwoElement = document.querySelector("#city-2");
  let cityTwoDateElement = cityTwoElement.querySelector(".date");
  let cityTwoTimeElement = cityTwoElement.querySelector(".time");
  let cityTwosTime = moment().tz("Africa/Johannesburg");

  cityTwoDateElement.innerHTML = cityTwosTime.format("MMMM Do YYYY");
  cityTwoTimeElement.innerHTML = cityTwosTime.format(
    "h:mm:ss [<small>]A[</small>]"
  );
}
function changeCity(event) {
  let cityTimezoneElement = event.target.value;
  let cityNames = cityTimezoneElement.replace("_", " ").split("/")[1];
  let cityTimezone = moment().tz(cityTimezoneElement);
  let citiesElement = document.querySelector("#cities");
  citiesElement.innerHTML = `
         <div class="city">
          <div>
            <h2>${cityNames}</h2>
            <div class="date">${cityTimezone.format("MMMM Do YYYY")}</div>
          </div>
          <div class="time">${cityTimezone.format(
            "h:mm:ss"
          )} <small>${cityTimezone.format("A")}</small></div>
        </div>
        `;
}

updateTimes();
setInterval(updateTimes, 1000);

let collectionCityElement = document.querySelector("#collection-city");
collectionCityElement.addEventListener("change", changeCity);
