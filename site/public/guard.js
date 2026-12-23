"use strict";

// Pico at work. Names run from the devices to the internet. Pico swats the bad ones, they pile up
// on the trapdoor, and the trapdoor drops them down the 0.0.0.0 shaft. Physics: Matter.js.
(() => {
  if (!window.Matter) {
    return;
  }

  const { Engine, Bodies, Body, Composite } = Matter;
  const $ = (id) => document.getElementById(id);
  const scene = $("scene");
  const crowd = $("crowd");
  const shaft = document.querySelector(".shaft");

  const PLANK = 22;
  const STEP = 1000 / 60;
  const WALL = 1, LIVE = 2, OUT = 4, GUARD = 8, BOOM = 16, LID = 32, BRIDGE = 64;
  // What a blocked name bumps into. While the trapdoor is open they slip past each other.
  const PILE = WALL | LID | LIVE | OUT | GUARD | BOOM;
  const FALL = WALL;

  const GOOD = {
    laptop: ["wikipedia.org", "github.com", "bbc.co.uk", "weather.gov"],
    tv: ["netflix.com", "disneyplus.com", "bbc.co.uk"],
    phone: ["spotify.com", "signal.org", "openstreetmap.org"],
  };
  // Every name is on the default lists.
  const BAD = {
    laptop: ["doubleclick.net", "criteo.com", "taboola.com", "outbrain.com", "googlesyndication.com", "scorecardresearch.com",
      "adnxs.com", "hotjar.com", "pubmatic.com", "chartbeat.net", "quantserve.com", "crazyegg.com"],
    tv: ["samsungads.com", "samsungacr.com", "alphonso.tv", "smartclip.net", "doubleclick.net"],
    phone: ["app-measurement.com", "applovin.com", "unityads.unity3d.com", "vungle.com", "chartboost.com", "adcolony.com", "supersonicads.com"],
  };
  const FAKE = ["stats.news.example", "it's 2o7.net"];
  const SHOUTS = ["NOPE", "BONK", "DENIED", "NOT TODAY", "SHOO", "NO"];
  const LINES = ["Papers, please.", "Move along.", "The hat is regulation size.", "I weigh 16 MB.", "No ticket, no entry.", "That tickles."];

  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const between = (low, high) => low + Math.random() * (high - low);
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  const engine = Engine.create();
  const world = engine.world;
  const guard = Bodies.rectangle(0, 0, 60, 100, { isStatic: true, chamfer: { radius: 24 }, restitution: .9,
    collisionFilter: { category: GUARD, mask: OUT } });
  let place;
  let statics = [];
  let lid;
  let tags = [];
  let pointer = null;
  let trapUntil = 0;
  let clock = 0;
  let nextName = 90;
  let waiting = [];
  // Calm by default. A wave that the visitor asks for makes it wild until this moment.
  let wildUntil = 0;
  // For how long everything has been lying still.
  let quiet = 0;
  const counts = { out: 0, in: 0 };
  const pico = { x: 0, vx: 0, y: 0, vy: 0, dir: 1, swing: 0, rest: 0, spin: false, stride: 0, salute: 0, hat: 0, hatV: 0, hatY: 0, hatYV: 0 };

  const wild = () => clock < wildUntil;

  function box(element) {
    const own = scene.getBoundingClientRect();
    const rect = element.getBoundingClientRect();

    return { left: rect.left - own.left, top: rect.top - own.top, width: rect.width, height: rect.height };
  }

  function wall(left, top, width, height, category = WALL) {
    return Bodies.rectangle(left + width / 2, top + height / 2, width, height,
      { isStatic: true, friction: .4, collisionFilter: { category } });
  }

  // Reads the layout and builds the solid parts again.
  function measure() {
    const width = scene.clientWidth;
    const floor = scene.clientHeight - PLANK;
    const gate = box($("gate"));
    const door = box($("lid"));
    const small = width <= 760;
    const deep = shaft.offsetWidth ? box(shaft) : null;
    place = {
      width, floor, small, door, deep,
      size: small ? .62 : 1,
      wide: $("pico").offsetWidth,
      gate: gate.left + gate.width * .08,
      exit: gate.left + gate.width * .5,
      least: width * (small ? .3 : .24),
      most: gate.left - (small ? 26 : 50),
      limit: small ? 22 : 52,
    };

    const far = 900;
    const text = box(document.querySelector(".pitch"));
    const ceiling = text.top + text.height;
    lid = wall(door.left, floor, door.width, 60, LID);
    statics = [
      wall(-far, floor, far + door.left, 60),
      wall(door.left + door.width, floor, far + width, 60),
      lid,
      wall(door.left - 2, floor, door.width + 4, 60, BRIDGE),
      wall(-60, -far, 60, far + floor),
      wall(width, -far, 60, far + floor),
      // Below the text, so that it stays readable.
      wall(-far, ceiling - 200, width + 2 * far, 200),
      wall(place.gate, -far, 26, far + floor, BOOM),
    ];

    if (deep) {
      statics.push(wall(deep.left - 60, floor + 60, 60, deep.height), wall(deep.left + deep.width, floor + 60, 60, deep.height));
    }

    Composite.clear(world, false);
    Composite.add(world, [...statics, guard, ...tags.map((tag) => tag.body)]);
    pico.x = clamp(pico.x || width / 2, place.least, place.most);
  }

  function addName(device, name, bad, fake) {
    if (tags.length >= place.limit) {
      return;
    }

    const element = document.createElement("span");
    element.className = `tag ${bad ? "bad" : "good"}${fake ? " fake" : ""}`;
    element.textContent = name;
    element.append(document.createElement("i"));
    crowd.append(element);

    const from = box($(`dev-${device}`));
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    const body = Bodies.rectangle(Math.max(width / 2 + 4, from.left + from.width * .6), from.top + from.height * .3, width, height, {
      chamfer: { radius: 7 }, restitution: .35, friction: .08, frictionAir: .008, density: .001,
      collisionFilter: { category: LIVE, mask: WALL | BRIDGE },
    });
    Body.setVelocity(body, wild() ? { x: between(2, 7) * place.size, y: between(-9, -4) * place.size } : { x: 1.300 * place.size, y: -4 * place.size });
    Composite.add(world, body);

    const tag = { element, body, width, height, bad, fake, live: true, pace: between(1.9, 3.7) * place.size, hop: clock + between(10, 40) };
    element.style.width = `${width}px`;
    tag.lift = height * .28;
    element.tag = tag;
    tags.push(tag);

    $(`dev-${device}`).classList.remove("ring");
    requestAnimationFrame(() => $(`dev-${device}`).classList.toggle("ring", Boolean(frame)));
  }

  // Calm names keep their distance, so that each one can be read.
  function hasRoom(device) {
    const from = box($(`dev-${device}`));
    const x = from.left + from.width * .6;

    return tags.every((tag) => !tag.live || Math.abs(tag.body.position.x - x) > (place.small ? 150 : 210));
  }

  // Whether a name walks right behind another one, or in the same place.
  function isTooClose(tag) {
    return tags.some((other, i) => {
      const gap = other.body.position.x - tag.body.position.x;
      const isAhead = gap > 0 || (gap === 0 && i < tags.indexOf(tag));

      return other !== tag && other.live && isAhead && gap < (other.width + tag.width) / 2 + 12;
    });
  }

  function addRandom(device, share = wild() ? .62 : .58) {
    if (Math.random() > share) {
      addName(device, pick(GOOD[device]), false);
    } else if (device === "laptop" && Math.random() < .16) {
      addName(device, FAKE[0], true, true);
    } else {
      addName(device, pick(BAD[device]), true);
    }
  }

  // Names that come out one after the other, starting after `delay` steps.
  function addWave(devices, share, delay) {
    waiting.push(...devices.map((device, i) => ({ at: clock + delay + i * 4, device, share })));
    waiting.sort((a, b) => a.at - b.at);
  }

  function drop(tag) {
    Composite.remove(world, tag.body);
    tags = tags.filter((other) => other !== tag);

    if (pointer?.tag === tag) {
      pointer = null;
    }
  }

  function leave(tag, end) {
    drop(tag);
    tag.element.animate([{ transform: tag.element.style.transform }, end],
      { duration: 260, easing: "ease-in", fill: "forwards" }).onfinish = () => tag.element.remove();
  }

  function count(kind) {
    counts[kind]++;
    $(`n-${kind}`).textContent = counts[kind].toLocaleString("en");
  }

  function say(text) {
    const bubble = $("says");
    bubble.textContent = text;
    bubble.classList.add("on");
    pico.talk = clock + 130;
    pico.bubble = bubble.offsetWidth;
  }

  function shout(x, y, text) {
    if (crowd.querySelectorAll(".pop").length > 2) {
      return;
    }

    const pop = document.createElement("span");
    pop.className = "pop";
    pop.textContent = text;
    crowd.append(pop);
    const left = clamp(x - pop.offsetWidth / 2, 4, place.width - pop.offsetWidth - 4);
    const at = (scale, turn) => `translate(${left}px, ${y - 60}px) rotate(${turn}deg) scale(${scale})`;
    pop.animate({ transform: [at(.2, -20), at(1.150, 6), at(1, 3), at(1, 3), at(.4, 10)], opacity: [1, 1, 1, 1, 0], offset: [0, .15, .28, .8, 1] },
      { duration: 620 }).onfinish = () => pop.remove();
  }

  function swat(tag) {
    const { body, element } = tag;
    tag.live = false;
    tag.down = clock + 75;
    element.className = "tag out";

    if (tag.fake) {
      element.firstChild.data = FAKE[1];
    }

    body.collisionFilter.category = OUT;
    body.collisionFilter.mask = trapUntil ? FALL : PILE;
    body.friction = .3;

    // Aim: up in an arc, and down somewhere on the trapdoor.
    const pull = engine.gravity.y * engine.gravity.scale * STEP * STEP;
    const height = (wild() ? between(.5, .95) : between(.3, .45)) * place.floor;
    const rise = Math.sqrt(2 * pull * height);
    const goal = place.door.left + between(.12, .88) * place.door.width;
    Body.setVelocity(body, { x: clamp((goal - body.position.x) / (2 * rise / pull), -14, 14), y: -rise });
    Body.setAngularVelocity(body, (wild() ? between(.12, .34) : between(.02, .07)) * pick([-1, 1]));
    count("out");
  }

  // One swing takes everything in reach.
  function strike() {
    const reach = place.wide * (pico.spin ? .56 : .46);
    const middle = place.floor + pico.y - place.wide * .3;
    const hit = tags.filter((tag) => tag.live && tag.bad
      && Math.abs(tag.body.position.x - pico.x) < reach + tag.width * .3
      && Math.abs(tag.body.position.y - middle) < place.wide * .52);

    if (!hit.length) {
      return;
    }

    hit.forEach(swat);
    pico.hatYV = -5;
    pico.hatV += between(-5, 5);
    shout(hit[0].body.position.x, hit[0].body.position.y, hit.length > 2 ? `${hit.length} AT ONCE` : pick(SHOUTS));

    if (wild() && hit.length > 3) {
      scene.animate({ transform: ["none", "translate(5px, 3px)", "translate(-4px, -2px)", "translate(2px, 1px)", "none"] }, 190);
    }
  }

  // Throws what lies beside the open trapdoor towards it.
  function sweep() {
    tags.filter((tag) => !tag.live && clock > tag.down).forEach(({ body }) => {
      const off = place.width / 2 - body.position.x;

      if (body.position.y < place.floor && Math.abs(off) > place.door.width / 2 - 30) {
        Body.setVelocity(body, { x: clamp(off / 24, -13, 13), y: -between(5, 8) });
      }
    });
  }

  function openTrap() {
    trapUntil = clock + 100;
    lid.collisionFilter.mask = 0;
    $("lid").classList.add("open");
    tags.filter((tag) => !tag.live).forEach((tag) => { tag.body.collisionFilter.mask = FALL; });
    sweep();

    if (Math.abs(pico.x - place.width / 2) < place.door.width / 2 && !pico.y) {
      pico.vy = -13 * Math.sqrt(place.size);
    }
  }

  function moveNames() {
    let arriving = false;

    for (const tag of tags) {
      const { body } = tag;
      const { x, y } = body.position;

      if (pointer?.tag === tag) {
        Body.setVelocity(body, { x: clamp((pointer.x - x) * .28, -26, 26), y: clamp((pointer.y - y) * .28, -26, 26) });
        continue;
      }

      if (!tag.live) {
        const gone = place.deep ? place.deep.top + place.deep.height - 78 : place.floor + 90;

        if (y > gone) {
          leave(tag, { transform: `translate(${x - tag.width / 2}px, ${y + 24}px) scale(.1)`, opacity: 0 });
        }

        continue;
      }

      // Only a wild crowd bumps into the pile. A calm Pico does not come out to free who is stuck.
      if (tag.bad) {
        body.collisionFilter.mask = WALL | BRIDGE | BOOM | (wild() ? LIVE | OUT : 0);
      }

      // Alive: stay upright, keep running, and hop now and then.
      Body.setAngle(body, Math.atan2(Math.sin(body.angle), Math.cos(body.angle)) * .86);
      Body.setAngularVelocity(body, 0);
      // Calm names all walk at one speed, without friction, so that nobody catches up. After a
      // wave, the one behind walks slower until there is room.
      const pace = wild() ? tag.pace : (isTooClose(tag) ? .3 : 1.300) * place.size;
      body.friction = wild() ? .08 : 0;
      const velocity = { x: body.velocity.x + (pace - body.velocity.x) * .12, y: Math.max(body.velocity.y, -9) };

      if (clock > tag.hop && Math.abs(velocity.y) < 1.200) {
        const stuck = x - (tag.last ?? -99) < 24;
        tag.last = x;
        velocity.y = -between(2.500, stuck ? 9 : 5) * Math.sqrt(place.size);
        tag.hop = clock + (wild() ? between(16, 46) : between(70, 160));
      }

      Body.setVelocity(body, velocity);

      if (!tag.bad && x > place.gate - 150 * place.size) {
        arriving = true;

        if (Math.abs(x - pico.x) < 190) {
          pico.salute = clock + 26;
        }
      }

      // A wide name cannot come closer to the edge than half its width.
      if (!tag.bad && x > Math.min(place.exit - tag.width * .2, place.width - tag.width / 2 - 8)) {
        tag.element.className = "tag in";
        count("in");
        leave(tag, { transform: `translate(${place.exit - tag.width / 2 + 20}px, ${y - 40}px) scale(.1)`, opacity: 0 });
      }
    }

    $("gate").classList.toggle("open", arriving);
  }

  function movePico() {
    const bad = tags.filter((tag) => tag.live && tag.bad && pointer?.tag !== tag);
    // The one closest to the gate is the most urgent, then the nearest.
    const target = bad.reduce((best, tag) => {
      const cost = Math.abs(tag.body.position.x - pico.x) - tag.body.position.x * .6;
      return !best || cost < best.cost ? { tag, cost } : best;
    }, null)?.tag;

    pico.spin = wild() && bad.length > (pico.spin ? 1 : 6);
    const top = (pico.spin ? 12 : wild() ? 8.500 : 4.500) * Math.sqrt(place.size);
    let goal = wild() ? place.most - 60 * place.size : place.width / 2 + place.door.width * .5;

    if (target) {
      const { x, y } = target.body.position;
      goal = x + (x < pico.x ? 1 : -1) * place.wide * .24;
      const above = place.floor - y;

      if (above > place.wide * .55 && Math.abs(x - pico.x) < place.wide * .8 && !pico.y) {
        pico.vy = -Math.min(17, 7 + above / 26) * Math.sqrt(place.size);
      }

      if (Math.abs(x - pico.x) > 8) {
        pico.dir = Math.sign(x - pico.x);
      }

      const near = Math.abs(x - pico.x) < place.wide * .46 + target.width * .3 && Math.abs(place.floor + pico.y - place.wide * .3 - y) < place.wide * .52;

      if (near && !pico.swing && clock > pico.rest) {
        pico.swing = 1;
      }
    } else if (Math.abs(goal - pico.x) < 6) {
      pico.dir = -1;
    } else {
      pico.dir = Math.sign(goal - pico.x);
    }

    // A calm Pico stays at the trapdoor and lets them come.
    goal = clamp(goal, wild() ? place.least : place.door.left + place.wide * .2, place.most);
    pico.vx += (clamp((goal - pico.x) * .14, -top, top) - pico.vx) * .22;
    pico.x += pico.vx;
    pico.vy += .62;
    pico.y += pico.vy;

    if (pico.y >= 0) {
      pico.y = 0;
      pico.vy = 0;
    }

    if (pico.spin) {
      if (clock % 7 === 0) {
        strike();
      }
    } else if (pico.swing) {
      pico.swing++;

      if (pico.swing === 6) {
        strike();
      }

      if (pico.swing > 15) {
        pico.swing = 0;
        pico.rest = clock + 3;
      }
    }

    // The hat is too big, so it always follows a moment later.
    pico.hatV = (pico.hatV + (clamp(-pico.vx * 1.900 * pico.dir, -17, 17) - pico.hat) * .16) * .8;
    pico.hat += pico.hatV;
    pico.hatYV = (pico.hatYV + (-pico.hatY + pico.vy * -.4) * .2) * .78;
    pico.hatY += pico.hatYV;
    pico.stride += Math.abs(pico.vx) * .075 / Math.sqrt(place.size);

    Body.setPosition(guard, { x: pico.x, y: place.floor + pico.y - place.wide * .34 }, true);
    $("pico").classList.toggle("angry", Boolean(target));
  }

  function drawPico() {
    const whirl = Math.cos(clock * .55);
    const turn = pico.spin ? Math.sign(whirl) * Math.max(.3, Math.abs(whirl)) : pico.dir;
    const walk = Math.min(1, Math.abs(pico.vx) / 3);
    const step = Math.sin(pico.stride * 2) * 30 * walk;
    const bob = Math.abs(Math.cos(pico.stride * 2)) * 7 * walk + Math.sin(clock * .07) * 1.200;
    const breath = pico.y ? 1 - pico.vy * .008 : 1;
    const t = pico.swing;
    let arm = -146 + Math.sin(clock * .07) * 3;

    if (pico.spin) {
      arm = -96;
    } else if (t && t < 6) {
      arm = -146 - t * 11;
    } else if (t) {
      arm = t < 9 ? -201 + (t - 5) * 40 : -41 - (t - 9) * 17;
    }

    const greet = pico.salute > clock && !pico.spin;
    $("pico").style.transform = `translate(${pico.x - place.wide / 2}px, ${pico.y}px) rotate(${pico.vx * .8}deg) scale(${2 - breath}, ${breath})`;
    $("flip").setAttribute("transform", `translate(${100 - 100 * turn} 0) scale(${turn} 1)`);
    $("leg-l").setAttribute("transform", `rotate(${step} 83 208)`);
    $("leg-r").setAttribute("transform", `rotate(${-step} 117 208)`);
    $("arm-r").setAttribute("transform", `translate(138 ${160 - bob}) rotate(${arm})`);
    $("arm-l").setAttribute("transform", `translate(62 ${162 - bob}) rotate(${greet ? 152 : pico.spin ? 96 : 20 + step})`);
    $("head").setAttribute("transform", `translate(0 ${-bob})`);
    $("hat").setAttribute("transform", `translate(0 ${pico.hatY.toFixed(1)}) rotate(${pico.hat.toFixed(1)} 100 112)`);

    if (pico.talk) {
      const left = clamp(pico.x - pico.bubble / 2, 6, place.width - pico.bubble - 6);
      $("says").style.transform = `translate(${left}px, ${place.floor + pico.y - place.wide - (place.small ? 34 : 44)}px)`;

      if (clock > pico.talk) {
        $("says").classList.remove("on");
        pico.talk = 0;
      }
    }
  }

  function tick() {
    clock++;

    while (waiting.length && waiting[0].at <= clock) {
      const { device, share } = waiting.shift();
      addRandom(device, share);
    }

    if (!encore && clock >= nextName) {
      const device = pick(["laptop", "tv", "phone"]);

      if (wild()) {
        addRandom(device);
        nextName = clock + (place.small ? between(60, 120) : between(24, 66));
      } else if (hasRoom(device)) {
        addRandom(device);
        nextName = clock + (place.small ? between(170, 240) : between(110, 170));
      } else {
        nextName = clock + 15;
      }
    }

    if (trapUntil && clock > trapUntil) {
      trapUntil = 0;
      lid.collisionFilter.mask = -1;
      tags.filter((tag) => !tag.live && tag.body.position.y < place.floor).forEach((tag) => { tag.body.collisionFilter.mask = PILE; });
      $("lid").classList.remove("open");
    }

    const lying = tags.filter((tag) => !tag.live && clock > tag.down && tag.body.position.y < place.floor).length;

    const full = wild() ? (place.small ? 6 : 12) : (place.small ? 4 : 6);

    if (!trapUntil && lying >= full) {
      openTrap();
    } else if (trapUntil && (trapUntil - clock) % 40 === 0) {
      sweep();
    }

    moveNames();
    movePico();
    Engine.update(engine, STEP);

    if (encore) {
      endEncore();
    }
  }

  // One wave on request, while the animation is paused. It rests again when every name has been
  // lying still for a moment and nothing else is left in the crowd: no shout, no name on its way out.
  function endEncore() {
    const still = tags.every((tag) => !tag.live && clock > tag.down && tag.body.speed < .6)
      && crowd.childElementCount === tags.length && !waiting.length && !trapUntil && !pico.talk && !pico.y;
    quiet = still ? quiet + 1 : 0;

    if (quiet > 15) {
      quiet = 0;
      wildUntil = 0;
      encore = false;
      update();
    }
  }

  function draw() {
    for (const tag of tags) {
      const { element, body, width, height } = tag;
      // Room for the legs. A swatted name lies flat.
      tag.lift *= tag.live ? 1 : .8;
      element.style.transform = `translate(${(body.position.x - width / 2).toFixed(1)}px, ${(body.position.y - height / 2 - tag.lift).toFixed(1)}px) rotate(${body.angle.toFixed(3)}rad)`;
    }

    drawPico();
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = calm.matches;
  let encore = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let owed = 0;

  function loop(now) {
    owed = Math.min(owed + now - last, STEP * 3);
    last = now;

    // A step can end the show.
    while (frame && owed >= STEP) {
      owed -= STEP;
      tick();
    }

    draw();

    if (frame) {
      frame = requestAnimationFrame(loop);
    }
  }

  // Runs only while it is on the screen and nobody paused it.
  function update() {
    const playing = !paused || encore;
    const run = playing && visible && !document.hidden;

    if (playing && !scene.classList.contains("live")) {
      scene.classList.add("live");
      crowd.replaceChildren();
      measure();
      say("I'm Pico. I'm on duty.");
    }

    if (run && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    // The legs, the eyes and everything that is on its way out stop and go with the names.
    scene.getAnimations({ subtree: true }).forEach((animation) => (run ? animation.play() : animation.pause()));
    document.documentElement.classList.toggle("halt", paused);
    $("rest").textContent = !playing ? "Play the animation" : "Pause the animation";
  }

  document.querySelectorAll("[data-wave]").forEach((button) => button.addEventListener("click", () => {
    encore = paused;
    update();
    wildUntil = clock + 480;
    addWave(Array(place.small ? 9 : 20).fill(button.dataset.wave), .84, 0);
    scene.scrollIntoView({ block: "nearest" });
  }));

  $("rest").addEventListener("click", () => {
    paused = !paused || encore;
    encore = false;
    update();
  });

  function point(event) {
    const own = scene.getBoundingClientRect();

    return { x: event.clientX - own.left, y: event.clientY - own.top };
  }

  // A mouse can grab and throw a name. A tap only flicks it, so a finger can still scroll the page.
  crowd.addEventListener("pointerdown", (event) => {
    const tag = event.target.closest(".tag")?.tag;

    if (!tag || !tags.includes(tag)) {
      return;
    }

    if (event.pointerType === "mouse") {
      event.preventDefault();
      pointer = { tag, id: event.pointerId, ...point(event) };
    } else {
      Body.setVelocity(tag.body, { x: between(-7, 7), y: -13 });
      Body.setAngularVelocity(tag.body, between(-.3, .3));
    }
  });
  addEventListener("pointermove", (event) => {
    // The button can go up outside the window.
    if (pointer?.id !== event.pointerId) {
      return;
    }

    if (!event.buttons) {
      pointer = null;
    } else {
      Object.assign(pointer, point(event));
    }
  });
  ["pointerup", "pointercancel"].forEach((name) => addEventListener(name, (event) => {
    if (pointer?.id === event.pointerId) {
      pointer = null;
    }
  }));
  addEventListener("blur", () => { pointer = null; });

  function poke() {
    encore = paused;
    update();
    pico.vy = -11;
    pico.hatYV = -9;
    say(pick(LINES));
    scene.scrollIntoView({ block: "nearest" });
  }

  $("pico").addEventListener("click", poke);
  $("poke").addEventListener("click", poke);

  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    update();
  }).observe(scene);
  document.addEventListener("visibilitychange", update);
  // Turning the preference off again does not start anything: there is a button for that.
  calm.addEventListener("change", () => {
    paused ||= calm.matches;
    encore = false;
    update();
  });
  document.fonts.ready.then(() => new ResizeObserver(() => {
    // The names belong to the old layout, so a new one starts empty.
    if (place && (place.width !== scene.clientWidth || place.floor !== scene.clientHeight - PLANK)) {
      tags.forEach((tag) => tag.element.remove());
      tags = [];
      pointer = null;
      measure();
    }
  }).observe(scene));
  update();
  document.documentElement.classList.add("playable");
})();
