var hourElement = document.getElementById("hour");
var minutesElement = document.getElementById("minutes");
var secondsElement = document.getElementById("seconds");
var ampmElement = document.getElementById("ampm");

function updateClock() {
  var h = new Date().getHours();
  var m = new Date().getMinutes();
  var s = new Date().getSeconds();
  var ampm = "AM";

  if (h >= 12) {
    h -= 12;
    ampm = "PM";
  }

  h = h < 10 ? 0${h} : h;
  m = m < 10 ? 0${m} : m;
  s = s < 10 ? 0${s} : s;

  hourElement.innerText = h;
  minutesElement.innerText = m;
  secondsElement.innerText = s;
  ampmElement.innerText = ampm;

  setTimeout(updateClock, 1000);
}

updateClock();