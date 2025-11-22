let time = 30000;
const timer = document.getElementById("timer");
const button = document.getElementById("restartBtn");

function startTimer() {
  button.disabled = true;
  timer.classList.remove("animate");
  time = 30000;

  const interval = setInterval(() => {
    time--;

    let seconds = Math.floor(time / 1000);
    let milliseconds = time % 1000;

    timer.textContent = `${seconds}.${String(milliseconds).padStart(3, "0")}`;

    if (seconds === 10) {
      timer.classList.add("animate");
    }

    if (time <= 0) {
      clearInterval(interval);
      timer.textContent = "0.000";
      button.disabled = false;
    }
  }, 1);
}

button.addEventListener("click", startTimer);
startTimer();
