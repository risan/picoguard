"use strict";

const root = document.documentElement.classList;
// The page works as well without sounds.
const noise = (...what) => window.sound?.(...what);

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
// guard.js sets both classes. Without it there is no pause button, so nothing moves by itself.
const plays = () => root.contains("playable") && !root.contains("halt");
// Parts that the visitor started with a click. They move also when nothing else does, until the next pause.
const asked = new Set();
const moves = (part) => (plays() || asked.has(part)) && !document.hidden && shown.has(part);
// After a pause nothing goes on by itself, so what has started must end.
const rests = (part) => !plays() && !asked.has(part);
const waiting = new Map();
const changes = [];
// When the browser showed or hid this tab for the last time.
let resumed = 0;

const until = (ready) => new Promise((done) => {
  ready() ? done() : waiting.set(done, ready);
});
// Waits until this part may move.
const turn = (part) => until(() => moves(part));

function refresh() {
  document.querySelectorAll(".hero, .lineup, .tour, .ask-us, footer").forEach((part) => part.classList.toggle("moving", moves(part)));
  changes.forEach((change) => change());

  for (const [done, ready] of waiting) {
    if (ready()) {
      waiting.delete(done);
      done();
    }
  }
}

// Calls `step` for every picture, with the time that has passed, until it returns true. The time stands still while
// this part is not in view. A pause goes straight to the end, because the page must not keep half-counted numbers.
async function run(part, step) {
  const picture = () => new Promise(requestAnimationFrame);
  let time = 0;
  let last = await picture();

  for (;;) {
    if (!moves(part)) {
      await until(() => moves(part) || rests(part));

      if (rests(part)) {
        step(Infinity);
        return;
      }

      last = await picture();
    }

    const now = await picture();
    // The browser gives no pictures while it shows another tab or the computer sleeps. That time does not count.
    time += Math.max(0, Math.min(100, now - Math.max(last, resumed)));
    last = now;

    if (moves(part) && step(time)) {
      return;
    }
  }
}

let halted = root.contains("halt");
new MutationObserver(() => {
  if (!halted && root.contains("halt")) {
    asked.clear();
  }

  halted = root.contains("halt");
  refresh();
}).observe(document.documentElement, { attributeFilter: ["class"] });
// The class is already there when somebody pauses a wave that they started during a pause.
document.addEventListener("rest", () => {
  asked.clear();
  refresh();
});
document.addEventListener("visibilitychange", () => {
  resumed = performance.now();
  refresh();
});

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
      await turn(part);
      lane.className = `lane ${good ? "yes" : "no"} ${step}`;
      await wait(step ? 620 : 1300);
    }
  }
});

function count(part, number, total, long, write = (value) => Math.round(value).toLocaleString("en")) {
  return run(part, (time) => {
    number.textContent = write(total * Math.min(1, time / long));
    return time >= long;
  });
}

