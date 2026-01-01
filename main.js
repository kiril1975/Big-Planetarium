function $(selector, root = document) {
  return root.querySelector(selector);
}

function $all(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

(function setYear() {
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

(function navToggle() {
  const btn = $(".nav-toggle");
  const menu = $("#primary-menu");

  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    const clickedInside = btn.contains(e.target) || menu.contains(e.target);
    if (!clickedInside && menu.classList.contains("is-open")) {
      menu.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
})();

(function contrastToggle() {
  const toggle = $("[data-contrast-toggle]");
  if (!toggle) return;

  const saved = localStorage.getItem("bp-contrast");
  if (saved === "on") document.body.classList.add("high-contrast");

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
    const isOn = document.body.classList.contains("high-contrast");
    localStorage.setItem("bp-contrast", isOn ? "on" : "off");
  });
})();

(function spaceFacts() {
  const btn = $("[data-fact-button]");
  const output = $("#fact-output");
  if (!btn || !output) return;

  const facts = [
    "The Milky Way is a spiral galaxy with hundreds of billions of stars.",
    "Light takes time to travel—when you look at space, you’re often seeing the past.",
    "Mars has the largest volcano we know of in the Solar System: Olympus Mons.",
    "Jupiter is so big that more than 1,300 Earths could fit inside it (by volume).",
    "Some stars are much bigger than our Sun, and some are much smaller.",
    "A ‘day’ on Mars is called a sol and is a little longer than an Earth day."
  ];

  btn.addEventListener("click", () => {
    const pick = facts[Math.floor(Math.random() * facts.length)];
    output.textContent = pick;
  });
})();

(function planetFilter() {
  const input = $("[data-planet-filter]");
  const group = $("[data-planet-group]");
  const cards = $all(".planet-card");
  const status = $("[data-filter-status]");

  if (!input || !group || cards.length === 0 || !status) return;

  function update() {
    const query = input.value.trim().toLowerCase();
    const groupVal = group.value;

    let shown = 0;

    cards.forEach((card) => {
      const name = (card.dataset.planet || "").toLowerCase();
      const cardGroup = card.dataset.group || "all";

      const matchesText = name.includes(query);
      const matchesGroup = groupVal === "all" ? true : cardGroup === groupVal;

      const visible = matchesText && matchesGroup;
      card.hidden = !visible;

      if (visible) shown += 1;
    });

    if (groupVal === "all" && query === "") {
      status.textContent = "Showing all planets.";
    } else {
      status.textContent = `Showing ${shown} planet${shown === 1 ? "" : "s"} (filter applied).`;
    }
  }

  input.addEventListener("input", update);
  group.addEventListener("change", update);
})();

(function marsSlider() {
  const slider = $("[data-earth-weight]");
  const earthOut = $("[data-earth-output]");
  const marsOut = $("[data-mars-output]");

  if (!slider || !earthOut || !marsOut) return;

  function update() {
    const earthKg = Number(slider.value);
    earthOut.textContent = `${earthKg} kg`;

    const marsKg = (earthKg * 0.38);
    marsOut.textContent = marsKg.toFixed(1);
  }

  slider.addEventListener("input", update);
  update();
})();