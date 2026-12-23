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

// What Pico answered. While the scene plays, these are the names from the scene. After that they are
// from this list: every name of a device may be a good one or a bad one.
const DEVICES = { tv: "The TV asks", pc: "The computer asks", phone: "The phone asks" };
const WHY = { ad: "An ad server. Nothing loads.", spy: "A tracker. It learns nothing.", germ: "A harmful site. It cannot open.", mask: "A hidden tracker. It learns nothing." };
// The addresses of December 2026.
const ADDRESS = { "wikipedia.org": "103.102.166.224", "github.com": "20.6.7.17", "bbc.co.uk": "151.101.192.81", "weather.gov": "23.203.165.43", "netflix.com": "207.45.73.1", "disneyplus.com": "34.110.155.89",
  "spotify.com": "35.186.224.24", "signal.org": "104.18.11.47", "openstreetmap.org": "151.101.193.55" };
const LIST = [["tv", "ad", "samsungads.com"], ["phone", "page", "spotify.com"], ["pc", "spy", "hotjar.com"], ["tv", "page", "netflix.com"], ["phone", "ad", "applovin.com"], ["pc", "page", "wikipedia.org"],
  ["phone", "germ", "free-coins.example"], ["tv", "page", "disneyplus.com"], ["pc", "ad", "doubleclick.net"], ["phone", "page", "signal.org"], ["tv", "spy", "samsungacr.com"], ["pc", "page", "github.com"], ["pc", "mask", "stats.news.example"], ["phone", "page", "openstreetmap.org"]]
  .map(([device, kind, name]) => ({ device, kind, name }));
let heard = [];
addEventListener("pico", ({ detail }) => {
  heard = [...heard, detail].slice(-6);
});

const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;

start("calls", async (part) => {
  const pico = part.querySelector(".pico");
  const [asks, reply] = [part.querySelector(".asks"), part.querySelector(".reply")];
  const log = document.getElementById("log");
  let next = 0;
  let before = null;
  await turn(part);
  part.classList.add("live");

  for (;;) {
    const { device, kind, name } = heard.shift() ?? LIST[next++ % LIST.length];
    const good = name in ADDRESS;
    [asks, reply].forEach((side) => side.classList.remove("on"));
    await wait(280);

    if (before) {
      const line = document.createElement("li");
      line.className = before.good ? "yes" : "no";
      line.innerHTML = `${icon(before.device)}${before.name}<svg class="mark" aria-label="${before.good ? "let in" : "blocked"}"><use href="#i-${before.good ? "check" : "ban"}"/></svg>`;
      log.prepend(line);
      log.lastElementChild.remove();
    }

    asks.innerHTML = `<p class="who">${icon(device)}<span>${DEVICES[device]}</span></p><p class="ask">Where is <b>${name}</b>?</p>`;
    reply.className = `reply ${good ? "yes" : "no"}`;
    reply.innerHTML = `<p class="verdict">${icon(good ? "check" : "ban")}<span>${good ? "Let in" : "Blocked"}</span></p><p class="answer">${good ? ADDRESS[name] : "0.0.0.0"}</p><p class="then">${good ? "The real address. It opens as usual." : WHY[kind]}</p>`;
    asks.classList.add("on");
    await wait(800);

    if (good) {
      reply.classList.add("on");
    } else {
      await strike(pico, () => reply.classList.add("on"));
    }

    before = { device, name, good };
    await wait(2600);
    await turn(part);
  }
});

// The squares fill up one by one while the number counts.
start("boards", async (part) => {
  const across = 32;
  const cells = (amount) => {
    const rows = Math.floor(amount / across);
    return `M0 0h640v${rows * 20}H0zM0 ${rows * 20}h${amount % across * 20}v20H0z`;
  };
  await turn(part);
  await Promise.all([...part.querySelectorAll("figure")].map(async (figure) => {
    const number = figure.querySelector("[data-count]");
    const total = Number(number.dataset.count);

    for (let i = 0; i <= total; i++) {
      number.textContent = i;
      figure.querySelector(".used").setAttribute("d", cells(i));
      await wait(28);
    }
  }));
});

