let countdownInterval;
let remainingTime;
let paused = false;
let targetTime;

function startCountdown() {
  const minutesInput = document.getElementById("minutes");
  const minutes = parseInt(minutesInput.value);

  if (isNaN(minutes) || minutes <= 0) {
    alert("Please enter a valid number of minutes.");
    return;
  }

  // Clear the input as soon as timer starts
  minutesInput.value = "";

  // Set timer target time
  if (paused && typeof remainingTime !== "undefined") {
    targetTime = new Date().getTime() + remainingTime;
  } else {
    targetTime = new Date().getTime() + minutes * 60 * 1000;
  }
  paused = false;

  // Hide Start, Show Pause/Resume and Stop
  document.getElementById("startBtn").style.display = "none";
  document.getElementById("pauseResumeBtn").style.display = "inline-block";
  document.getElementById("stopTimerBtn").style.display = "inline-block";
  document.getElementById("pauseResumeBtn").textContent = "Pause";

  clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    const currentTime = new Date().getTime();
    remainingTime = targetTime - currentTime;

    if (remainingTime <= 0) {
      clearInterval(countdownInterval);
      document.getElementById("countdown").textContent = "Time’s up!";
      document.getElementById("pauseResumeBtn").style.display = "none";
      document.getElementById("stopTimerBtn").style.display = "none";
      document.getElementById("startBtn").style.display = "inline-block";
      paused = false;
      return alert("Countdown finished!");
    }

    const minutesLeft = Math.floor(
      (remainingTime % (1000 * 60 * 60)) / (1000 * 60)
    );
    const secondsLeft = Math.floor((remainingTime % (1000 * 60)) / 1000);

    document.getElementById("countdown").textContent = `${String(
      minutesLeft
    ).padStart(2, "0")}:${String(secondsLeft).padStart(2, "0")}`;
  }, 1000);
}

function togglePauseResume() {
  const btn = document.getElementById("pauseResumeBtn");
  if (!paused) {
    // Pause
    clearInterval(countdownInterval);
    paused = true;
    btn.textContent = "Resume";
  } else {
    // Resume
    paused = false;
    btn.textContent = "Pause";
    targetTime = new Date().getTime() + remainingTime;
    clearInterval(countdownInterval);
    countdownInterval = setInterval(() => {
      const currentTime = new Date().getTime();
      remainingTime = targetTime - currentTime;

      if (remainingTime <= 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown").textContent = "Time’s up!";
        document.getElementById("pauseResumeBtn").style.display = "none";
        document.getElementById("stopTimerBtn").style.display = "none";
        document.getElementById("startBtn").style.display = "inline-block";
        paused = false;
        return alert("Countdown finished!");
      }

      const minutesLeft = Math.floor(
        (remainingTime % (1000 * 60 * 60)) / (1000 * 60)
      );
      const secondsLeft = Math.floor((remainingTime % (1000 * 60)) / 1000);

      document.getElementById("countdown").textContent = `${String(
        minutesLeft
      ).padStart(2, "0")}:${String(secondsLeft).padStart(2, "0")}`;
    }, 1000);
  }
}

function stopCountdown() {
  clearInterval(countdownInterval);
  paused = false;
  remainingTime = undefined;

  // Reset display and buttons
  document.getElementById("countdown").textContent = "00:00";
  document.getElementById("startBtn").style.display = "inline-block";
  document.getElementById("pauseResumeBtn").style.display = "none";
  document.getElementById("stopTimerBtn").style.display = "none";

  // Clear the input field
  document.getElementById("minutes").value = "";
}