// Blocks fall into both pans of a scale at the same speed. picoguard is ready long before AdGuard Home, whose
// pan then goes down to the ground. At the end a feather lands on the side of picoguard. This plays only once,
// and again after a click.
start("weigh", async (part) => {
  const [EACH, FALL, MOST, ARM] = [40, 420, 12, 341];
  const FEATHER = 5200;
  const arm = part.querySelector(".arm");
  const pans = [...part.querySelectorAll(".pan")];
  const feather = part.querySelector(".feather");
  const sides = ["ours", "other"].map((name) => {
    const number = part.querySelector(`p.${name} .d`);
    const blocks = [...part.querySelectorAll(`.pan .${name} use`)];
    return { number, text: number.textContent, blocks, high: blocks.map((block) => Number(block.getAttribute("y")) + 40), sure: blocks.filter((one) => !one.matches(".maybe")).length };
  });
  let angle = MOST;
  // The beam turns, and the pans hang straight down from its ends. They swing a little when it moves fast.
  const lean = (to, swing = 0) => {
    angle = to;
    const turn = to * Math.PI / 180;
    arm.setAttribute("transform", `rotate(${to.toFixed(3)} 560 90)`);
    pans.forEach((pan, i) => {
      const way = i ? ARM : -ARM;
      pan.setAttribute("transform", `translate(${(560 + way * Math.cos(turn)).toFixed(2)} ${(90 + way * Math.sin(turn)).toFixed(2)}) rotate(${swing.toFixed(3)})`);
    });
  };

  const fill = () => {
    const full = sides[1].blocks.length * EACH + FALL + 700;
    let last = 0;
    let [speed, swing, push] = [0, 0, 0];
    let [hop, up] = [0, 0];
    let landed = false;

    return run(part, (time) => {
      const pass = Math.min(.033, (time - last) / 1000);
      last = time;
      const [light, heavy] = sides.map(({ number, blocks, high, sure }) => {
        let down = 0;
        blocks.forEach((block, i) => {
          const part = Math.min(1, Math.max(0, (time - i * EACH) / FALL));
          down += part === 1;

          // A block falls faster and faster. One that lies still or waits needs no work.
          if (part && block.dataset.at !== "1") {
            block.dataset.at = part;
            block.setAttribute("transform", `translate(0 ${(-high[i] * (1 - part * part)).toFixed(1)})`);
            block.style.opacity = "";
          }
        });
        number.textContent = Math.min(down, sure);
        return down;
      });

      // The feather glides from side to side. The pan feels it, but only a little.
      const flight = Math.min(1, Math.max(0, (time - full) / FEATHER));

      if (flight && !landed) {
        const wide = (1 - flight) ** .700;
        const at = Math.sin(flight * 15) * wide;
        feather.style.opacity = "";
        feather.setAttribute("transform", `translate(${(at * 105).toFixed(1)} ${(-330 * (1 - flight) - Math.abs(at) * 26).toFixed(1)}) rotate(${(-Math.cos(flight * 15) * 24 * wide).toFixed(1)} 0 300)`);

        if (flight === 1) {
          landed = true;
          feather.removeAttribute("transform");
          speed -= 26;
        }
      }

      // The heavier side goes down. It hits the ground, and the few blocks on the other side jump.
      speed += (Math.min(1, (heavy - light) / 14) * MOST - angle) * 60 * pass - speed * 2.200 * pass;
      let next = angle + speed * pass;

      if (next > MOST) {
        up = speed > 9 && !landed ? Math.min(170, speed * 6) : up;
        speed *= -.250;
        next = MOST;
      }

      push += (-speed * .090 - swing) * 40 * pass - push * 2.600 * pass;
      swing += push * pass;
      lean(next, swing);

      if (hop || up > 0) {
        up -= 900 * pass;
        hop = Math.max(0, hop + up * pass);
        sides[0].blocks.forEach((block) => block.setAttribute("transform", `translate(0 ${(-hop * (1 + (398 - block.getAttribute("y")) * .006)).toFixed(1)})`));
      }

      if (time < full + FEATHER + 2600) {
        return false;
      }

      sides[0].blocks.forEach((block) => block.removeAttribute("transform"));
      lean(MOST);
      return true;
    });
  };
  const clear = () => {
    part.classList.add("empty");
    sides.forEach(({ blocks }) => blocks.forEach((block) => {
      block.style.opacity = 0;
      block.dataset.at = 0;
    }));
    feather.style.opacity = 0;
  };
  const complete = () => {
    part.classList.remove("empty");
    sides.forEach(({ blocks }) => blocks.forEach((block) => {
      block.style.opacity = "";
    }));
    feather.style.opacity = "";
    lean(MOST);
  };
  // Without its load the beam comes back to the middle.
  const empty = () => {
    const start = angle;
    part.classList.add("empty");
    return run(part, (now) => {
      const time = now / 700;
      lean(time < 1 ? start * (1 - time) ** 2 * Math.cos(time * 7) : 0);
      return time >= 1;
    });
  };

  async function play() {
    if (part.classList.contains("busy")) {
      return;
    }

    part.classList.add("busy");
    await empty();
    clear();
    part.classList.remove("empty");
    await fill();
    sides.forEach(({ number, text }) => {
      number.textContent = text;
    });
    part.classList.remove("busy");
  }

  let used = false;
  part.querySelectorAll(".again, .scale").forEach((one) => one.addEventListener("click", () => {
    used = true;
    asked.add(part);
    refresh();
    play();
  }));

  // The scale waits without its load, but only when the animation will really play.
  let ready = false;
  changes.push(() => {
    if (!used && ready !== plays()) {
      ready = plays();
      ready ? clear() : complete();
      lean(ready ? 0 : MOST);
    }
  });
  await turn(part);
  used = true;
  play();
});

// The numbers count up once. The second one really takes the time that it shows.
start("facts", async (part) => {
  const numbers = [...part.querySelectorAll("b")];
  await turn(part);
  numbers.forEach(async (number, i) => {
    const text = number.textContent;
    const [, before, after] = text.match(/^(\D*)[\d.,]*(.*)$/);
    await wait(i * 160);
    number.classList.add("pop");

    if (number.dataset.to) {
      const total = Number(number.dataset.to);
      await count(part, number, total, 1000, (value) => `${before}${total > 100 ? Math.round(value).toLocaleString("en") : value.toFixed(1)}${after}`);
      number.textContent = text;
    }
  });
});