// The visitor has the hammer. A bad one becomes flat, an app is your choice, and an ad of YouTube only bounces.
start("lineup", (part) => {
  const hammer = document.createElement("span");
  hammer.className = "hammer";
  hammer.innerHTML = '<img src="/hammer.webp" width="240" height="240" alt="">';
  part.append(hammer);
  part.classList.add("armed");

  const hold = (x, y) => {
    const box = part.getBoundingClientRect();
    hammer.style.transform = `translate(${x - box.left}px, ${y - box.top}px)`;
  };

  async function hit(one) {
    if (one.classList.contains("busy")) {
      return;
    }

    one.classList.add("busy");
    const tag = one.querySelector(".tag");
    const before = tag.textContent;
    const free = one.classList.contains("free");
    one.classList.add(free ? "boing" : "squashed");
    tag.textContent = free ? "Bounced off" : one.classList.contains("choice") ? "Blocked by you" : "0.0.0.0";
    await wait(free ? 1200 : 2300);
    one.classList.remove("squashed", "boing", "busy");
    tag.textContent = before;
  }

  part.querySelectorAll("li").forEach((one) => {
    const button = one.querySelector("button");
    const ghost = document.createElement("span");
    ghost.className = "ghost";
    ghost.innerHTML = '<img src="/cast-ghost.webp" width="100" height="120" alt="">';
    one.append(ghost);
    button.addEventListener("pointermove", ({ pointerType, clientX, clientY }) => {
      if (pointerType === "mouse") {
        hold(clientX, clientY);
        hammer.classList.add("on");
      }
    });
    button.addEventListener("pointerleave", () => hammer.classList.remove("on"));
    button.addEventListener("click", async ({ detail, clientX, clientY }) => {
      const box = button.getBoundingClientRect();
      const mouse = hammer.classList.contains("on");

      // A finger and the keyboard have no pointer, so the hammer comes for a moment.
      if (!mouse) {
        hold(detail ? clientX : box.left + box.width / 2, detail ? clientY : box.top + box.height / 2);
        hammer.classList.add("on");
      }

      hammer.classList.add("down");
      await wait(70);
      hit(one);
      await wait(150);
      hammer.classList.remove("down");

      if (!mouse) {
        await wait(250);
        hammer.classList.remove("on");
      }
    });
  });
});

start("proof", async (part) => {
  await turn(part);
  part.classList.add("seen");
});

// The tour goes on by itself until somebody chooses a view.
start("tour", async (part) => {
  const menu = part.querySelector(".menu");
  const tabs = [...menu.children];
  const light = part.querySelector(".beam polygon");
  let chosen = false;
  let frame = 0;

  // The light goes from the marked part of the map up to the large picture.
  const shine = () => {
    const box = part.getBoundingClientRect();
    const panel = part.querySelector("[role=tabpanel]:not([hidden])");
    const [left, right] = [...panel.querySelectorAll(".spot i")].map((dot) => dot.getBoundingClientRect());
    const piece = panel.querySelector(".piece").getBoundingClientRect();
    const points = [[left.x, left.y], [piece.left + 14, piece.bottom], [piece.right - 14, piece.bottom], [right.x, right.y]];
    light.setAttribute("points", points.map(([x, y]) => `${x - box.left},${y - box.top}`).join(" "));

    // Follow the map and the picture until both are in their place.
    if (panel.getAnimations({ subtree: true }).some((move) => move.playState !== "finished")) {
      frame = requestAnimationFrame(shine);
    }
  };
  const follow = () => {
    cancelAnimationFrame(frame);
    shine();
  };
  new ResizeObserver(follow).observe(part);
  tabs.forEach((tab) => tab.addEventListener("click", follow));
  menu.addEventListener("keydown", () => setTimeout(follow));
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
      follow();
    } else {
      menu.classList.remove("turning");
    }
  }
});

document.querySelectorAll(".ask-us, footer").forEach((part) => watch.observe(part));
