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
  tab.parentElement.dispatchEvent(new Event("opened"));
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
  document.querySelectorAll(".lineup, .ask-us, footer").forEach((part) => part.classList.toggle("moving", moves(part)));
}

new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["class"] });
document.addEventListener("visibilitychange", refresh);

function start(id, play) {
  const part = document.getElementById(id);
  watch.observe(part);
  play(part);
}

// Every question goes through the same three steps. While the scene plays, these are the names from the
// scene. After that they are from this list: every device asks for good names and for bad ones.
const FOUND = { ad: "Ad server", spy: "Tracker", germ: "Harmful site", mask: "Hidden tracker" };
// The addresses of December 2026.
const ADDRESS = { "wikipedia.org": "103.102.166.224", "github.com": "20.6.7.17", "bbc.co.uk": "151.101.192.81", "weather.gov": "23.203.165.43", "netflix.com": "207.45.73.1", "disneyplus.com": "34.110.155.89",
  "spotify.com": "35.186.224.24", "signal.org": "104.18.11.47", "openstreetmap.org": "151.101.193.55" };
const LIST = [["tv", "page", "netflix.com"], ["phone", "page", "spotify.com"], ["pc", "spy", "hotjar.com"], ["tv", "spy", "samsungacr.com"], ["phone", "ad", "applovin.com"], ["pc", "page", "github.com"],
  ["tv", "page", "disneyplus.com"], ["phone", "germ", "free-coins.example"], ["pc", "ad", "doubleclick.net"], ["tv", "ad", "samsungads.com"], ["phone", "page", "signal.org"], ["pc", "page", "wikipedia.org"], ["pc", "mask", "stats.news.example"], ["phone", "page", "openstreetmap.org"]]
  .map(([device, kind, name]) => ({ device, kind, name }));
let heard = [];
addEventListener("pico", ({ detail }) => {
  heard = [...heard, detail].slice(-6);
});

const sign = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;

start("calls", async (part) => {
  let next = 0;
  await turn(part);
  await wait(1500);
  part.classList.add("live");

  for (;;) {
    await turn(part);
    const { device, kind, name } = heard.shift() ?? LIST[next++ % LIST.length];
    const good = name in ADDRESS;
    const lane = part.querySelector(`[data-device="${device}"]`);
    lane.classList.add("s0");
    await wait(260);
    lane.querySelector(".who span").textContent = name;
    lane.querySelector(".found").textContent = good ? "Not on a list" : FOUND[kind];
    lane.querySelector(".reply").innerHTML = `${sign(good ? "check" : "ban")}<b>${good ? "Opens" : "Blocked"}</b><span>${good ? ADDRESS[name] : "0.0.0.0"}</span>`;

    // First only the name shows, then what the lists say, and then the answer.
    for (const step of ["s1", "s2", ""]) {
      lane.className = `lane ${good ? "yes" : "no"} ${step}`;
      await wait(step ? 620 : 1300);
    }
  }
});

function count(number, total, time) {
  const from = performance.now();
  return new Promise((done) => requestAnimationFrame(function step(now) {
    const part = Math.min(1, Math.max(0, now - from) / time);
    number.textContent = Math.round(total * part).toLocaleString("en");
    part < 1 ? requestAnimationFrame(step) : done();
  }));
}

// The squares fall into both boards at the same speed. picoguard is ready long before AdGuard Home.
start("boards", async (part) => {
  const EACH = 45;
  const boards = [...part.querySelectorAll("figure")].map((figure) => {
    const number = figure.querySelector("[data-count]");
    const cells = document.createElementNS("http://www.w3.org/2000/svg", "g");
    return { figure, number, cells, text: number.textContent, total: Number(number.dataset.count), most: Number(number.dataset.most ?? number.dataset.count) };
  });
  await turn(part);

  for (const { figure, cells } of boards) {
    figure.querySelectorAll("path").forEach((path) => path.remove());
    figure.querySelector("svg").append(cells);
  }

  for (;;) {
    await Promise.all(boards.map(async ({ figure, number, cells, text, total, most }) => {
      figure.classList.add("count");
      cells.innerHTML = Array.from({ length: most }, (_, i) => `<rect class="cell${i < total ? "" : " maybe"}" x="${i % 32 * 20}" y="${Math.floor(i / 32) * 20}" width="20" height="20" fill="url(#cell-${figure.className.split(" ")[0]})"/>`).join("");
      [...cells.children].forEach((cell, i) => {
        cell.style.animationDelay = `${i * EACH}ms`;
      });
      await count(number, total, total * EACH);
      await wait((most - total) * EACH + 300);
      number.textContent = text;
      figure.classList.remove("count");
    }));
    await wait(6000);
    await turn(part);
    boards.forEach(({ cells, figure }) => {
      figure.classList.add("clear");
      [...cells.children].forEach((cell, i) => {
        cell.style.animationDelay = `${(3 - Math.floor(i / 32)) * 70}ms`;
      });
    });
    await wait(800);
    boards.forEach(({ figure }) => figure.classList.remove("clear"));
  }
});