// The visitor has the hammer. A bad one becomes flat, and an app is your choice. The ad of YouTube stands under glass.
start("lineup", (part) => {
  const hammer = document.createElement("span");
  hammer.className = "hammer";
  hammer.innerHTML = '<img src="/hammer.webp" width="400" height="400" alt="">';
  part.append(hammer);

  const hold = (x, y) => {
    const box = part.getBoundingClientRect();
    hammer.style.transform = `translate(${x - box.left}px, ${y - box.top}px)`;
    // At the right edge the hammer turns around, so that it stays in the window.
    hammer.classList.toggle("flip", x > box.right - 140);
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
    noise(free ? "tink" : "squash");
    tag.textContent = free ? "Sorry, no!" : one.classList.contains("choice") ? "Blocked by you" : "0.0.0.0";

    if (!free) {
      // The ghost comes out of the flat one.
      await wait(350);
      noise("ghost");
    }

    await wait(free ? 1700 : 1950);
    one.classList.remove("squashed", "boing", "busy");
    tag.textContent = before;
  }

  part.querySelectorAll("li").forEach((one) => {
    // Without this script the creature is only a picture.
    const still = one.querySelector(".cast");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cast";
    button.setAttribute("aria-label", still.dataset.hit);
    button.append(...still.children);
    still.replaceWith(button);
    const free = one.classList.contains("free");
    const ghost = document.createElement("span");
    ghost.className = "ghost";
    ghost.innerHTML = '<img src="/cast-ghost.webp" width="120" height="130" alt="">';
    one.append(ghost);

    if (free) {
      const tink = document.createElement("span");
      tink.className = "tink";
      tink.textContent = "TINK!";
      one.append(tink);
    }

    // The place where the creature stands. The creature itself changes its shape, so it cannot tell where the mouse is.
    one.addEventListener("pointermove", ({ pointerType, clientX, clientY }) => {
      // The mouse pointer goes away only when there is a hammer to take its place.
      const near = pointerType === "mouse" && hammer.firstChild.complete && hammer.firstChild.naturalWidth > 0 && clientY < one.getBoundingClientRect().top + button.offsetHeight;
      hold(clientX, clientY);
      hammer.classList.toggle("aim", near);
      one.classList.toggle("aimed", near);
    });
    one.addEventListener("pointerleave", () => {
      hammer.classList.remove("aim");
      one.classList.remove("aimed");
    });
    button.addEventListener("click", async ({ detail, clientX, clientY }) => {
      const box = button.getBoundingClientRect();
      const mouse = hammer.classList.contains("aim");

      // A finger and the keyboard have no pointer, so the hammer comes for a moment.
      if (!mouse) {
        hold(detail ? clientX : box.left + box.width / 2, detail ? clientY : box.top + box.height / 2);
        hammer.classList.add("on");
      }

      hammer.classList.add("down");
      await wait(70);
      noise("hammer");
      hit(one);
      hammer.classList.toggle("back", free);
      await wait(free ? 550 : 150);
      hammer.classList.remove("down", "back");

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
  part.querySelectorAll("[data-count]").forEach((number) => count(part, number, Number(number.dataset.count), 1300));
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

  // Where the mouse is in this section, from -1 to 1. The screen turns after it.
  const mouse = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };

  // The light goes from the marked part up to the large picture.
  const shine = () => {
    const far = Math.abs(mouse.x - lean.x) + Math.abs(mouse.y - lean.y);

    for (const way of ["x", "y"]) {
      lean[way] = far < .002 ? mouse[way] : lean[way] + (mouse[way] - lean[way]) * .090;
      views.style.setProperty(`--lean-${way}`, lean[way].toFixed(4));
    }

    const box = part.getBoundingClientRect();
    const [left, right] = [...spot.children].map((dot) => dot.getBoundingClientRect());
    const piece = now.querySelector(".piece").getBoundingClientRect();
    const points = [[left.x, left.y], [piece.left + 14, piece.bottom - 4], [piece.right - 14, piece.bottom - 4], [right.x, right.y]];
    light.setAttribute("points", points.map(([x, y]) => `${x - box.left},${y - box.top}`).join(" "));
    // There is no light while the picture is still inside the page.
    light.style.opacity = Math.min(1, Math.max(0, (right.y - piece.bottom) / 40));

    if (far >= .002 || views.getAnimations({ subtree: true }).some((move) => move.playState !== "finished")) {
      frame = requestAnimationFrame(shine);
    }
  };
  const follow = () => {
    cancelAnimationFrame(frame);
    shine();
  };
  const section = part.closest("section");
  section.addEventListener("pointermove", ({ pointerType, clientX, clientY }) => {
    if (pointerType !== "mouse" || calm.matches) {
      return;
    }

    const box = views.getBoundingClientRect();
    mouse.x = Math.min(1, Math.max(-1, (clientX - box.left - box.width / 2) / box.width * 2));
    mouse.y = Math.min(1, Math.max(-1, (clientY - box.top - box.height / 2) / box.height * 2));
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(shine);
  });
  section.addEventListener("pointerleave", () => {
    mouse.x = mouse.y = 0;
    follow();
  });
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
      const was = getComputedStyle(last);
      const old = document.createElement("div");
      old.className = "leaving";
      old.setAttribute("aria-hidden", "true");
      ["--x", "--y", "--w", "--h", "--top"].forEach((name) => old.style.setProperty(name, was.getPropertyValue(name)));
      old.append(last.querySelector(".piece").cloneNode(true));
      old.querySelector("img").alt = "";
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
  ["pointerdown", "keydown", "focusin", "click"].forEach((name) => menu.addEventListener(name, choose));
  // The loading bar is the clock. It stands still while this part may not move.
  menu.addEventListener("animationend", ({ animationName }) => {
    if (animationName === "turn" && !chosen) {
      openTab(tabs[(tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true") + 1) % tabs.length]);
    }
  });
  await turn(part);

  if (!chosen) {
    menu.classList.add("turning");
  }
});

document.querySelectorAll(".hero, .ask-us, footer").forEach((part) => watch.observe(part));
