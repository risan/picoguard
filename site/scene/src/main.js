import * as T from "three";
import { makeBits, makeCreature, makePico } from "./actors.js";
import { GATE, ROOM, makeStage } from "./stage.js";
import { makeView } from "./view.js";

// Pico at work, in 3D. The rules count in game pixels: 40 of them are one unit of the 3D world. The names come out of the devices and walk to
// the internet. Pico squashes the bad ones with a squeaky hammer, collects them while they are
// dizzy, and drops them in the bin, which leads to 0.0.0.0.
(() => {
  const $ = (id) => document.getElementById(id);
  const scene = $("scene");
  const canvas = $("game");
  const names = $("names");
  const shaft = document.querySelector(".shaft");
  const UNIT = 40;
  const DISTANCE = 17;
  const TILT = .235;
  const LANE = { good: -.780, bad: .180 };
  const DEVICE = { tv: { y: -62, z: -2.300 }, phone: { y: -50, z: -1.700 }, laptop: { y: -44, z: -1.750 } };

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
    const scale = small ? 1.080 : 2;
    const above = 90;
    const tall = scene.clientHeight + (shaft.offsetWidth ? shaft.offsetHeight - 20 : 0);
    const w = Math.ceil(width / scale);
    const h = Math.ceil((tall + above) / scale);
    const floor = Math.round((above + scene.clientHeight - 48) / scale);
    const gutter = parseFloat(getComputedStyle(scene.parentElement.querySelector(".pitch")).paddingLeft) / scale;
    const room = small ? -88 : Math.round(Math.max(34, gutter));
    place = {
      width, w, h, scale, small, floor, room, tall: tall + above, door: room + ROOM.width * UNIT, deep: shaft.offsetWidth ? h - 48 : 0,
      devices: { tv: room + 71, phone: room + 146, laptop: room + 198 },
      bin: small ? Math.round(w * .640) : Math.round(w / 2 + 62),
      gate: Math.round(w - (small ? 44 : Math.max(76, gutter + 40))),
    };
    canvas.style.width = `${width}px`;
    canvas.style.height = `${place.tall}px`;
    canvas.style.top = names.style.top = `${-above}px`;

    place.sentry = Math.round((place.bin + place.gate) / 2 - 8);
    place.post = Math.round((place.door + place.bin) / 2) + (small ? -2 : 16);
    pico.x = place.post;
    arrange();
  }

  // ---- The names ----

  function addName(device, kind, name) {
    const bubble = document.createElement("span");
    const bad = kind !== "page" && kind !== "globe";
    bubble.className = "name";
    bubble.textContent = name;
    names.append(bubble);
    const model = makeCreature(kind);
    world.add(model.root);
    crowd.push({ kind, bad, bubble, model, turn: .4, z: DEVICE[device].z, flat: 1, half: bubble.offsetWidth / 2, x: place.devices[device], y: DEVICE[device].y, vx: 1, vy: -2.200, mode: "jump",
      pace: between(.85, 1.500), step: between(0, 6), since: clock });
    bits.push({ kind: "star", z: DEVICE[device].z + .300, x: place.devices[device], y: DEVICE[device].y, vx: 0, vy: -.5, until: clock + 16 });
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
    count("out");
  }

  function remove(one) {
    one.bubble.remove();
    world.remove(one.model.root);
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

    if (one.mode === "sink") {
      one.z += (1.950 - one.z) * .200;
    } else if (one.mode === "thrown") {
      one.z += (BIN - one.z) * .080;
    } else if (one.mode !== "held" && one.mode !== "through") {
      const lane = one.dizzy ? .420 : one.bad ? LANE.bad : LANE.good;
      one.z += (lane - one.z) * (one.mode === "jump" ? .050 : .030);
    }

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
      // The one below the hammer is too scared to walk on.
      const scared = pico.target === one && pico.mode === "wind";
      one.x += one.x < stop && !scared ? pace * (place.small ? .8 : 1) : 0;
      one.step += pace * .22;

      if (!one.bad && one.x > place.gate) {
        count("in");
        setMode(one, "through");
      } else if (!one.bad && Math.abs(one.x - pico.x) < 34 && pico.mode === "guard") {
        pico.greet = clock + 24;
      }
    } else if (one.mode === "through") {
      one.x += -Math.sin(GATE.turn) * .8;
      one.z -= Math.cos(GATE.turn) * .020;
      one.step += .2;

      if (age > 90) {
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
        dust(place.bin, -44, 3, BIN);

        if (place.deep) {
          one.x = place.bin;
          one.y = 20;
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
        dust(one.x, one.y, 5, 1.950);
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
    // Pico hurries during a wave, and also while many are lying around.
    const fast = wild() || encore || crowd.filter((one) => one.dizzy).length > 4;
    const bad = crowd.filter((one) => one.bad && one.mode === "walk" && one !== grabbed?.one && one.x > place.door + (place.small ? 16 : 30));
    const dizzy = crowd.filter((one) => one.mode === "dizzy" && one !== grabbed?.one);
    pico.vy += .3;
    pico.y = Math.min(0, pico.y + pico.vy);

    if (pico.mode === "guard") {
      // The one closest to the gate comes first.
      const target = bad.reduce((best, one) => (!best || one.x > best.x ? one : best), null);
      const coming = crowd.some((one) => one.bad && !one.dizzy);
      const full = encore && !coming ? 1 : coming && fast ? 6 : place.small ? 2 : 3;

      if (target) {
        const side = pico.x >= target.x ? 1 : -1;
        const spot = clamp(target.x + side * REACH + (fast ? 8 : 5), place.door + 24, place.gate - 24);
        const near = Math.abs(Math.abs(pico.x - target.x) - REACH) < 13;

        if (near || walkTo(spot, fast ? 3 : 1.300)) {
          pico.dir = target.x < pico.x ? -1 : 1;

          if (near) {
            pico.target = target;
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
        bits.push({ kind: pick(["pop0", "pop0", "pop1", "pop2"]), z: 1, x: x + pico.dir * 26, y: -112, vx: 0, vy: -.15, until: clock + 38 });

        for (let i = 0; i < 4; i++) {
          bits.push({ kind: "star", z: LANE.bad + .200, x, y: -14, vx: between(-1.600, 1.600), vy: between(-2.400, -1), fall: true, until: clock + 34 });
        }
      }
    } else if (pico.mode === "hit" && age > (fast ? 9 : 22)) {
      setPico("guard");
    } else if (pico.mode === "collect") {
      // Pico stays with the chosen one, or two at the same distance would make Pico walk to and fro.
      if (!dizzy.includes(pico.next)) {
        pico.next = dizzy.reduce((best, one) => (!best || Math.abs(one.x - pico.x) < Math.abs(best.x - pico.x) ? one : best), null);
      }

      const { next } = pico;

      if (!next || pico.load.length >= 3) {
        setPico(pico.load.length ? "carry" : "guard");
      } else if (walkTo(next.x + (pico.x > next.x ? 1 : -1) * 20, fast ? 2.600 : 1.100)) {
        pico.dir = next.x < pico.x ? -1 : 1;
        setMode(next, "held");
        pico.load.push(next);
        setPico("pick");
      }
    } else if (pico.mode === "pick" && age > (fast ? 7 : 16)) {
      setPico("collect");
    } else if (pico.mode === "carry") {
      if (walkTo(place.bin - 52, fast ? 3 : 1)) {
        pico.dir = 1;
        setPico("toss");
      }
    } else if (pico.mode === "toss") {
      lid = clock + 12;

      if (age === (fast ? 6 : 14) && pico.load.length) {
        const one = pico.load.pop();
        setMode(one, "thrown");
        one.x = pico.x + 24;
        one.y = -44 - pico.load.length * 10;
        one.vy = -3.300;
        one.vx = (place.bin - one.x) / 48;
      } else if (age > (fast ? 13 : 34)) {
        setPico(pico.load.length ? "toss" : "guard");
      }
    }

    pico.load.forEach((one, i) => {
      const lift = pico.mode === "pick" && one === pico.load[pico.load.length - 1] ? Math.min(1, age / 14) : 1;
      one.x += (pico.x + pico.dir * (31 + Math.sin(clock * .12 + i) * i * 1.200) - one.x) * (lift < 1 ? .2 : .6);
      one.y += (-24 - i * 31 - one.y) * (lift < 1 ? .2 : .6);
      one.z += (.250 - one.z) * .200;
    });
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

  const BIN = .780;
  const world = new T.Scene();
  world.fog = new T.Fog("#ffc6cf", 20, 40);
  const view = makeView(canvas);
  const stage = makeStage(world);
  const shapes = makeBits();
  const guard = makePico();
  world.add(guard.root);
  world.add(new T.HemisphereLight("#fff1f4", "#e9a0b4", 1.350));
  const sun = new T.DirectionalLight("#fff0d8", 1.950);
  sun.position.set(7, 13, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 9, bottom: -9, near: 4, far: 40 });
  sun.shadow.normalBias = .040;
  world.add(sun);
  const lamp = new T.PointLight("#ffbe70", 9, 6.500, 1.600);
  const shimmer = new T.PointLight("#c45cff", 5, 3.600, 1.600);
  const marquee = new T.PointLight("#ffb84f", 9, 5.500, 1.700);
  world.add(lamp, shimmer, marquee);

  const across = (x) => (x - place.w / 2) / UNIT;
  const look = { x: 0, y: 0, toX: 0, toY: 0 };

  function arrange() {
    const { width, tall, scale, floor, room, gate, bin, sentry, small } = place;
    const { camera } = view;
    const dense = scale * UNIT;
    camera.fov = T.MathUtils.radToDeg(2 * Math.atan(tall / (2 * dense * DISTANCE)));
    camera.aspect = width / tall;
    // Moves the picture down, so that the ground is at the bottom, without tilting the houses.
    camera.setViewOffset(width, tall, 0, tall / 2 - floor * scale, width, tall);
    view.resize(width, tall, small ? 1 : 1.300);
    stage.house.root.position.x = across(room);
    lamp.position.set(across(room) + 3.600, 2.050, -.400);
    shimmer.position.set(across(room) + 1.780, 1.500, -1.700);
    stage.gate.root.position.set(across(gate) - Math.sin(GATE.turn) * GATE.away, 0, LANE.good - Math.cos(GATE.turn) * GATE.away);
    marquee.position.set(across(gate) - .500, 2.400, .600);
    stage.bin.root.position.set(across(bin), 0, BIN);
    stage.sentry.position.set(across(sentry), 0, -2.150);
    stage.sentry.rotation.y = -.180;
    stage.sentry.visible = stage.lantern.visible = !small;
    stage.lantern.position.set(across(bin) - .300, 0, -2.300);
    stage.post.position.set(across(room) + ROOM.width + 1.350, 0, -2.050);
  }

  // The joints move a part of the way to the wanted pose at each step, so every move is smooth.
  const pose = { right: .8, held: 2.1, left: .1, wideR: .2, wideL: .2, lean: 0, turn: 0, swing: 0, bob: 0, tilt: 0, squash: 0 };

  function posePico() {
    const age = clock - pico.at;
    const walking = pico.busy >= clock - 1;
    const stride = pico.stride * Math.PI / 4;
    const quick = wild() ? .550 : .280;
    const loaded = pico.load.length > 0 || ["pick", "toss"].includes(pico.mode);
    const to = { right: .750, held: 2.350, left: .060, wideR: .620, wideL: .240, lean: 0, turn: pico.dir * .420, swing: 0, bob: Math.sin(clock * .060) * .012, tilt: .420, squash: Math.sin(clock * .060) * .008 };
    let face = clock % 190 < 7 ? "shut" : "open";
    let mouth = "smile";

    if (walking) {
      to.swing = Math.sin(stride) * .720;
      to.bob = Math.abs(Math.cos(stride)) * .070;
      to.left = -Math.sin(stride) * .600;
      to.lean = .080;
      to.turn = pico.dir * 1.050;
    }

    if (pico.mode === "wind") {
      Object.assign(to, { tilt: .100, right: 2.750, held: .900, left: .700, lean: -.180, turn: pico.dir * 1.050, squash: -.040 });
      mouth = "shout";
    } else if (pico.mode === "hit") {
      Object.assign(to, { tilt: 0, right: 1.300, held: -.420, left: -.500, lean: .420, turn: pico.dir * 1.220, squash: age < 5 ? -.070 : 0, wideR: .050 });
      face = "shut";
      mouth = "shout";
    } else if (pico.mode === "pick") {
      Object.assign(to, { right: .900, left: .900, wideR: 0, wideL: 0, lean: .550, turn: pico.dir * 1.100, squash: -.120 });
    } else if (pico.mode === "toss") {
      const up = age > (wild() || encore ? 4 : 12);
      Object.assign(to, { right: up ? 2.500 : 1.250, left: up ? 2.500 : 1.250, wideR: 0, wideL: 0, lean: up ? .100 : -.120, turn: pico.dir * 1.050 });
      mouth = "shout";
    } else if (loaded) {
      Object.assign(to, { right: 1.350 + to.swing * .080, left: 1.350 - to.swing * .080, wideR: -.080, wideL: -.080, lean: -.120 });
    } else if (pico.greet > clock) {
      Object.assign(to, { left: 2.550, wideL: .550 });
      mouth = "shout";
    }

    if (pico.y < 0) {
      Object.assign(to, { left: 2.300, wideL: .700, squash: .080 });
      face = "shut";
      mouth = "shout";
    }

    const strike = pico.mode === "hit" ? .620 : quick;
    Object.keys(pose).forEach((name) => {
      pose[name] += (to[name] - pose[name]) * (["right", "held", "lean"].includes(name) ? strike : quick);
    });
    pose.swing = to.swing;
    guard.hammer.visible = !loaded;
    guard.spare.visible = loaded;
    Object.entries(guard.looks).forEach(([name, mesh]) => {
      mesh.visible = name === face || name === mouth;
    });
  }

  const turnBy = new T.Quaternion();
  const part = new T.Quaternion();
  const angle = new T.Euler();

  function showPico() {
    guard.root.position.set(across(pico.x), -pico.y / UNIT, -.150);
    guard.root.rotation.y = pose.turn;
    guard.body.position.y = pose.bob;
    guard.body.scale.set(1 - pose.squash * .600, 1 + pose.squash, 1 - pose.squash * .600);
    guard.torso.rotation.x = pose.lean;
    guard.head.rotation.x = -pose.lean * .600;
    guard.head.rotation.y = -pose.turn * .280;
    guard.hat.rotation.z = Math.sin(clock * .060 - .800) * .012 - pose.swing * .030;
    guard.legs[0].rotation.x = -pose.swing;
    guard.legs[1].rotation.x = pose.swing;
    // The hammer is always in the hand that is closer to the visitor.
    const side = pico.dir < 0 ? 1 : -1;
    const [own, other] = side > 0 ? [guard.arms[1], guard.arms[0]] : guard.arms;
    own.arm.rotation.x = -pose.right;
    other.arm.rotation.x = -pose.left;
    own.spread.rotation.z = side * pose.wideR;
    other.spread.rotation.z = -side * pose.wideL;

    if (guard.hammer.parent !== own.arm) {
      own.arm.add(guard.hammer);
    }

    turnBy.setFromEuler(angle.set(0, 0, side * pose.wideR)).multiply(part.setFromEuler(angle.set(-pose.right, 0, 0))).invert();
    guard.hammer.quaternion.copy(turnBy.multiply(part.setFromEuler(angle.set(0, 0, -side * pose.tilt))).multiply(part.setFromEuler(angle.set(-pose.right - pose.held, 0, 0))));
  }

  function showName(one) {
    const { model, mode } = one;
    const age = clock - one.since;
    const { root, body } = model;
    const walks = mode === "walk" || mode === "through";
    root.position.set(across(one.x), -one.y / UNIT, one.z);
    const turn = mode === "through" ? Math.PI + GATE.turn : one.dizzy ? Math.sin(clock * .050 + one.step) * .400 : walks ? .800 : .250;
    one.turn += (turn - one.turn) * .120;
    root.rotation.set(0, one.turn, 0);
    let high = 1;

    if (mode === "flat") {
      high = age < 15 ? .160 : .160 + (age - 15) * .100;
    } else if (mode === "jump") {
      high = 1 + clamp(-one.vy * .050, -.120, .160);
    } else if (one.dizzy) {
      high = 1 + Math.sin(clock * .090 + one.step) * .030;
    }

    root.scale.set(1 + (1 - high) * .420, high, 1 + (1 - high) * .420);
    body.position.y = .200 + (walks ? Math.abs(Math.sin(one.step)) * .070 : 0);
    body.rotation.z = walks ? Math.sin(one.step) * .070 : one.dizzy ? Math.sin(clock * .060 + one.step) * .130 : 0;
    model.left.rotation.x = walks ? Math.sin(one.step) * .850 : 0;
    model.right.rotation.x = walks ? -Math.sin(one.step) * .850 : 0;

    if (mode === "thrown" || mode === "sink") {
      root.rotation.z = -age * .110;
    }

    const dizzy = one.dizzy || mode === "flat";
    model.open.visible = !dizzy;
    model.dizzy.visible = dizzy;
    model.swirls.forEach((swirl) => {
      swirl.rotation.z = -clock * .070;
    });
    model.halo.visible = Boolean(one.dizzy) && mode !== "sink" && mode !== "thrown";
    model.halo.rotation.y = clock * .060;
    model.halo.children.forEach((star) => {
      star.rotation.y = -clock * .060 - one.turn;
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
    const shown = ["walk", "jump", "flat"].includes(one.mode) && !one.dizzy && !passing;
    const at = onPage(across(one.x), -one.y / UNIT + (one.mode === "flat" ? 1.700 : 1.180), one.z);
    const left = clamp(at.x - one.half, 4, place.width - one.half * 2 - 4);
    one.bubble.style.transform = `translate(${Math.round(left)}px, ${Math.round(at.y - 32)}px)`;
    one.bubble.style.setProperty("--tip", `${Math.round(at.x - left)}px`);
    one.bubble.style.opacity = shown ? 1 : 0;
  }

  function draw() {
    const { camera } = view;
    look.x += (look.toX - look.x) * .060;
    look.y += (look.toY - look.y) * .060;
    camera.position.set(look.x * 1.300, Math.sin(TILT + look.y * .050) * DISTANCE, Math.cos(TILT + look.y * .050) * DISTANCE);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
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
      const size = word ? Math.min(1, .400 + (clock - bit.born) * .150) : Math.min(1, (bit.until - clock) / 10);
      bit.model.position.set(across(bit.x), -bit.y / UNIT, bit.z);
      bit.model.scale.set(size * (word ? 1.700 : 1), size * (word ? 1.060 : 1), size);
      bit.model.rotation.set(0, 0, bit.kind === "star" ? clock * .100 : 0);
    }

    const open = lid > clock;
    const { bin, house, gate, outside } = stage;
    bin.lid.rotation.z += ((open ? -1.250 : 0) - bin.lid.rotation.z) * .300;
    bin.root.rotation.z = shake > clock ? Math.sin(clock * 1.300) * .050 : 0;
    house.show(clock);
    gate.show(clock, boom / 3, boom > 1);
    outside.clouds.forEach((cloud, i) => {
      cloud.position.x = (((i * 9 + clock * .0016 * (1 + i % 2)) + 16) % 36) - 18;
    });
    view.draw(world);
    const box = $("says");
    box.classList.toggle("on", clock < says);

    if (clock < says) {
      const at = onPage(across(pico.x), 3.200 - pico.y / UNIT, 0);
      box.style.transform = `translate(${clamp(at.x - box.offsetWidth / 2, 6, place.width - box.offsetWidth - 6)}px, ${at.y - 44}px)`;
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
        [...crowd].forEach(remove);
        pico.load = [];
        setPico("guard");
      }

      measure();
      draw();
    });
  }

  Promise.all(["Dela", "DM Mono"].map((name) => document.fonts.load(`40px "${name}"`))).then(() => {
    document.documentElement.classList.add("playable");
    measure();
    say("I'm Pico. I'm on duty.");
    listen();
    posePico();
    draw();
    update();

    if (FILM) {
      window.film = { tick, draw, look, info: view.info, state: () => ({ clock, crowd: crowd.map(({ kind, mode, x }) => [kind, mode, Math.round(x)]), pico: pico.mode, px: Math.round(pico.x), door: place.door, bin: place.bin, gate: place.gate, load: pico.load.length }) };
    }
  });
})();