// The visitor has the hammer. A bad one becomes flat, an app is your choice, and nobody can hit an ad of YouTube.
start("lineup", (part) => {
  const hammer = document.createElement("span");
  hammer.className = "hammer";
  hammer.innerHTML = '<img src="/hammer.webp" width="400" height="400" alt="">';
  part.append(hammer);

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
    tag.textContent = free ? "Sorry, no!" : one.classList.contains("choice") ? "Blocked by you" : "0.0.0.0";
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
    // The place where the creature stands. The creature itself changes its shape, so it cannot tell where the mouse is.
    one.addEventListener("pointermove", ({ pointerType, clientX, clientY }) => {
      const near = pointerType === "mouse" && clientY < one.getBoundingClientRect().top + button.offsetHeight;
      hold(clientX, clientY);
      hammer.classList.toggle("on", near);
      one.classList.toggle("aimed", near);
    });
    one.addEventListener("pointerleave", () => {
      hammer.classList.remove("on");
      one.classList.remove("aimed");
    });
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
  part.querySelectorAll("[data-count]").forEach((number) => count(number, Number(number.dataset.count), 1300));
});

// The tour goes on by itself until somebody chooses a view.
start("tour", async (part) => {
  const views = part.querySelector(".views");
  const menu = part.querySelector(".menu");
  const tabs = [...menu.children];
  const panels = [...views.children];
  const light = part.querySelector(".beam polygon");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // The whole page stands behind the picture. `spot` moves to the part that is shown, and `aim` is there at once.
  const map = document.createElement("div");
  map.className = "map";
  map.setAttribute("aria-hidden", "true");
  const pages = panels.map((panel) => {
    const page = panel.querySelector("img").cloneNode();
    page.alt = "";
    return page;
  });
  const [spot, aim] = ["spot", "spot aim"].map((name) => {
    const made = document.createElement("i");
    made.className = name;
    made.innerHTML = "<i></i><i></i>";
    return made;
  });
  map.append(...pages, spot, aim);
  views.prepend(map);
  const open = () => panels.find((panel) => !panel.hidden);
  let now = null;
  let chosen = false;
  let frame = 0;

  // The light goes from the marked part up to the large picture.
  const shine = () => {
    const box = part.getBoundingClientRect();
    const [left, right] = [...spot.children].map((dot) => dot.getBoundingClientRect());
    const piece = now.querySelector(".piece").getBoundingClientRect();
    const points = [[left.x, left.y], [piece.left + 14, piece.bottom - 4], [piece.right - 14, piece.bottom - 4], [right.x, right.y]];
    light.setAttribute("points", points.map(([x, y]) => `${x - box.left},${y - box.top}`).join(" "));
    // There is no light while the picture is still inside the page.
    light.style.opacity = Math.min(1, Math.max(0, (right.y - piece.bottom) / 40));

    if (views.getAnimations({ subtree: true }).some((move) => move.playState !== "finished")) {
      frame = requestAnimationFrame(shine);
    }
  };
  const follow = () => {
    cancelAnimationFrame(frame);
    shine();
  };
  // The large picture, as small as the marked part and in the same place.
  const back = (piece) => {
    const [from, to] = [aim.getBoundingClientRect(), piece.getBoundingClientRect()];
    return `translateX(-50%) translate(${from.x + from.width / 2 - to.x - to.width / 2}px, ${from.y + from.height / 2 - to.y - to.height / 2}px) rotate(-6deg) scale(${from.width / to.width}, ${from.height / to.height * .8})`;
  };
  const show = () => {
    const last = now;
    now = open();

    if (last === now) {
      return;
    }

    const piece = now.querySelector(".piece");

    if (last && !calm.matches) {
      // The old picture goes back into the page.
      const old = last.cloneNode(true);
      old.hidden = false;
      old.setAttribute("aria-hidden", "true");
      views.append(old);
      const gone = old.querySelector(".piece");
      gone.animate([{}, { transform: back(gone), opacity: 0 }], { duration: 380, easing: "cubic-bezier(.5, 0, .8, .5)", fill: "forwards" }).finished.then(() => old.remove());
    }

    const place = getComputedStyle(now);
    [spot, aim].forEach((one) => ["--x", "--y", "--w", "--h"].forEach((name) => one.style.setProperty(name, place.getPropertyValue(name))));
    pages.forEach((page, i) => page.classList.toggle("on", panels[i] === now));

    if (last && !calm.matches) {
      piece.animate([{ transform: back(piece), opacity: 0 }, { transform: back(piece), opacity: 1, offset: .3 }, {}], { duration: 900, easing: "cubic-bezier(.3, .1, .2, 1)" });
    }

    follow();
  };
  show();
  menu.addEventListener("opened", show);
  new ResizeObserver(() => {
    now = null;
    show();
  }).observe(part);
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
    } else {
      menu.classList.remove("turning");
    }
  }
});

document.querySelectorAll(".ask-us, footer").forEach((part) => watch.observe(part));
