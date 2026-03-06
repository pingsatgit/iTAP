const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".dashboard-panel");

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    const panelId = tab.dataset.panel;

    for (const t of tabs) t.classList.remove("active");
    for (const p of panels) p.classList.remove("active");

    tab.classList.add("active");
    const activePanel = document.getElementById(panelId);
    if (activePanel) activePanel.classList.add("active");
  });
}

function animateCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  const duration = 1200;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.counter || 0);
    const start = performance.now();

    const frame = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      counter.textContent = Number.isInteger(target) ? Math.round(value) : value.toFixed(1);

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };

    requestAnimationFrame(frame);
  });
}

animateCounters();