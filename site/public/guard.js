"use strict";

// Pico at work, drawn on a canvas in game pixels. The names come out of the devices and walk to
// the internet. Pico squashes the bad ones with a squeaky hammer, collects them while they are
// dizzy, and drops them in the bin, which leads to 0.0.0.0.
(() => {
  const $ = (id) => document.getElementById(id);
  const scene = $("scene");
  const canvas = $("game");
  const names = $("names");
  const shaft = document.querySelector(".shaft");
  const pen = canvas.getContext("2d");
  const sheets = {};

  const GOOD = {
    laptop: ["wikipedia.org", "github.com", "bbc.co.uk", "weather.gov"],
    tv: ["netflix.com", "disneyplus.com", "bbc.co.uk"],
    phone: ["spotify.com", "signal.org", "openstreetmap.org"],
  };
  // Every name is on the default lists, except the made-up ones that end in .example.
  const BAD = {
    laptop: [["ad", "doubleclick.net"], ["ad", "criteo.com"], ["ad", "taboola.com"], ["ad", "outbrain.com"], ["ad", "adnxs.com"], ["spy", "hotjar.com"],
      ["spy", "scorecardresearch.com"], ["spy", "chartbeat.net"], ["spy", "crazyegg.com"], ["mask", "stats.news.example"], ["germ", "free-prize.example"]],
    tv: [["ad", "samsungads.com"], ["spy", "samsungacr.com"], ["spy", "alphonso.tv"], ["ad", "smartclip.net"]],
    phone: [["spy", "app-measurement.com"], ["ad", "applovin.com"], ["ad", "unityads.unity3d.com"], ["ad", "vungle.com"], ["ad", "adcolony.com"], ["germ", "free-coins.example"]],
  };
  const LINES = ["Papers, please.", "Move along.", "The hat is regulation size.", "I weigh 16 MB.", "It only squeaks.", "That tickles."];

  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const between = (low, high) => low + Math.random() * (high - low);
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  const FALL = .16;
  const REACH = 46;
  let place;
  let crowd = [];
  let bits = [];
  let waiting = [];
  let clock = 0;
  let nextName = 50;
  let wildUntil = 0;
  let boom = 0;
  let lid = 0;
  let shake = 0;
  let grabbed = null;
  let says = 0;
  const counts = { out: 0, in: 0 };
  const pico = { x: 0, y: 0, vy: 0, dir: -1, mode: "guard", at: 0, stride: 0, load: [], greet: 0 };
  const wild = () => clock < wildUntil;

  // Reads the layout. One game pixel is `scale` CSS pixels.
  function measure() {
    const width = scene.clientWidth;
    const small = width <= 760;
    const scale = small ? 1.250 : 2;
    const above = 90;
    const tall = scene.clientHeight + (shaft.offsetWidth ? shaft.offsetHeight - 20 : 0);
    const w = Math.ceil(width / scale);
    const h = Math.ceil((tall + above) / scale);
    const floor = Math.round((above + scene.clientHeight - 22) / scale);
    const gutter = parseFloat(getComputedStyle(scene.parentElement.querySelector(".pitch")).paddingLeft) / scale;
    const room = small ? -150 : Math.round(Math.max(0, gutter - 40));
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = `${w * scale}px`;
    canvas.style.height = `${h * scale}px`;
    canvas.style.top = names.style.top = `${-above}px`;
    place = {
      width, w, h, scale, small, floor, room, door: room + 254, deep: shaft.offsetWidth ? h - 48 : 0,
      devices: small ? { tv: 50, phone: 0, laptop: 0 } : { tv: room + 64, phone: room + 128, laptop: room + 188 },
      bin: small ? Math.round(w * .555) : Math.round(w / 2 + 58),
      gate: Math.round(w - (small ? 46 : Math.max(62, gutter + 44))),
    };

    if (small) {
      place.devices = { tv: room + 172, phone: room + 228, laptop: room + 228 };
    }

    place.sentry = Math.round((place.bin + place.gate) / 2 - (small ? 0 : 6));
    place.post = Math.round((place.door + place.bin) / 2) + (small ? 16 : 30);
    pico.x = place.post;
  }

  function sprite(sheet, name, x, y, flip = false) {
    const [sx, sy, w, h, dx, dy] = SPRITES[sheet][name];
    x = Math.round(x);
    y = Math.round(y);

    if (flip) {
      pen.save();
      pen.translate(x, y);
      pen.scale(-1, 1);
      pen.drawImage(sheets[sheet], sx, sy, w, h, dx, dy, w, h);
      pen.restore();
    } else {
      pen.drawImage(sheets[sheet], sx, sy, w, h, x + dx, y + dy, w, h);
    }
  }

  // ---- The names ----

  const START = { tv: -58, phone: -44, laptop: -44 };

  function addName(device, kind, name) {
    const bubble = document.createElement("span");
    const bad = kind !== "page" && kind !== "globe";
    bubble.className = "name";
    bubble.textContent = name;
    names.append(bubble);
    crowd.push({ kind, bad, bubble, half: bubble.offsetWidth / 2, x: place.devices[device], y: START[device], vx: 1, vy: -2.200, mode: "jump",
      pace: between(.85, 1.500), step: between(0, 6), since: clock });
    bits.push({ kind: "star", x: place.devices[device], y: START[device], vx: 0, vy: -.5, until: clock + 16 });
  }

  function addRandom(device, share = .6) {
    if (Math.random() > share) {
      addName(device, pick(["page", "page", "globe"]), pick(GOOD[device]));
    } else {
      addName(device, ...pick(BAD[device]));
    }
  }

  function hasRoom(device) {
    return crowd.every((one) => !["walk", "jump"].includes(one.mode) || Math.abs(one.x - place.devices[device]) > (place.small ? 70 : 92));
  }

  function setMode(one, mode) {
    one.mode = mode;
    one.since = clock;
  }

  function dust(x, y, amount) {
    for (let i = 0; i < amount; i++) {
      bits.push({ kind: `puff${i % 3}`, x, y: y - 3, vx: between(-1.300, 1.300), vy: between(-.7, -.1), until: clock + between(12, 24) });
    }
  }

  function squash(one) {
    setMode(one, "flat");
    one.y = 0;
    one.vx = 0;
    one.vy = 0;
    one.bubble.classList.add("no");
    count("out");
  }

  function remove(one) {
    one.bubble.remove();
    crowd = crowd.filter((other) => other !== one);
  }

  function count(which) {
    counts[which]++;
    $(`n-${which}`).textContent = counts[which];
  }

  function fly(one) {
    one.vy += FALL;
    one.x += one.vx;
    one.y += one.vy;
  }

  function moveName(one) {
    const age = clock - one.since;

    if (one === grabbed?.one) {
      one.vx = clamp((grabbed.x - one.x) * .3, -9, 9);
      one.vy = clamp((grabbed.y + 18 - one.y) * .3, -9, 9);
      one.x += one.vx;
      one.y = Math.min(0, one.y + one.vy);
      return;
    }

    if (one.mode === "jump") {
      fly(one);

      if (one.y >= 0) {
        one.y = 0;
        dust(one.x, 0, 2);
        setMode(one, one.dizzy ? "dizzy" : "walk");
      }
    } else if (one.mode === "walk") {
      const ahead = crowd.some((other) => other !== one && other.mode === "walk" && other.x > one.x && other.x - one.x < (one.half + other.half) / place.scale + 5);
      const pace = wild() ? one.pace : ahead ? .25 : .62;
      const stop = one.bad ? place.gate - 62 : 9999;
      one.x += one.x < stop ? pace * (place.small ? .8 : 1) : 0;
      one.step += pace * .22;

      if (!one.bad && one.x > place.gate) {
        count("in");
        setMode(one, "through");
      } else if (!one.bad && Math.abs(one.x - pico.x) < 34 && pico.mode === "guard") {
        pico.greet = clock + 24;
      }
    } else if (one.mode === "through") {
      one.x += .5;
      one.y -= .5;
      one.step += .2;

      if (age > 40) {
        remove(one);
      }
    } else if (one.mode === "flat" && age > 22) {
      setMode(one, "jump");
      one.dizzy = true;
      one.vy = -2.400;
      one.vx = between(-.5, .5);
    } else if (one.mode === "thrown") {
      fly(one);

      if (one.vy > 0 && one.y > -50 && Math.abs(one.x - place.bin) < 24) {
        lid = clock + 9;
        shake = clock + 16;
        dust(place.bin, -46, 3);

        if (place.deep) {
          one.x = place.bin;
          one.y = 14;
          one.vy = 1;
          setMode(one, "sink");
        } else {
          remove(one);
        }
      } else if (one.y >= 0) {
        one.y = 0;
        setMode(one, "dizzy");
      }
    } else if (one.mode === "sink") {
      one.vy = Math.min(one.vy + .08, 3.200);
      one.y += one.vy;
      one.x += (place.w / 2 - one.x) * .03 + Math.sin(age * .09) * .7;

      if (one.y + place.floor > place.deep) {
        dust(one.x, one.y, 5);
        remove(one);
      }
    }
  }

  // ---- Pico ----

  function walkTo(x, speed) {
    const way = x - pico.x;

    if (Math.abs(way) < speed + .5) {
      pico.x = x;
      return true;
    }

    pico.dir = Math.sign(way);
    pico.x += pico.dir * speed;
    pico.stride += speed * .16;
    pico.busy = clock;
    return false;
  }

  function setPico(mode) {
    pico.mode = mode;
    pico.at = clock;
  }

  function movePico() {
    const age = clock - pico.at;
    const fast = wild();
    const bad = crowd.filter((one) => one.bad && one.mode === "walk" && one !== grabbed?.one && one.x > place.door + 6);
    const dizzy = crowd.filter((one) => one.mode === "dizzy" && one !== grabbed?.one);
    pico.vy += .3;
    pico.y = Math.min(0, pico.y + pico.vy);

    if (pico.mode === "guard") {
      // The one closest to the gate comes first.
      const target = bad.reduce((best, one) => (!best || one.x > best.x ? one : best), null);
      const full = fast ? 6 : place.small ? 2 : 3;

      if (target) {
        const side = pico.x >= target.x ? 1 : -1;
        const spot = clamp(target.x + side * REACH + (fast ? 8 : 5), place.door + 24, place.gate - 24);
        const near = Math.abs(Math.abs(pico.x - target.x) - REACH) < 13;

        if (near || walkTo(spot, fast ? 3 : 1.300)) {
          pico.dir = target.x < pico.x ? -1 : 1;

          if (near) {
            setPico("wind");
          }
        }
      } else if (dizzy.length >= full || (dizzy.length && clock - pico.at > 260)) {
        setPico("collect");
      } else if (walkTo(place.post, 1)) {
        pico.dir = -1;
      }
    } else if (pico.mode === "wind" && age > (fast ? 7 : 17)) {
      setPico("hit");
      const x = pico.x + pico.dir * REACH;
      const hit = crowd.filter((one) => one.bad && ["walk", "jump"].includes(one.mode) && !one.dizzy && one.y > -30 && Math.abs(one.x - x) < (fast ? 30 : 22));
      hit.forEach(squash);
      dust(x, 0, hit.length ? 6 : 3);

      if (hit.length) {
        bits.push({ kind: pick(["pop0", "pop0", "pop1", "pop2"]), x: x + pico.dir * 8, y: -78, vx: 0, vy: -.15, until: clock + 38 });

        for (let i = 0; i < 4; i++) {
          bits.push({ kind: "star", x, y: -14, vx: between(-1.600, 1.600), vy: between(-2.400, -1), fall: true, until: clock + 34 });
        }
      }
    } else if (pico.mode === "hit" && age > (fast ? 9 : 22)) {
      setPico("guard");
    } else if (pico.mode === "collect") {
      const next = dizzy.reduce((best, one) => (!best || Math.abs(one.x - pico.x) < Math.abs(best.x - pico.x) ? one : best), null);

      if (!next || pico.load.length >= 3) {
        setPico(pico.load.length ? "carry" : "guard");
      } else if (walkTo(next.x + (pico.x > next.x ? 1 : -1) * 20, fast ? 2.600 : 1.100)) {
        pico.dir = next.x < pico.x ? -1 : 1;
        setMode(next, "held");
        pico.load.push(next);
        setPico("pick");
      }
    } else if (pico.mode === "pick" && age > 16) {
      setPico("collect");
    } else if (pico.mode === "carry") {
      if (walkTo(place.bin - 52, fast ? 2.200 : 1)) {
        pico.dir = 1;
        setPico("toss");
      }
    } else if (pico.mode === "toss") {
      lid = clock + 12;

      if (age === 14 && pico.load.length) {
        const one = pico.load.pop();
        setMode(one, "thrown");
        one.x = pico.x + 24;
        one.y = -44 - pico.load.length * 10;
        one.vy = -3.300;
        one.vx = (place.bin - one.x) / 48;
      } else if (age > 34) {
        setPico(pico.load.length ? "toss" : "guard");
      }
    }

    pico.load.forEach((one, i) => {
      const lift = pico.mode === "pick" && one === pico.load[pico.load.length - 1] ? Math.min(1, age / 14) : 1;
      one.x += (pico.x + pico.dir * (25 + Math.sin(clock * .12 + i) * i * 1.200) - one.x) * (lift < 1 ? .2 : .6);
      one.y += (-20 - i * 27 - one.y) * (lift < 1 ? .2 : .6);
    });
  }

  function picture() {
    const age = clock - pico.at;
    const walking = pico.busy >= clock - 1;

    switch (pico.mode) {
      case "wind": return age < (wild() ? 3 : 8) ? "wind0" : "wind1";
      case "hit": return age < 7 ? "hit0" : "hit1";
      case "pick": return "pick";
      case "toss": return age < 12 ? "carry0" : "toss";
      case "carry": return `carry${Math.floor(pico.stride) % 8}`;
      case "collect": return pico.load.length ? `carry${Math.floor(pico.stride) % 8}` : `walk${Math.floor(pico.stride) % 8}`;
      default: return pico.y < 0 ? "jump" : walking ? `walk${Math.floor(pico.stride) % 8}` : pico.greet > clock ? `salute${Math.floor(clock / 8) % 2}`
        : clock % 190 < 7 ? "blink" : `idle${Math.floor(clock / 16) % 4}`;
    }
  }

  function tick() {
    clock++;

    while (waiting.length && waiting[0].at <= clock) {
      const { device, share } = waiting.shift();

      if (crowd.length < (place.small ? 16 : 34)) {
        addRandom(device, share);
      }
    }

    if (!encore && clock >= nextName) {
      const device = pick(["laptop", "tv", "phone"]);

      if (wild() || hasRoom(device)) {
        addRandom(device);
        nextName = clock + (wild() ? between(40, 80) : between(100, 160));
      } else {
        nextName = clock + 15;
      }
    }

    [...crowd].forEach(moveName);
    movePico();
    const arriving = crowd.some((one) => !one.bad && one.mode === "walk" && one.x > place.gate - 74 && one.x < place.gate + 8);
    boom = clamp(boom + (arriving ? .16 : -.12), 0, 3);
    bits = bits.filter((bit) => bit.until > clock);
    bits.forEach((bit) => {
      bit.x += bit.vx;
      bit.y += bit.vy;
      bit.vy += bit.fall ? .14 : 0;
    });

    if (encore && !waiting.length && !crowd.length && !bits.length && pico.mode === "guard" && pico.x === place.post && clock > says) {
      encore = false;
      wildUntil = 0;
      update();
    }
  }

  // ---- Drawing ----

  function drawName(one) {
    const { kind, mode } = one;
    const age = clock - one.since;
    const wobble = Math.floor(clock / 10 + one.step) % 2;
    let frame = `${kind}-w${Math.floor(one.step * 1.600) % 6}`;

    if (mode === "flat") {
      frame = age < 16 ? `${kind}-hit` : `${kind}-up`;
    } else if (one.dizzy) {
      frame = `${kind}-d${wobble}`;
    } else if (mode === "jump") {
      frame = `${kind}-w1`;
    }

    if (mode === "thrown" || mode === "sink") {
      pen.save();
      pen.translate(Math.round(one.x), Math.round(place.floor + one.y - 20));
      pen.rotate(Math.floor(age / 5) * Math.PI / 4);
      const [sx, sy, w, h, dx, dy] = SPRITES.actors[frame];
      pen.drawImage(sheets.actors, sx, sy, w, h, dx, dy + 20, w, h);
      pen.restore();
    } else {
      pen.globalAlpha = mode === "through" ? clamp(1.300 - age / 34, 0, 1) : 1;
      sprite("actors", frame, one.x, place.floor + one.y);
      pen.globalAlpha = 1;
    }

    if (one.dizzy && mode !== "sink" && mode !== "thrown") {
      for (let i = 0; i < 3; i++) {
        const turn = clock * .07 + i * 2.100;
        pen.fillStyle = i ? "#ffd84f" : "#fff";
        const x = Math.round(one.x + Math.cos(turn) * 17);
        const y = Math.round(place.floor + one.y - 45 + Math.sin(turn) * 4);
        pen.fillRect(x - 1, y, 3, 1);
        pen.fillRect(x, y - 1, 1, 3);
      }
    }
  }

  function drawBubble(one) {
    // A name that passes Pico must not cover the face.
    const passing = Math.abs(one.x - pico.x) < 30 && one.mode === "walk";
    const shown = ["walk", "jump", "flat"].includes(one.mode) && !one.dizzy && !passing ? 1 : 0;
    const left = clamp(one.x * place.scale - one.half, 4, place.width - one.half * 2 - 4);
    const top = (place.floor + one.y - (one.mode === "flat" ? 40 : 52)) * place.scale - 24;
    one.bubble.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
    one.bubble.style.setProperty("--tip", `${Math.round(one.x * place.scale - left)}px`);
    one.bubble.style.opacity = shown;
  }

  function draw() {
    const { w, floor, room, devices, bin, gate, sentry, small } = place;
    pen.imageSmoothingEnabled = false;
    pen.clearRect(0, 0, w, place.h);
    const drift = clock * .04;

    for (const [name, x, y] of [["cloud0", .12, 150], ["cloud1", .43, 178], ["cloud0", .66, 140], ["cloud1", .9, 168]]) {
      sprite("sky", name, ((x * w + drift * (name === "cloud0" ? 1 : .7) + 70) % (w + 140)) - 70, floor - y);
    }

    for (let x = -120; x < w; x += 480) {
      sprite("sky", "far", x, floor);
    }

    for (let x = -300; x < w; x += 480) {
      sprite("sky", "near", x, floor);
    }

    sprite("stage", "room", room, floor);

    // The house goes on to the left of the picture.
    for (let x = room - 200; room > 0 && x > -300; x -= 200) {
      const [sx, sy, , h, , dy] = SPRITES.stage.room;
      pen.drawImage(sheets.stage, sx + 14, sy, 200, h, x + 6, floor + dy, 200, h);
    }

    const show = Math.floor(clock / 14) % 4;
    sprite("stage", "sideboard", devices.tv, floor);
    sprite("stage", `tv${show}`, devices.tv, floor);

    if (!small) {
      sprite("stage", "lamp", room + 6, floor);
      sprite("stage", "desk", devices.laptop, floor);
      sprite("stage", `laptop${Math.floor(clock / 40) % 2}`, devices.laptop + 4, floor - 31);
    }

    sprite("stage", "table", devices.phone, floor);
    sprite("stage", `phone${Math.floor(clock / 30) % 2}`, devices.phone, floor - 30);

    if (!small) {
      sprite("stage", "sentry", sentry, floor);
      sprite("stage", "plant", sentry + 42, floor);
    }

    sprite("stage", "portal", gate, floor);
    crowd.filter((one) => one.mode === "through").forEach(drawName);
    sprite("stage", "arch", gate, floor);

    pen.fillStyle = "#5e1638";
    pen.fillRect(0, floor + 2, w, Math.ceil(24 / place.scale));

    for (let x = 0; x < w; x += 64) {
      sprite("sky", "pave", x, floor);
    }

    crowd.filter((one) => ["walk", "jump", "flat"].includes(one.mode)).forEach(drawName);
    sprite("stage", `boom${Math.round(boom)}`, gate, floor);

    const jolt = shake > clock ? (clock % 4 < 2 ? 1 : -1) : 0;
    const open = lid > clock;
    crowd.filter((one) => one.mode === "thrown").forEach(drawName);

    if (place.deep) {
      pen.fillStyle = "#2f0a20";
      pen.fillRect(bin - 18, floor + 1, 36, 12);
      crowd.filter((one) => one.mode === "sink").forEach(drawName);
    }

    sprite("actors", "bin", bin + jolt, floor + 2);
    sprite("actors", "lid", bin + jolt + (open ? 15 : 0), floor - (open ? 60 : 45));
    crowd.filter((one) => ["dizzy", "held"].includes(one.mode) || one === grabbed?.one).forEach(drawName);
    sprite("actors", picture(), pico.x, floor + pico.y, pico.dir < 0);

    for (const bit of bits) {
      sprite("actors", bit.kind, bit.x, floor + bit.y);
    }

    crowd.forEach(drawBubble);
    const box = $("says");
    box.classList.toggle("on", clock < says);

    if (clock < says) {
      box.style.transform = `translate(${clamp(pico.x * place.scale - box.offsetWidth / 2, 6, place.width - box.offsetWidth - 6)}px, ${(floor + pico.y - 124) * place.scale - 44}px)`;
    }
  }

  // ---- Running ----

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = calm.matches;
  let encore = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let owed = 0;
  const STEP = 1000 / 60;

  function loop(now) {
    owed = Math.min(owed + now - last, STEP * 3);
    last = now;

    while (frame && owed >= STEP) {
      owed -= STEP;
      tick();
    }

    draw();

    if (frame) {
      frame = requestAnimationFrame(loop);
    }
  }

  function update() {
    const playing = !paused || encore;
    const run = playing && visible && !document.hidden;

    if (run && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    document.documentElement.classList.toggle("halt", paused);
    $("rest").textContent = !playing ? "Play the animation" : "Pause the animation";
  }

  function say(text) {
    $("says").textContent = text;
    says = clock + 150;
  }

  function listen() {
    document.querySelectorAll("[data-wave]").forEach((button) => button.addEventListener("click", () => {
      encore = paused;
      wildUntil = clock + 480;
      const amount = place.small ? 9 : 18;
      waiting.push(...Array.from({ length: amount }, (_, i) => ({ at: clock + i * 9, device: button.dataset.wave, share: .86 })));
      update();
      scene.scrollIntoView({ block: "nearest" });
    }));
    $("rest").addEventListener("click", () => {
      paused = !paused || encore;
      encore = false;
      update();
    });
    $("poke").addEventListener("click", () => {
      encore = paused;
      pico.vy = -4;
      pico.y = -.1;
      say(pick(LINES));
      update();
    });

    const point = (event) => {
      const own = canvas.getBoundingClientRect();
      return { x: (event.clientX - own.left) / place.scale, y: (event.clientY - own.top) / place.scale - place.floor };
    };
    scene.addEventListener("pointerdown", (event) => {
      const at = point(event);
      const one = [...crowd].reverse().find((other) => ["walk", "dizzy", "jump"].includes(other.mode) && Math.abs(other.x - at.x) < 20 && at.y < other.y + 2 && at.y > other.y - 46);

      if (one && event.pointerType === "mouse") {
        event.preventDefault();
        grabbed = { one, id: event.pointerId, ...at };
      } else if (one) {
        one.vy = -3.500;
        setMode(one, "jump");
      } else if (Math.abs(at.x - pico.x) < 22 && at.y > -115) {
        $("poke").click();
      }
    });
    const drop = (event) => {
      if (grabbed && (event.type === "blur" || grabbed.id === event.pointerId)) {
        const { one } = grabbed;
        grabbed = null;
        // A dizzy one can also go into the bin by hand.
        setMode(one, one.dizzy ? "thrown" : "jump");
      }
    };
    addEventListener("pointermove", (event) => {
      if (grabbed?.id === event.pointerId) {
        Object.assign(grabbed, point(event));
      }
    });
    ["pointerup", "pointercancel", "blur"].forEach((name) => addEventListener(name, drop));

    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }).observe(scene);
    document.addEventListener("visibilitychange", update);
    calm.addEventListener("change", () => {
      paused ||= calm.matches;
      encore = false;
      update();
    });
    addEventListener("resize", () => {
      if (place.width !== scene.clientWidth) {
        crowd.forEach((one) => one.bubble.remove());
        crowd = [];
        pico.load = [];
        setPico("guard");
      }

      measure();
      draw();
    });
  }

  Promise.all(Object.keys(SPRITES).map((name) => {
    sheets[name] = new Image();
    sheets[name].src = `/${name}.png`;
    return sheets[name].decode();
  }).concat(document.fonts.ready)).then(() => {
    document.documentElement.classList.add("playable");
    measure();
    say("I'm Pico. I'm on duty.");
    listen();
    draw();
    update();
  });
})();
