"use strict";

const root = document.documentElement.classList;

// Without this script all panels show. With it they become tabs: click, or the arrow keys.
function openTab(tab) {
  tab.parentElement.querySelectorAll("[role=tab]").forEach((other) => {
    const on = other === tab;
    other.setAttribute("aria-selected", String(on));
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.getAttribute("aria-controls")).hidden = !on;
  });
}

document.querySelectorAll("[role=tablist]").forEach((list) => {
  const tabs = [...list.querySelectorAll("[role=tab]")];
  openTab(tabs[0]);

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => openTab(tab));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];

      if (step) {
        const next = tabs[(i + step + tabs.length) % tabs.length];
        event.preventDefault();
        openTab(next);
        next.focus();
      }
    });
  });
});

// A link to #p-docker opens that tab, also when it comes from another page.
function openLinked(hash) {
  const panel = document.getElementById(hash.slice(1));

  if (panel?.matches("[role=tabpanel]")) {
    openTab(document.getElementById(panel.getAttribute("aria-labelledby")));
    return panel;
  }

  return null;
}

// The click opens the tab first, so that the browser can then go to it.
document.querySelectorAll('a[href^="#p-"]').forEach((link) => link.addEventListener("click", (event) => {
  if (!event.ctrlKey && !event.metaKey && !event.shiftKey) {
    openLinked(link.hash);
  }
}));
addEventListener("hashchange", () => openLinked(location.hash)?.scrollIntoView());
openLinked(location.hash)?.scrollIntoView();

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

root.add("tabbed");

// ---- The small animations. They run only in view, and stop with the button "Pause the animation". ----

const shown = new Set();
const watch = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
  shown[isIntersecting ? "add" : "delete"](target);
  refresh();
}), { threshold: 0.35 });
const wait = (time) => new Promise((done) => setTimeout(done, time));
// guard.js sets both classes. Without it there is no pause button, so nothing moves.
const moves = (part) => root.contains("playable") && !root.contains("halt") && !document.hidden && shown.has(part);

async function turn(part) {
  while (!moves(part)) {
    await wait(300);
  }
}

function refresh() {
  document.querySelectorAll(".calls, .boards, .lineup, .ask-us, footer").forEach((part) => part.classList.toggle("moving", moves(part)));
}

new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["class"] });
document.addEventListener("visibilitychange", refresh);

async function strike(pico, hit = () => {}) {
  pico.classList.add("wind");
  await wait(320);
  pico.classList.replace("wind", "hit");
  hit();
  await wait(420);
  pico.classList.remove("hit");
}

function start(id, play) {
  const part = document.getElementById(id);
  watch.observe(part);
  play(part);
}

// Two questions, and the two answers of Pico.
start("calls", async (part) => {
  const pico = part.querySelector(".pico");
  const lines = [...part.querySelectorAll("dd")];
  const show = (i) => lines[i].classList.add("on");
  await turn(part);
  part.classList.add("live");

  for (;;) {
    await wait(500);
    pico.classList.add("left");
    show(0);
    await wait(900);
    await strike(pico, () => show(1));
    show(2);
    await wait(900);
    pico.classList.remove("left");
    show(3);
    await wait(1000);
    show(4);
    await wait(300);
    show(5);
    await wait(5000);
    await turn(part);
    lines.forEach((line) => line.classList.remove("on"));
  }
});

// The squares fill up one by one while the number counts.
start("boards", async (part) => {
  const pico = part.querySelector(".pico");
  const across = 32;
  const cells = (amount) => {
    const rows = Math.floor(amount / across);
    return `M0 0h640v${rows * 20}H0zM0 ${rows * 20}h${amount % across * 20}v20H0z`;
  };
  await turn(part);
  part.classList.add("filling");
  await Promise.all([...part.querySelectorAll("figure")].map(async (figure) => {
    const number = figure.querySelector("[data-count]");
    const total = Number(number.dataset.count);

    for (let i = 0; i <= total; i++) {
      number.textContent = i;
      figure.querySelector(".used").setAttribute("d", cells(i));
      await wait(28);
    }
  }));
  part.classList.remove("filling");

  for (;;) {
    await strike(pico);
    await wait(6000);
    await turn(part);
  }
});

