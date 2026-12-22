"use strict";

// Install tabs: click, or the arrow keys.
const tabs = [...document.querySelectorAll("[role=tab]")];

function openTab(tab) {
  tabs.forEach((other) => {
    const on = other === tab;
    other.setAttribute("aria-selected", String(on));
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.getAttribute("aria-controls")).hidden = !on;
  });
  document.getElementById("docker-note").hidden = tab.id !== "t-docker";
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => openTab(tab));
  tab.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

    if (step) {
      const next = tabs[(i + step + tabs.length) % tabs.length];
      openTab(next);
      next.focus();
    }
  });
});

document.querySelectorAll(".copy").forEach((button) => button.addEventListener("click", async () => {
  const code = button.previousElementSibling;

  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = "Copied";
  } catch (error) {
    getSelection().selectAllChildren(code);
    button.textContent = "Selected";
  }

  setTimeout(() => { button.textContent = "Copy"; }, 2000);
}));

// The street. Names walk from the house to the guard; the bad ones go no further.
const lane = document.getElementById("lane");
const post = document.querySelector(".post");
const house = document.querySelector(".house");
const NAMES = [["wikipedia.org"], ["doubleclick.net", true], ["github.com"], ["app-measurement.com", true],
  ["netflix.com"], ["scorecardresearch.com", true], ["weather.gov"], ["googlesyndication.com", true], ["spotify.com"], ["criteo.com", true]];
let turn = 0;

function move(x, y = 0, degrees = 0) {
  return `translate(${x}px, ${y}px) rotate(${degrees}deg)`;
}

function send() {
  if (document.hidden) {
    return;
  }

  const [name, bad] = NAMES[turn++ % NAMES.length];
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = name;
  lane.append(tag);

  const end = lane.clientWidth + 20;
  const start = house.getBoundingClientRect().left;
  const gate = post.offsetLeft - post.offsetWidth / 2 - tag.offsetWidth + 6;
  const speed = Math.max(80, end / 10);
  const walk = tag.animate({ transform: [move(start), move(gate)], opacity: [0, 1, 1, 1] },
    { duration: Math.max(600, (gate - start) / speed * 1000), fill: "forwards" });

  walk.onfinish = () => {
    tag.classList.toggle("bad", Boolean(bad));
    const next = bad
      ? tag.animate({ transform: [move(gate), move(gate - 14, -34, -8), move(gate - 34, 80, -28)] },
        { duration: 1100, delay: 450, easing: "ease-in", fill: "forwards" })
      : tag.animate({ transform: [move(gate), move(end)] },
        { duration: (end - gate) / speed * 1000, fill: "forwards" });
    next.onfinish = () => tag.remove();
  };
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  lane.replaceChildren();
  lane.classList.add("moving");
  send();
  setInterval(send, 2100);
}
