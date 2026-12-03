(() => {
  const landing = document.getElementById("landing");
  const journey = document.getElementById("journey");
  const startBtn = document.getElementById("startBtn");
  const backBtn = document.getElementById("backBtn");

  function createRipple(event, button) {
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.4;
    const x = (event.clientX || rect.left + rect.width / 2) - rect.left - size / 2;
    const y = (event.clientY || rect.top + rect.height / 2) - rect.top - size / 2;

    const ripples = [
      { delay: 0, scale: 1 },
      { delay: 90, scale: 0.86 },
      { delay: 180, scale: 0.72 },
    ];

    ripples.forEach(({ delay, scale }) => {
      window.setTimeout(() => {
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.width = `${size * scale}px`;
        ripple.style.height = `${size * scale}px`;
        ripple.style.left = `${x + (size - size * scale) / 2}px`;
        ripple.style.top = `${y + (size - size * scale) / 2}px`;
        button.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
      }, delay);
    });
  }

  function enterJourney() {
    landing.classList.add("is-leaving");
    window.setTimeout(() => {
      journey.classList.add("is-active");
      journey.setAttribute("aria-hidden", "false");
      landing.setAttribute("aria-hidden", "true");
    }, 280);
  }

  function backHome() {
    journey.classList.remove("is-active");
    journey.setAttribute("aria-hidden", "true");
    landing.classList.remove("is-leaving");
    landing.setAttribute("aria-hidden", "false");
  }

  startBtn.addEventListener("pointerdown", (event) => {
    createRipple(event, startBtn);
  });

  startBtn.addEventListener("click", () => {
    window.setTimeout(enterJourney, 320);
  });

  backBtn.addEventListener("click", backHome);
})();
