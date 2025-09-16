document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("container");
  const trafficLight = document.createElement("div");
  trafficLight.className = "traffic-light";

  const lightColors = ["red", "yellow", "green"];
  lightColors.forEach((color) => {
    const lights = document.createElement("div");
    lights.className = `light ${color}`;
    trafficLight.appendChild(lights);
  });

  const timer = document.createElement("div");
  timer.className = "timer";
  timer.id = "timer";
  timer.textContent = "3";

  container.appendChild(trafficLight);
  container.appendChild(timer);

  const lights = document.querySelectorAll(".light");
  const timerDisplay = document.getElementById("timer");

  const lightDurations = [3000, 5000, 3000];
  let currentLight = 0;
  let startTime = performance.now();

  function activateLight(index) {
    lights.forEach((light) => light.classList.remove("active"));
    lights[index].classList.add("active");
    currentLight = index;
    startTime = performance.now();
  }
  function switchToNextLight() {
    currentLight = (currentLight + 1) % 3;
    activateLight(currentLight);
  }
  function updateTimer() {
    const elapsed = performance.now() - startTime;
    const remaining = lightDurations[currentLight] - elapsed;
    timerDisplay.textContent = Math.ceil(remaining / 1000);
    if (remaining <= 0) {
      switchToNextLight();
    }
    requestAnimationFrame(updateTimer);
  }

  activateLight(0);
  requestAnimationFrame(updateTimer);
});