// Pico walks along the line and flattens the bad ones, one after the other.
start("lineup", async (part) => {
  const pico = document.createElement("span");
  pico.className = "pico";
  pico.innerHTML = '<img src="/cast-pico.webp" width="3600" height="340" alt="">';
  part.append(pico);
  const bad = [...part.querySelectorAll(".bad")];
  bad.forEach((one) => {
    const ghost = document.createElement("span");
    ghost.className = "ghost";
    ghost.innerHTML = '<img src="/cast-ghost.webp" width="100" height="120" alt="">';
    one.append(ghost);
  });
  const flatten = async (one) => {
    one.classList.add("squashed");
    await wait(2300);
    one.classList.remove("squashed");
  };
  bad.forEach((one) => one.addEventListener("click", () => {
    if (!root.contains("halt")) {
      flatten(one);
    }
  }));
  let from = -140;
  let next = 0;
  const go = async (to) => {
    const time = Math.abs(to - from) / 170;
    pico.classList.toggle("flip", to < from);
    pico.style.transitionDuration = `${time}s`;
    pico.style.transform = `translateX(${to < from ? -to : to}px)`;
    pico.classList.add("walk");
    from = to;
    await wait(time * 1000);
    pico.classList.remove("walk");
  };
  pico.style.transform = `translateX(${from}px)`;

  for (;;) {
    await turn(part);
    const one = bad[next];
    next = (next + 1) % bad.length;
    const middle = one.offsetLeft + one.offsetWidth / 2;

    if (next === 1 && from > 0) {
      await go(-140);
    }

    await go(middle - 82);
    await strike(pico, () => flatten(one));
    await wait(1100);
  }
});

start("proof", async (part) => {
  await turn(part);
  part.classList.add("seen");
});

// The tour goes on by itself until somebody chooses a view.
start("tour", async (part) => {
  const menu = part.querySelector(".menu");
  const tabs = [...menu.children];
  const [line, first, last] = part.querySelector(".wire").children;
  let chosen = false;

  // A line from the chosen button to the marked part of the picture.
  const connect = () => {
    const box = part.getBoundingClientRect();
    const tab = menu.querySelector('[aria-selected="true"]');
    const from = tab.getBoundingClientRect();
    const view = document.getElementById(tab.getAttribute("aria-controls")).getBoundingClientRect();
    const mark = getComputedStyle(document.querySelector(`#${tab.getAttribute("aria-controls")} .spot`));
    const a = { x: from.right - box.left, y: from.top + from.height / 2 - box.top };
    const b = { x: view.left - box.left + parseFloat(mark.left) + 3, y: view.top - box.top + parseFloat(mark.top) + parseFloat(mark.height) / 2 + 3 };
    const middle = (a.x + view.left - box.left) / 2;
    line.setAttribute("d", `M${a.x} ${a.y}H${middle}V${b.y}H${b.x}`);
    [[first, a], [last, b]].forEach(([dot, { x, y }]) => {
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
    });
  };
  new ResizeObserver(connect).observe(part);
  tabs.forEach((tab) => tab.addEventListener("click", connect));
  menu.addEventListener("keydown", () => setTimeout(connect));
  part.querySelectorAll("img").forEach((picture) => picture.addEventListener("load", connect));
  const choose = () => {
    chosen = true;
    menu.classList.remove("turning");
  };
  ["pointerdown", "keydown"].forEach((name) => menu.addEventListener(name, choose));

  for (;;) {
    await turn(part);

    if (chosen) {
      return;
    }

    menu.classList.add("turning");
    await wait(5000);

    if (!chosen && moves(part)) {
      openTab(tabs[(tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true") + 1) % tabs.length]);
      connect();
    } else {
      menu.classList.remove("turning");
    }
  }
});

document.querySelectorAll(".ask-us, footer").forEach((part) => watch.observe(part));
