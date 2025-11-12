var seconds = 0;
var minutes = 0;
var hours = 0;
var timer = null;
var running = false;

// Update the main display
function updateDisplay() {
  var h = hours < 10 ? "0" + hours : hours;
  var m = minutes < 10 ? "0" + minutes : minutes;
  var s = seconds < 10 ? "0" + seconds : seconds;
  document.getElementById("display").textContent = h + ":" + m + ":" + s;
}

// Stopwatch function
function runTimer() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  updateDisplay();
}

// Start button
document.getElementById("start").onclick = function() {
  if (!running) {
    timer = setInterval(runTimer, 1000);
    running = true;
  }
};

// Stop button
document.getElementById("stop").onclick = function() {
  clearInterval(timer);
  running = false;
};

// Reset button
document.getElementById("reset").onclick = function() {
  clearInterval(timer);
  running = false;
  seconds = 0;
  minutes = 0;
  hours = 0;
  document.getElementById("laps").innerHTML = "";
  updateDisplay();
};

// Lap button
document.getElementById("lap").onclick = function() {
  if (running) {
    var h = hours < 10 ? "0" + hours : hours;
    var m = minutes < 10 ? "0" + minutes : minutes;
    var s = seconds < 10 ? "0" + seconds : seconds;
    var lapTime = h + ":" + m + ":" + s;

    var li = document.createElement("li");
    li.textContent = "Lap " + (document.getElementById("laps").children.length + 1) + ": " + lapTime;
    document.getElementById("laps").appendChild(li);
  }
};

// Initialize
updateDisplay();