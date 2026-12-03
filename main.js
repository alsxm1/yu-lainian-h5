(() => {
  const landing = document.getElementById("landing");
  const journey = document.getElementById("journey");
  const poster = document.querySelector(".poster");
  const startBtn = document.getElementById("startBtn");
  const backBtn = document.getElementById("backBtn");

  let entering = false;

  function enterJourney() {
    if (entering) return;
    entering = true;
    startBtn.classList.add("is-spinning");
    poster.classList.add("is-entering");

    window.setTimeout(() => {
      landing.classList.add("is-leaving");
      journey.classList.add("is-active");
      journey.setAttribute("aria-hidden", "false");
      landing.setAttribute("aria-hidden", "true");
    }, 920);
  }

  function backHome() {
    journey.classList.remove("is-active");
    journey.setAttribute("aria-hidden", "true");
    landing.classList.remove("is-leaving");
    landing.setAttribute("aria-hidden", "false");
    startBtn.classList.remove("is-spinning");
    poster.classList.remove("is-entering");
    entering = false;
  }

  startBtn.addEventListener("click", enterJourney);
  backBtn.addEventListener("click", backHome);
})();
