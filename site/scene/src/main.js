import * as T from "three";
import { POSES, makeBits, makeCreature, makeFlat, makeGhost, makePico } from "./actors.js";
import { runDevices } from "./devices.js";
import { FLIGHT, GATE, ROOM, makeStage } from "./stage.js";
import { makeView } from "./view.js";

// Pico at work, in 3D. The names come out of the devices and walk to the internet. The good ones
// fly through the gate to the clouds. Pico flattens the bad ones with a squeaky hammer, and their ghost floats
// away to 0.0.0.0. The rules count in game pixels: 40 of them are one unit of the 3D world.
(() => {
  const $ = (id) => document.getElementById(id);
  // The scene works as well without sounds.
  const noise = (...what) => window.sound?.(...what);
  const scene = $("scene");
  const canvas = $("game");
  const names = $("names");
  const UNIT = 40;
  const DISTANCE = 17;
  const TILT = .235;
  const LANE = { good: -.780, bad: .180 };
  // Where the names come out, seen from the left wall of the house.
  const DEVICE = { tv: { x: 71, y: -58, z: -2.250, speed: 1 }, pc: { x: 184, y: -56, z: -1.950, speed: .700 }, phone: { x: 150, y: -38, z: -1.740, speed: .350 } };
  const ABOVE = 170;

  const GOOD = {
    pc: ["wikipedia.org", "github.com", "bbc.co.uk", "weather.gov"],
    tv: ["netflix.com", "disneyplus.com", "bbc.co.uk"],
    phone: ["spotify.com", "signal.org", "openstreetmap.org"],
  };
  // Every name is on the default lists, except the made-up ones that end in .example.
  const BAD = {
    pc: { ad: ["doubleclick.net", "criteo.com", "taboola.com", "outbrain.com", "adnxs.com"], spy: ["hotjar.com", "scorecardresearch.com", "chartbeat.net", "crazyegg.com"],
      mask: ["stats.news.example", "img.shop.example"], germ: ["free-prize.example", "update-now.example"] },
    tv: { ad: ["samsungads.com", "smartclip.net"], spy: ["samsungacr.com", "alphonso.tv"], mask: ["metrics.tv.example"] },
    phone: { ad: ["applovin.com", "unityads.unity3d.com", "vungle.com", "adcolony.com"], spy: ["app-measurement.com"], mask: ["data.game.example"], germ: ["free-coins.example", "you-won.example"] },
  };
  const LINES = ["Halt! Who goes there?", "Move along.", "The helmet is regulation size.", "I weigh 16 MB.", "It only squeaks.", "That tickles."];

  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const between = (low, high) => low + Math.random() * (high - low);
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  const FALL = .16;
  const REACH = 46;
  let place;
  let crowd = [];
  let bits = [];
  let waiting = [];
  // It starts in the middle of a film on the television, because this first picture stays when nothing may move.
  let clock = 150;
  let nextName = 200;
  let wildUntil = 0;
  let arrived = -99;
  let turn = 0;
  let ghosts = [];
  let kinds = [];
  let grabbed = null;
  let says = 0;
  let saysWide = 0;
  const counts = { out: 0, in: 0 };
  const pico = { x: 0, y: 0, vy: 0, dir: -1, mode: "guard", at: 0, stride: 0, greet: 0 };
  const wild = () => clock < wildUntil;

  // Reads the layout. One game pixel is `scale` CSS pixels.
  function measure() {
    const width = scene.clientWidth;
    const small = width <= 760;
    // Narrow windows get a smaller scene, so that everything keeps its place.
    // On the narrowest phones the room, Pico and the gate still need 345 game pixels.
    const scale = small ? Math.min(1.080, width / 345) : Math.min(2, width / 640);
    const tall = scene.clientHeight + ABOVE;
    const w = Math.ceil(width / scale);
    const floor = Math.round((tall - 48) / scale);
    const gutter = parseFloat(getComputedStyle(scene.parentElement.querySelector(".pitch")).paddingLeft) / scale;
    const room = small ? -88 : Math.round(Math.max(34, gutter));
    place = { width, w, scale, small, floor, room, tall, door: room + ROOM.width * UNIT, gate: Math.round(w - (small ? 62 : Math.max(92, gutter + 62))) };
    canvas.style.width = `${width}px`;
    canvas.style.height = `${place.tall}px`;
    canvas.style.top = names.style.top = `${-ABOVE}px`;

    place.post = Math.round((place.door + place.gate) / 2) - (small ? 16 : 66);
    pico.x = place.post;
    arrange();
  }

  // ---- The names ----

  // Only the names that the visitor sends or touches make sounds: they are `mine`.
  function addName(device, kind, name, mine) {
    const bubble = document.createElement("span");
    const { x, y, z, speed } = DEVICE[device];
    bubble.className = "name";
    bubble.textContent = name;
    names.append(bubble);
    const model = makeCreature(kind);
    world.add(model.root);
    crowd.push({ device, name, kind, mine, bad: kind !== "page" && kind !== "globe", bubble, model, half: bubble.offsetWidth / 2, x: place.room + x, y, z, vx: speed, vy: -1.800, turn: .4, size: .080, mode: "jump",
      pace: between(.85, 1.500), step: between(0, 6), since: clock });
    bits.push({ kind: "star", z: z + .300, x: place.room + x, y: y - 6, vx: 0, vy: -.5, until: clock + 16 });
  }

  function addRandom(device, share = .62, mine = false) {
    if (crowd.length >= (place.small ? 16 : 34)) {
      return;
    }

    if (Math.random() > share) {
      addName(device, pick(["page", "globe"]), pick(GOOD[device]), mine);
      return;
    }

    // Each kind comes as often as the others: a kind goes to the end of the line after its turn.
    kinds = kinds.length ? kinds : ["ad", "germ", "spy", "mask"];
    const kind = kinds.find((one) => BAD[device][one]);
    kinds = [...kinds.filter((one) => one !== kind), kind];
    addName(device, kind, pick(BAD[device][kind]), mine);
  }

  function hasRoom(device) {
    const landing = place.room + DEVICE[device].x + DEVICE[device].speed * 40;
    return crowd.every((one) => !["walk", "jump"].includes(one.mode) || Math.abs(one.x - landing) > (place.small ? 60 : 72));
  }

  function setMode(one, mode) {
    one.mode = mode;
    one.since = clock;
  }

  function dust(x, y, amount, z = LANE.bad) {
    for (let i = 0; i < amount; i++) {
      bits.push({ kind: "puff", x, z: z + between(-.300, .300), y: y - 3, vx: between(-1.300, 1.300), vy: between(-.7, -.1), until: clock + between(12, 24) });
    }
  }

  function squash(one) {
    setMode(one, "flat");
    one.y = 0;
    one.vx = 0;
    one.vy = 0;
    one.bubble.classList.add("no");
    one.half = one.bubble.offsetWidth / 2;
    world.remove(one.model.root);
    one.flat = makeFlat(one.kind);
    world.add(one.flat);
    count("out", one);
  }

  // The smoke leaves the flat one, and the name becomes 0.0.0.0.
  function haunt(one) {
    setMode(one, "ghost");
    one.ghost = makeGhost(one.kind);
    one.way = between(-.250, .450);

    if (one.mine) {
      noise("ghost", .400);
    }

    world.add(one.ghost.root);
    one.bubble.className = "name gone";
    one.bubble.textContent = "0.0.0.0";
    one.half = one.bubble.offsetWidth / 2;
  }

  function remove(one) {
    one.bubble.remove();
    world.remove(one.model.root);

    if (one.flat) {
      world.remove(one.flat);
    }

    if (one.ghost) {
      world.remove(one.ghost.root);
      one.ghost.free();
    }

    crowd = crowd.filter((other) => other !== one);
  }

  function count(which, { device, kind, name }) {
    counts[which]++;
    const number = $(`n-${which}`);
    number.textContent = String(counts[which]).padStart(4, "0");
    number.parentElement.classList.remove("up");
    requestAnimationFrame(() => number.parentElement.classList.add("up"));
    // The rest of the page repeats what Pico answered.
    dispatchEvent(new CustomEvent("pico", { detail: { device, kind, name } }));
  }

  const FLY = 150;
  const GHOST = 150;

  function moveName(one) {
    const age = clock - one.since;

    if (["walk", "jump"].includes(one.mode)) {
      one.z += ((one.bad ? LANE.bad : LANE.good) - one.z) * (one.mode === "jump" ? .050 : .030);
    }

    if (one === grabbed?.one) {
      one.vx = clamp((grabbed.x - one.x) * .3, -9, 9);
      one.vy = clamp((grabbed.y + 18 - one.y) * .3, -9, 9);
      one.x += one.vx;
      one.y = Math.min(0, one.y + one.vy);
    } else if (one.mode === "jump") {
      one.vy += FALL;
      one.x += one.vx;
      one.y += one.vy;
      // It comes out of the screen small, and has its full size when it lands.
      one.size = Math.max(one.size, clamp(.080 + age / 36, 0, 1));

      if (one.y >= 0) {
        one.y = 0;
        one.size = 1;
        dust(one.x, 0, 2, one.z);
        setMode(one, "walk");
      }
    } else if (one.mode === "walk") {
      const ahead = crowd.some((other) => other !== one && other.mode === "walk" && other.x > one.x && other.x - one.x < (one.half + other.half) / place.scale + 5);
      const pace = wild() ? one.pace : ahead ? .25 : .62;
      const stop = one.bad ? place.gate - 62 : 9999;
      // The one below the hammer is too scared to walk on.
      const scared = pico.target === one && pico.mode === "wind";
      one.x += one.x < stop && !scared ? pace * (place.small ? .8 : 1) : 0;
      one.step += pace * .22;

      if (!one.bad && one.x > place.gate) {
        setMode(one, "fly");
        one.from = gate.worldToLocal(new T.Vector3(across(one.x), 0, one.z)).sub(FLIGHT.getPoint(0));
        dust(one.x, 0, 4, one.z);
      } else if (!one.bad && !one.passed && one.x > pico.x - 34) {
        // Pico looked at it, and it may go on.
        one.passed = true;
        one.bubble.classList.add("ok");
        one.half = one.bubble.offsetWidth / 2;
        pico.greet = pico.mode === "guard" ? clock + 50 : 0;
      }
    } else if (one.mode === "fly") {
      // It starts where it stood, and is on the flight path when it passes the arch.
      const t = Math.min(1, age / FLY);
      const at = gate.localToWorld(FLIGHT.getPoint(t * t * (1.600 - .600 * t)).addScaledVector(one.from, Math.max(0, 1 - t * 5)));
      one.x = at.x * UNIT + place.w / 2;
      one.y = -at.y * UNIT;
      one.z = at.z;
      one.size = 1 - .740 * t;

      if (t >= 1) {
        count("in", one);
        arrived = clock;
        dust(one.x, one.y - 4, 3, one.z + .200);
        remove(one);
      }
    } else if (one.mode === "flat" && age > 26) {
      haunt(one);
    } else if (one.mode === "ghost") {
      one.x += Math.sin(age * .055) * .5 + one.way;
      one.y -= .3 + Math.min(age, 70) * .014;

      if (age > GHOST) {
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
    // Pico hurries during a wave, and also when a bad one comes close to the gate.
    const fast = wild() || encore;
    const bad = crowd.filter((one) => one.bad && one.mode === "walk" && one !== grabbed?.one && one.x > place.door + (place.small ? 16 : 30));
    pico.vy += .3;
    pico.y = Math.min(0, pico.y + pico.vy);

    if (pico.mode === "guard") {
      // The one closest to the gate comes first.
      const target = bad.reduce((best, one) => (!best || one.x > best.x ? one : best), null);

      if (target) {
        // Between the door and a name that is close to it, Pico has no room for the hammer.
        const side = pico.x >= target.x || target.x - REACH - 8 < place.door + 24 ? 1 : -1;
        const near = Math.abs(Math.abs(pico.x - target.x) - REACH) < 13;
        const late = target.x > place.gate - 90;

        if (near || walkTo(Math.max(place.door + 24, target.x + side * (REACH + (fast ? 8 : 5))), fast ? 3 : late ? 2 : 1.300)) {
          pico.dir = target.x < pico.x ? -1 : 1;

          if (near) {
            pico.target = target;
            setPico("wind");
          }
        }
      } else if (walkTo(place.post, 1)) {
        pico.dir = -1;
      }
    } else if (pico.mode === "wind" && age > (fast ? 7 : 17)) {
      setPico("hit");
      const x = pico.x + pico.dir * REACH;
      const hit = crowd.filter((one) => one.bad && one !== grabbed?.one && ["walk", "jump"].includes(one.mode) && one.y > -30 && Math.abs(one.x - x) < (fast ? 30 : 22));
      hit.forEach(squash);

      if (hit.some((one) => one.mine)) {
        noise("hammer", .450);
        noise("squash", .400);
      }

      dust(x, 0, hit.length ? 6 : 3);

      if (hit.length) {
        bits.push({ kind: pick(["pop0", "pop0", "pop1", "pop2"]), z: 1, x: x + pico.dir * 26, y: -112, vx: 0, vy: -.15, until: clock + 34 });

        for (let i = 0; i < 5; i++) {
          bits.push({ kind: "star", z: LANE.bad + .200, x, y: -14, vx: between(-1.600, 1.600), vy: between(-2.400, -1), fall: true, until: clock + 34 });
        }
      }
    } else if (pico.mode === "hit" && age > (fast ? 9 : 22)) {
      setPico("guard");
    }
  }

  function tick() {
    clock++;

    while (waiting.length && waiting[0].at <= clock) {
      const { device, share } = waiting.shift();
      addRandom(device, share, true);
    }

    if (!encore && clock >= nextName) {
      // The devices take turns, and each one waits until it has room.
      const device = ["tv", "pc", "phone"][turn % 3];

      if (wild() || hasRoom(device)) {
        addRandom(device);
        turn++;
        nextName = clock + (wild() ? between(40, 80) : between(85, 135));
      } else {
        nextName = clock + 8;
      }
    }

    [...crowd].forEach(moveName);
    movePico();
    bits = bits.filter((bit) => bit.until > clock || world.remove(bit.model) === null);
    posePico();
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

  // ---- The 3D world ----

  const world = new T.Scene();
  world.fog = new T.Fog("#cdeafc", 23, 62);
  const view = makeView(canvas);
  const stage = makeStage(world);
  const gate = stage.internet.root;
  const shapes = makeBits();
  const guard = makePico();
  world.add(guard.root);
  world.add(new T.HemisphereLight("#eaf4ff", "#d9b48f", 1.500));
  const sun = new T.DirectionalLight("#fff0d4", 2.300);
  sun.position.set(7, 13, 12);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { top: 9, bottom: -9, near: 4, far: 40 });
  sun.shadow.normalBias = .040;
  sun.shadow.radius = 3;
  world.add(sun);
  const rim = new T.DirectionalLight("#9fcfff", .700);
  rim.position.set(-9, 6, -8);
  world.add(rim);
  const lamp = new T.PointLight("#ffbe70", 9, 6.500, 1.600);
  const shimmer = new T.PointLight("#c45cff", 5, 3.600, 1.600);
  const marquee = new T.PointLight("#ffb84f", 4, 3.600, 1.700);
  world.add(lamp, shimmer, marquee);

  const across = (x) => (x - place.w / 2) / UNIT;
  const look = { x: 0, y: 0, toX: 0, toY: 0 };

  // The shadows cover only what is in the window, always with the same number of dots for one unit.
  function fitShadow(half) {
    const { shadow } = sun;
    const wide = Math.min(15, Math.ceil(half + 4));

    if (shadow.camera.right !== wide) {
      Object.assign(shadow.camera, { left: -wide, right: wide });
      shadow.camera.updateProjectionMatrix();
      shadow.mapSize.set(Math.round(2048 * wide / 15), 2048);
      shadow.dispose();
      shadow.map = null;
    }
  }

  function arrange() {
    const { width, tall, scale, room, small, door } = place;
    const { camera } = view;
    camera.fov = T.MathUtils.radToDeg(2 * Math.atan(tall / (2 * scale * UNIT * DISTANCE)));
    camera.aspect = width / tall;
    const dots = view.resize(width, tall, scale * UNIT) * scale * UNIT;
    fitShadow(width / scale / UNIT / 2);
    stage.house.root.position.x = across(room);
    lamp.position.set(across(room) + 3.500, 2.050, -.400);
    shimmer.position.set(across(room) + 1.780, 1.500, -1.700);
    // The gate faces the visitor, so that the sky fills the opening.
    gate.scale.setScalar(small ? .800 : 1);
    gate.position.set(across(place.gate), 0, GATE.z);
    gate.rotation.y = -Math.atan2(across(place.gate), DISTANCE) * .800;
    gate.updateMatrixWorld();
    marquee.position.set(across(place.gate) - 1.400, 1.300, .500);
    stage.arrow.root.position.set(across(place.gate) - (small ? 1.750 : 2.500), 0, -1.500);
    stage.arrow.root.scale.setScalar(small ? .700 : 1);
    stage.internet.fit(dots * (small ? .800 : 1));
    stage.arrow.fit(dots * (small ? .700 : 1));
    const open = (place.gate - door) / UNIT - 1.500;
    // The flags must stay below the text.
    const free = (canvas.getBoundingClientRect().bottom - 48 - scene.parentElement.querySelector(".pitch").getBoundingClientRect().bottom) / scale / UNIT;
    stage.castle.root.scale.setScalar(clamp(Math.min(open / 4.900, (free - .800) / 4.050), .620, 1.200));
    stage.castle.root.position.set(across(door) + open / 2 + .150, 0, -2.850);
    stage.castle.root.rotation.y = -.080;
    stage.post.position.set(across(room) + ROOM.width + 1.050, 0, -1.950);
  }

  // The joints move a part of the way to the wanted pose at each step, so every move is smooth.
  const pose = { right: .8, held: 2.1, left: .5, wideR: .2, wideL: .2, lean: 0, turn: 0, swing: 0, bob: 0, tilt: 0, squash: 0, visor: 1 };

  function posePico() {
    const age = clock - pico.at;
    const walking = pico.busy >= clock - 1;
    const stride = pico.stride * Math.PI / 4;
    const quick = wild() ? .550 : .280;
    const to = { right: .750, held: 2.350, left: .620, wideR: .620, wideL: .300, lean: 0, turn: pico.dir * .420, swing: 0, bob: Math.sin(clock * .060) * .012, tilt: .420, squash: Math.sin(clock * .060) * .008, visor: 1 };
    let face = clock % 190 < 7 ? "shut" : "open";
    let mouth = "smile";

    if (walking) {
      to.swing = Math.sin(stride) * .720;
      to.bob = Math.abs(Math.cos(stride)) * .070;
      to.left = .600 - Math.sin(stride) * .300;
      to.lean = .080;
      to.turn = pico.dir * 1.050;
    }

    if (pico.mode === "wind") {
      Object.assign(to, POSES.wind, { turn: pico.dir * 1.050 });
      mouth = "shout";
    } else if (pico.mode === "hit") {
      // The visor falls shut with each hit.
      Object.assign(to, POSES.hit, { turn: pico.dir * 1.220, squash: age < 5 ? -.070 : 0 });
      face = "shut";
      mouth = "shout";
    } else if (pico.greet > clock) {
      Object.assign(to, { left: 1.700, wideL: .600, visor: 1.250 });
    }

    if (pico.y < 0) {
      Object.assign(to, { left: 2.300, wideL: .700, squash: .080, visor: .350 });
      face = "shut";
      mouth = "shout";
    }

    const strike = pico.mode === "hit" ? .620 : quick;
    Object.keys(pose).forEach((name) => {
      pose[name] += (to[name] - pose[name]) * (["right", "held", "lean"].includes(name) ? strike : name === "visor" ? (to.visor ? .120 : .600) : quick);
    });
    pose.swing = to.swing;
    Object.entries(guard.looks).forEach(([name, mesh]) => {
      mesh.visible = name === face || name === mouth;
    });
  }

  function showPico() {
    guard.root.position.set(across(pico.x), -pico.y / UNIT, -.150);
    guard.pose(pose, pico.dir, clock);
  }

  function showFlat(one, age) {
    // It wobbles like a pancake, and shrinks away while the ghost leaves.
    const wobble = Math.exp(-age * .120) * Math.cos(age * .700);
    const left = one.mode === "ghost" ? clamp(1 - age / 26, 0, 1) : 1;
    one.flat.position.set(across(one.x0 ?? one.x), 0, LANE.bad);
    one.flat.scale.set(Math.max(.001, left * (1 + wobble * .350)), Math.max(.001, left * (1 - wobble * .600)), Math.max(.001, left * (1 + wobble * .350)));
    one.flat.visible = left > 0;
  }

  function showName(one) {
    const { model, mode } = one;
    const age = clock - one.since;

    if (mode === "flat") {
      one.x0 = one.x;
      showFlat(one, age);
      return;
    }

    if (mode === "ghost") {
      showFlat(one, age);
      const grown = clamp(age / 22, .050, 1) + age * .0016;
      const { root } = one.ghost;
      // Closer to the camera, so that the roof cannot hide it. It looks as large as before.
      root.position.set(across(one.x), -one.y / UNIT + .100, .350).lerp(view.camera.position, .200);
      // It becomes large for a moment when somebody touches it.
      const boo = Math.max(0, 1 - (clock - (one.boo ?? -99)) / 40);
      root.scale.set(grown, grown * (1 + Math.sin(age * .110) * .050), grown).multiplyScalar(.800 * (1 + Math.sin(boo * Math.PI) * .350));
      root.rotation.set(0, Math.sin(age * .040) * .350, Math.sin(age * .055 + 1.500) * -.140);
      one.ghost.show(age, clamp(age / 10, 0, 1) * clamp((GHOST - age) / 80, 0, 1) * .950);
      return;
    }

    const { root, body } = model;
    const walks = mode === "walk";
    const flies = mode === "fly";
    root.position.set(across(one.x), -one.y / UNIT, one.z);
    one.turn += ((walks ? .800 : flies ? (age < 24 ? 2.700 : .250 + Math.sin(age * .080) * .700) : .250) - one.turn) * .120;
    root.rotation.set(0, one.turn, flies ? Math.sin(age * .080) * .180 : 0);
    const high = mode === "jump" ? 1 + clamp(-one.vy * .050, -.120, .160) : 1;
    root.scale.set(1 + (1 - high) * .420, high, 1 + (1 - high) * .420).multiplyScalar(one.size);
    body.position.y = .200 + (walks ? Math.abs(Math.sin(one.step)) * .070 : 0);
    body.rotation.z = walks ? Math.sin(one.step) * .070 : 0;
    model.left.rotation.x = walks ? Math.sin(one.step) * .850 : flies ? .500 : 0;
    model.right.rotation.x = walks ? -Math.sin(one.step) * .850 : flies ? .300 : 0;
    model.wings.forEach((wing, i) => {
      const side = i ? 1 : -1;
      wing.visible = flies;
      wing.scale.setScalar(clamp(age / 14, .050, 1));
      wing.rotation.set(0, 0, side * Math.sin(age * .550) * .600);
    });
  }

  const spot = new T.Vector3();

  // Where a point of the 3D world is on the page, in CSS pixels.
  function onPage(x, y, z) {
    spot.set(x, y, z).project(view.camera);
    return { x: (spot.x + 1) / 2 * place.width, y: (1 - spot.y) / 2 * place.tall };
  }

  function drawBubble(one) {
    // A name that passes Pico must not cover the face.
    const passing = Math.abs(one.x - pico.x) < 34 && one.mode === "walk";
    const age = clock - one.since;
    const ghost = one.mode === "ghost";
    const high = ghost ? 1.120 : one.mode === "flat" ? 1.700 : 1.180 * one.size;
    const at = onPage(across(one.x), -one.y / UNIT + high, ghost ? .350 : one.z);
    const left = clamp(at.x - one.half, 4, place.width - one.half * 2 - 4);
    const shown = ghost ? clamp(age / 10, 0, 1) * clamp((GHOST - age) / 60, 0, 1) : one.mode === "fly" ? clamp(1 - (age - 26) / 20, 0, 1) : passing || one.size < .400 ? 0 : 1;
    const look = `translate(${Math.round(left)}px, ${Math.round(at.y - 32)}px)`;
    const tip = `${Math.round(at.x - left)}px`;

    // Only what changed, because every change costs the browser some work.
    if (one.look !== look || one.shown !== shown) {
      Object.assign(one.bubble.style, { transform: look, opacity: shown });
      Object.assign(one, { look, shown });
    }

    if (one.tip !== tip) {
      one.bubble.style.setProperty("--tip", tip);
      one.tip = tip;
    }
  }

  // The camera goes around the middle of the scene, to the side and up and down.
  function aim() {
    const { camera } = view;
    const { width, tall, scale, floor } = place;
    look.x += (look.toX - look.x) * .060;
    look.y += (look.toY - look.y) * .060;
    const tilt = TILT + look.y * .070;
    const aside = look.x * .085;
    camera.position.set(Math.sin(aside) * Math.cos(tilt) * DISTANCE, Math.sin(tilt) * DISTANCE, Math.cos(aside) * Math.cos(tilt) * DISTANCE);
    camera.lookAt(0, 0, 0);
    // Moves the picture, so that the ground is at the bottom.
    camera.setViewOffset(width, tall, 0, tall / 2 - floor * scale, width, tall);
    camera.updateMatrixWorld();
  }

  function draw() {
    aim();
    showPico();
    crowd.forEach(showName);
    crowd.forEach(drawBubble);

    for (const bit of bits) {
      if (!bit.model) {
        bit.model = shapes[bit.kind].clone();
        bit.born = clock;
        world.add(bit.model);
      }

      const word = bit.kind.startsWith("pop");
      const size = word ? .750 * Math.min(1, .400 + (clock - bit.born) * .150) : Math.min(1, (bit.until - clock) / 10);
      bit.model.position.set(across(bit.x), -bit.y / UNIT, bit.z);

      // A word comes closer to the camera, so that the roof cannot hide it. It looks as large as before.
      if (word) {
        bit.model.position.lerp(view.camera.position, .250);
      }

      bit.model.scale.set(size * (word ? 1.700 : 1), size * (word ? 1.060 : 1), size);
      bit.model.rotation.set(0, 0, bit.kind === "star" ? clock * .100 : 0);
    }

    const { house, internet, arrow, castle, outside } = stage;
    const flying = crowd.some((one) => one.mode === "fly");
    const since = clock - arrived;
    const bounce = Math.exp(-since * .060) * Math.sin(since * .350) * .060;
    house.show(clock);
    internet.show(clock, flying, bounce);
    internet.board.position.y = 3.040 + bounce;
    arrow.show(clock, flying);
    castle.flags.forEach((flag, i) => {
      flag.rotation.y = Math.sin(clock * .050 + i) * .350;
    });
    outside.show(clock);
    view.draw(world);
    const box = $("says");
    box.classList.toggle("on", clock < says);

    if (clock < says) {
      const at = onPage(across(pico.x), 3.200 - pico.y / UNIT, 0);
      box.style.transform = `translate(${clamp(at.x - saysWide / 2, 6, place.width - saysWide - 6)}px, ${at.y - 44}px)`;
    }
  }

  // ---- Running ----

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = calm.matches;
  let encore = false;
  let chosen = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let owed = 0;
  const STEP = 1000 / 60;

  function loop(now) {
    const passed = now - last;
    // A screen with 60 pictures in a second is never exact. Without this, some steps would come twice or not at all.
    owed = Math.min(owed + (Math.abs(passed - STEP) < 2 ? STEP : passed), STEP * 3);
    last = now;
    const before = clock;

    while (frame && owed >= STEP) {
      owed -= STEP;
      tick();
    }

    // On a faster screen nothing has moved in some of the frames.
    if (clock !== before) {
      draw();
    }

    watchSpeed(now);

    if (frame) {
      frame = requestAnimationFrame(loop);
    }
  }

  // A slow graphics card gets a simpler picture.
  const speed = { start: 0, frames: 0 };
  let easy = true;

  function watchSpeed(now) {
    if (now - speed.start > 2500) {
      const slow = speed.start && now - speed.start < 4000;

      if (slow && speed.frames < 100 && easy) {
        easy = view.ease();
        measure();
      } else if (slow && speed.frames < 30 && !encore && !chosen) {
        // Without a graphics card the page would feel slow. The button still starts the animation.
        paused = true;
        update();
      }

      speed.start = now;
      speed.frames = 0;
    }

    speed.frames++;
  }

  function update() {
    const playing = !paused || encore;
    const run = playing && visible && !document.hidden;

    if (run && !frame) {
      last = performance.now();
      // The time without pictures says nothing about the speed.
      Object.assign(speed, { start: 0, frames: 0 });
      frame = requestAnimationFrame(loop);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    document.documentElement.classList.toggle("halt", paused);
    $("rest").classList.toggle("off", !playing);
    const name = playing ? "Pause the animation" : "Play the animation";
    $("rest").setAttribute("aria-label", name);
    $("rest").title = name;
  }

  // site.js ends its own animations, also when the class "halt" was already there.
  function rest() {
    if (paused) {
      document.dispatchEvent(new Event("rest"));
    }
  }

  function say(text) {
    $("says").textContent = text;
    saysWide = $("says").offsetWidth;
    says = clock + 150;
  }

  function listen() {
    document.querySelectorAll("[data-wave]").forEach((button) => button.addEventListener("click", () => {
      encore = paused;
      wildUntil = clock + 480;
      const amount = place.small ? 9 : 18;
      // Two waves mix. More than two at once would never find room.
      waiting.push(...Array.from({ length: amount }, (_, i) => ({ at: clock + i * 9, device: button.dataset.wave, share: .86 })));
      waiting = waiting.sort((one, other) => one.at - other.at).slice(0, amount * 2);
      update();
      scene.scrollIntoView({ block: "nearest" });
    }));
    $("rest").addEventListener("click", () => {
      paused = !paused || encore;
      chosen = true;
      encore = false;
      update();
      rest();
    });
    $("poke").addEventListener("click", () => {
      encore = paused;
      pico.vy = -4;
      pico.y = -.1;
      say(pick(LINES));
      noise("voice");
      update();
    });

    const beam = new T.Raycaster();
    const sheet = new T.Plane(new T.Vector3(0, 0, 1), 0);
    const point = (event) => {
      const own = canvas.getBoundingClientRect();
      const aim = new T.Vector2((event.clientX - own.left) / own.width * 2 - 1, 1 - (event.clientY - own.top) / own.height * 2);
      beam.setFromCamera(aim, view.camera);
      const at = beam.ray.intersectPlane(sheet, new T.Vector3());
      return { x: at.x * UNIT + place.w / 2, y: -at.y * UNIT };
    };
    // The view follows the mouse a little, which shows the depth.
    addEventListener("pointermove", (event) => {
      if (event.pointerType === "mouse" && !calm.matches) {
        look.toX = event.clientX / innerWidth * 2 - 1;
        look.toY = event.clientY / innerHeight * 2 - 1;
      }
    });
    scene.addEventListener("pointerdown", (event) => {
      const at = point(event);
      const under = (modes) => [...crowd].reverse().find((other) => modes.includes(other.mode) && Math.abs(other.x - at.x) < 20 && at.y < other.y + 2 && at.y > other.y - 46);
      const ghost = under(["ghost"]);
      const one = ghost ? null : under(["walk", "jump"]);

      if (one) {
        one.mine = true;
        noise("voice", 1, one.kind);
      }

      if (ghost) {
        ghost.boo = clock;
        noise("ghost");
      } else if (one && event.pointerType === "mouse") {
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

        if (crowd.includes(one)) {
          setMode(one, "jump");
        }
      }
    };
    addEventListener("pointermove", (event) => {
      // The button can also go up outside the window.
      if (grabbed?.id === event.pointerId && !event.buttons) {
        drop(event);
      } else if (grabbed?.id === event.pointerId) {
        Object.assign(grabbed, point(event));
      }
    });
    ["pointerup", "pointercancel", "blur"].forEach((name) => addEventListener(name, drop));

    new IntersectionObserver((entries) => {
      visible = entries.at(-1).isIntersecting;
      update();
    }).observe(scene);
    document.addEventListener("visibilitychange", update);
    calm.addEventListener("change", () => {
      paused ||= calm.matches;
      encore = false;
      update();
      rest();
    });
    addEventListener("resize", () => {
      if (place.width !== scene.clientWidth) {
        [...crowd].forEach(remove);
        setPico("guard");
      }

      measure();
      draw();
    });
  }

  // The leaves and the clouds are pictures. When nothing moves, the scene must be drawn again once they are there.
  T.DefaultLoadingManager.onLoad = () => {
    if (place && !frame) {
      draw();
    }
  };

  Promise.allSettled(["Dela", "DM Mono"].map((name) => document.fonts.load(`40px "${name}"`))).then(() => {
    document.documentElement.classList.add("playable");
    measure();
    say("I'm Pico. I'm on duty.");
    listen();
    runDevices();
    posePico();
    draw();
    update();

    if (FILM) {
      window.film = { tick, draw, look, put: (x, own) => {
        crowd.forEach(remove);
        addName("pc", "ad", "test.example");
        Object.assign(crowd[0], { x, y: 0, vy: 0, size: 1, mode: "walk" });
        pico.x = own;
        nextName = clock + 9999;
      }, state: () => ({ clock, crowd: crowd.map(({ kind, mode, x }) => [kind, mode, Math.round(x)]), waiting: waiting.length, flats: world.children.length, out: counts.out, playing: Boolean(frame), pico: pico.mode, px: Math.round(pico.x), door: place.door, gate: place.gate }) };
    }
  });
})();
