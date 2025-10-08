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

updateTimes();
setInterval(updateTimes, 1000);
