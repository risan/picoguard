import * as T from "three";
import { DISPLAY, group, panel, picture, sculpt, star } from "./kit.js";

const PI = Math.PI;
const SKIN = "#ffd2b0";
const NAVY = "#27306b";
const RED = "#dc2640";
const GOLD = "#ffc93f";
const DARK = "#2a0f2b";

// The depth of a round shape at a point on its front, so that a face sits on it.
const front = (rx, ry, rz) => (x, y) => rz * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2 - (y / ry) ** 2));

function hammer() {
  const made = group();
  const p = sculpt();
  p.rod(.040, .046, .620, GOLD, 0, -.300, 0).rod(.058, .058, .240, "#3b7fd9", 0, -.080, 0).ball(.066, .050, .066, "#2c5fb0", 0, .050, 0);
  p.rod(.200, .200, .240, GOLD, 0, -.700, 0, PI / 2);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      p.rod(i % 2 ? .195 : .240, i % 2 ? .240 : .195, .058, i % 2 ? "#ff4a5c" : RED, 0, -.700, side * (.145 + i * .056), PI / 2);
    }

    p.rod(.235, .235, .060, "#ffe07a", 0, -.700, side * .380, PI / 2);
    p.cut(star(.140), .020, RED, 0, -.700, side > 0 ? .405 : -.425);
  }

  for (const side of [-1, 1]) {
    p.cut(star(.110), .012, "#fff", side * .200, -.700, 0, 0, side * PI / 2, 0);
  }

  p.done(made);
  return made;
}

export function makePico() {
  const root = group();
  const body = group(root);
  const joints = { root, body, legs: [] };

  for (const side of [-1, 1]) {
    const leg = group(body, side * .180, .680, 0);
    const p = sculpt().rod(.165, .145, .420, NAVY, 0, -.200, 0).box(.030, .400, .070, 0, RED, side * .150, -.200, 0);
    p.rod(.155, .165, .160, "#1c1424", 0, -.460, 0).ball(.175, .125, .260, "#1c1424", 0, -.560, .060).box(.330, .050, .460, .020, "#3a2a40", 0, -.655, .060);
    p.done(leg);
    joints.legs.push(leg);
  }

  const torso = joints.torso = group(body, 0, .600, 0);
  const coat = sculpt().spin([[0, 0], [.470, 0], [.480, .050], [.430, .220], [.385, .420], [.395, .600], [.330, .740], [.180, .820], [0, .820]], RED);
  coat.spin([[.478, -.012], [.492, .016], [.482, .062], [.468, .062]], "#fff6e4");
  coat.rod(.235, .275, .120, NAVY, 0, .800, 0).ring(.240, .018, PI * 2, GOLD, 0, .850, 0, PI / 2);
  coat.box(.026, .700, .030, 0, "#fff6e4", 0, .370, .405, -.080);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      coat.ball(.042, .042, .028, GOLD, side * (.150 - i * .010), .640 - i * .160, .360 + i * .020);
    }

    coat.box(.120, .040, .040, .010, GOLD, side * .240, .180, .395, 0, side * .500, 0);
    coat.box(.200, .050, .260, .020, NAVY, side * .400, .720, 0, 0, 0, side * -.350);

    for (let i = 0; i < 5; i++) {
      coat.rod(.018, .022, .090, GOLD, side * .500, .655, -.110 + i * .055, 0, 0, side * .200);
    }
  }

  coat.done(torso);

  joints.arms = [-1, 1].map((side) => {
    const spread = group(torso, side * .430, .630, 0);
    const arm = group(spread);
    const p = sculpt().ball(.145, .140, .145, RED, 0, 0, 0).rod(.135, .120, .360, RED, 0, -.190, 0).rod(.140, .140, .110, NAVY, 0, -.390, 0).ring(.140, .015, PI * 2, GOLD, 0, -.335, 0, PI / 2);
    p.ball(.110, .120, .110, SKIN, 0, -.500, 0).ball(.045, .070, .045, SKIN, side * -.080, -.480, .070);
    p.done(arm);
    return { spread, arm };
  });
  joints.hammer = hammer();
  joints.hammer.position.set(0, -.510, 0);
  joints.spare = hammer();
  joints.spare.position.set(.320, .050, -.430);
  joints.spare.rotation.set(PI, 0, .600);
  torso.add(joints.spare);

  const head = joints.head = group(torso, 0, .860, 0);
  const face = group(head, 0, .360, 0);
  const at = front(.520, .440, .460);
  const skull = sculpt().ball(.520, .440, .460, SKIN, 0, 0, 0).ball(.075, .095, .060, "#ffbf9c", -.515, -.030, 0).ball(.075, .095, .060, "#ffbf9c", .515, -.030, 0);
  skull.ball(.040, .032, .034, "#ffb595", 0, -.075, at(0, -.075));

  for (const side of [-1, 1]) {
    skull.ball(.080, .046, .022, "#ff9aa0", side * .300, -.120, at(.300, -.120) - .004, 0, side * .650, 0);
  }

  skull.ring(.492, .023, PI, GOLD, 0, .060, .130, 0, 0, PI, 1, .960, 1).box(.090, .060, .050, .010, "#ffe07a", 0, -.412, .170);
  skull.done(face).receiveShadow = false;

  const looks = joints.looks = {};
  const look = (name, draw) => {
    const p = sculpt();
    draw(p);
    looks[name] = p.done(face);
    looks[name].castShadow = false;
  };
  look("open", (p) => [-1, 1].forEach((side) => {
    p.ball(.062, .096, .034, DARK, side * .180, -.010, at(.180, -.010)).ball(.024, .030, .016, "#fff", side * .180 - .020, .030, at(.180, .030) + .028).ball(.012, .014, .012, "#fff", side * .180 + .024, -.046, at(.180, -.046) + .030);
    p.box(.130, .030, .030, .010, DARK, side * .190, .130, at(.190, .130) + .012, 0, 0, side * -.120);
  }));
  look("shut", (p) => [-1, 1].forEach((side) => p.ring(.066, .017, PI, DARK, side * .180, -.020, at(.180, 0) + .012, 0, side * .300, 0)));
  look("smile", (p) => p.ring(.072, .015, PI * .800, "#8c2a3c", 0, -.130, at(0, -.180) + .012, .300, 0, PI * 1.100));
  look("shout", (p) => p.ball(.088, .080, .030, "#7a1630", 0, -.200, at(0, -.200)).ball(.052, .034, .020, "#ff7a86", 0, -.236, at(0, -.236) + .020));

  const hat = joints.hat = group(head, 0, .480, 0);
  const fur = sculpt().ball(.545, .780, .505, "#26091c", 0, .600, 0);
  const tones = ["#2f0a24", "#3a1230", "#1d0616", "#48203f"];

  // Rows of tufts that hang down, each one a little different.
  for (let row = 0; row < 15; row++) {
    const y = -.600 + row * .096;
    const wide = Math.sqrt(Math.max(.020, 1 - (y / .780) ** 2));
    const amount = Math.round(7 + wide * 19);
    // The tufts follow the round top, and hang a little outward at the bottom.
    const slant = Math.min(1.100, Math.max(-.100, Math.atan2(y, .780 * wide)));

    for (let i = 0; i < amount; i++) {
      const turn = (i + (row % 2) / 2 + Math.sin(i * 7.300 + row) * .200) / amount * PI * 2;
      fur.cone(.060, .300 + Math.sin(i * 3.100 + row * 5) * .040, 4, tones[(i * 5 + row * 3) % 4], Math.sin(turn) * .535 * wide, .600 + y - .050, Math.cos(turn) * .495 * wide, PI + slant * Math.cos(turn), 0, -slant * Math.sin(turn));
    }
  }

  fur.done(hat);
  const plume = sculpt();

  plume.ball(.110, .330, .110, "#7cc0f5", .640, .420, .060, 0, 0, -.080);

  for (let i = 0; i < 16; i++) {
    const turn = i * 2.400;
    plume.cone(.055, .200, 5, ["#a9d8fc", "#8ccbf8", "#6fb6f0"][i % 3], .650 + Math.sin(turn) * .085, .190 + i * .032, .060 + Math.cos(turn) * .085, Math.cos(turn) * .450, 0, -Math.sin(turn) * .450);
  }

  plume.ball(.060, .050, .060, GOLD, .580, .080, .040).done(hat);
  return joints;
}

// ---- The names ----

const label = (text, ink, paper, w = 128, h = 60) => picture(w, h, (pen) => {
  pen.fillStyle = paper;
  pen.fillRect(0, 0, w, h);
  pen.fillStyle = ink;
  pen.font = `${h * .700}px ${DISPLAY}`;
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.fillText(text, w / 2, h * .540, w * .900);
});

const swirl = () => picture(64, 64, (pen) => {
  pen.fillStyle = "#fff";
  pen.arc(32, 32, 30, 0, 7);
  pen.fill();
  pen.lineWidth = 6;
  pen.strokeStyle = DARK;
  pen.beginPath();

  for (let i = 0; i < 60; i++) {
    pen.lineTo(32 + Math.cos(i * .240) * i * .420, 32 + Math.sin(i * .240) * i * .420);
  }

  pen.stroke();
});

function eyes(p, y, z, apart, { angry = false, size = .095 } = {}) {
  for (const side of [-1, 1]) {
    if (angry) {
      p.ball(size, size * 1.050, .050, "#fff", side * apart, y, z).ball(size * .460, size * .560, .030, DARK, side * apart * .860, y - .010, z + .040);
      p.box(size * 2.200, .042, .040, .010, DARK, side * apart, y + size * .950, z + .040, 0, 0, side * .420);
    } else {
      p.ball(size * .520, size * .800, .030, DARK, side * apart, y, z).ball(.016, .020, .012, "#fff", side * apart - .012, y + .028, z + .026);
      p.ball(size * .620, size * .340, .014, "#ff9aa8", side * (apart + .110), y - .110, z);
    }
  }
}

const KINDS = {
  ad(p, extra) {
    p.box(.800, .640, .500, .070, RED, 0, .340, 0).box(.830, .080, .530, .030, "#a8152f", 0, .060, 0);

    for (let i = 0; i < 9; i++) {
      p.cone(.095, .260 + (i % 2) * .070, 5, i % 2 ? "#ffe07a" : GOLD, -.340 + i * .085, .740, i % 2 ? .120 : -.080, 0, 0, (4 - i) * .070);
    }

    p.box(.740, .060, .460, .020, "#ffe9a8", 0, .650, 0);
    extra.panels.push([.620, .250, label("WIN!", RED, "#fff6e4"), 0, .220, .256]);
    return { y: .480, z: .250, apart: .170, angry: true };
  },
  spy(p, extra, open) {
    const COAT = "#b57a43";
    p.spin([[0, 0], [.400, 0], [.410, .040], [.330, .300], [.260, .430], [0, .440]], COAT).box(.030, .400, .030, 0, "#7d4d24", 0, .200, .350, -.300);
    p.spin([[.345, .190], [.372, .190], [.358, .250], [.334, .250]], "#7d4d24").box(.110, .090, .030, .010, GOLD, .050, .220, .368);

    for (const side of [-1, 1]) {
      p.box(.200, .180, .040, .010, "#cf9258", side * .150, .440, .220, -.500, side * .400, side * .500).ball(.026, .026, .020, DARK, side * .100, .110, .395).ball(.026, .026, .020, DARK, side * .090, .310, .310);
    }

    p.ball(.290, .280, .280, "#fffaf2", 0, .620, 0);
    open.ball(.160, .160, .060, "#3b8fe0", 0, .620, .250).ball(.085, .085, .040, DARK, 0, .620, .292).ball(.034, .034, .020, "#fff", -.050, .670, .320);
    p.rod(.430, .450, .045, "#6b3f1e", 0, .800, 0, .080).spin([[0, .260], [.200, .250], [.250, .180], [.270, 0]], "#8a5529", 0, .810, 0, .080).rod(.274, .280, .070, RED, 0, .860, .004, .080);
    return { y: .620, z: .300, single: true };
  },
  germ(p, extra, open) {
    p.ball(.360, .350, .340, "#63b944", 0, .400, 0);
    const spot = new T.Vector3();
    const up = new T.Vector3(0, 1, 0);

    for (let i = 0; i < 22; i++) {
      const y = 1 - (i + .500) / 11;
      const turn = i * 2.400;
      const wide = Math.sqrt(1 - y * y);
      spot.set(Math.cos(turn) * wide, y, Math.sin(turn) * wide);

      if (spot.z < .620) {
        const { x: rx, y: ry, z: rz } = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(up, spot));
        p.rod(.026, .050, .180, "#4b9a33", spot.x * .410, .400 + spot.y * .400, spot.z * .390, rx, ry, rz).ball(.062, .062, .062, "#b6ea5a", spot.x * .510, .400 + spot.y * .500, spot.z * .480);
      }
    }

    p.ball(.070, .050, .020, "#4b9a33", .210, .560, .260).ball(.050, .040, .020, "#4b9a33", -.230, .260, .240);
    p.ball(.120, .060, .030, "#28481c", 0, .230, .305).cone(.026, .060, 4, "#fff", -.050, .250, .335, PI).cone(.026, .060, 4, "#fff", .050, .250, .335, PI);
    return { y: .440, z: .310, apart: .130, angry: true };
  },
  page(p) {
    p.box(.840, .680, .240, .070, "#f7fcff", 0, .360, 0).box(.846, .160, .250, .060, "#4fa8ee", 0, .640, 0).box(.380, .070, .020, .010, "#fff", .130, .640, .122);
    ["#ff6b76", GOLD, "#7ddb7a"].forEach((color, i) => p.ball(.027, .027, .014, color, -.330 + i * .080, .640, .124));
    p.box(.560, .034, .012, 0, "#cfe6f7", 0, .110, .120).box(.360, .034, .012, 0, "#cfe6f7", -.100, .050, .120).ring(.060, .015, PI, DARK, 0, .300, .124, 0, 0, PI);
    return { y: .390, z: .118, apart: .170 };
  },
  globe(p) {
    p.ball(.400, .400, .390, "#4aa9f0", 0, .420, 0);
    [[-.240, .620, .220, .150, .090], [-.310, .300, .150, .090, .130], [.260, .660, .160, .140, .080], [.330, .260, .140, .090, .100], [.020, .800, .020, .170, .050], [.050, .060, .100, .130, .050]].forEach(([x, y, z, w, h]) => {
      const out = new T.Vector3(x, y - .420, z).normalize();
      p.ball(w, h, .060, "#6fd07c", out.x * .372, .420 + out.y * .372, out.z * .362, -Math.asin(out.y), Math.atan2(out.x, out.z), 0);
    });
    p.ring(.070, .016, PI, DARK, 0, .350, .392, 0, 0, PI);
    return { y: .440, z: .378, apart: .140 };
  },
  mask(p) {
    p.box(.840, .680, .240, .070, "#f1e9f6", 0, .360, 0).box(.846, .160, .250, .060, "#8b5fc7", 0, .640, 0);
    ["#ff6b76", GOLD, "#7ddb7a"].forEach((color, i) => p.ball(.027, .027, .014, color, -.330 + i * .080, .640, .124));

    for (const side of [-1, 1]) {
      p.ring(.130, .026, PI * 2, DARK, side * .160, .430, .150).ball(.120, .048, .040, "#4a2413", side * .100, .210, .150, 0, 0, side * -.300).cone(.036, .110, 5, "#4a2413", side * .230, .245, .150, 0, 0, side * -1.100);
    }

    p.box(.080, .026, .030, 0, DARK, 0, .440, .150).ball(.075, .100, .090, "#ffb595", 0, .320, .160);
    return { y: .430, z: .118, apart: .160, angry: true, size: .080 };
  },
};

const moulds = {};

function mould(kind) {
  const root = group();
  const body = group(root, 0, .200, 0);
  body.name = "body";
  const main = sculpt();
  const open = sculpt();
  const extra = { panels: [] };
  const face = KINDS[kind](main, extra, open);

  if (!face.single) {
    eyes(open, face.y, face.z, face.apart, face);
  }

  main.done(body);
  open.done(body, "open");
  extra.panels.forEach(([w, h, texture, x, y, z]) => panel(body, w, h, texture, { x, y, z }));
  const dizzy = group(body);
  dizzy.name = "dizzy";
  const spiral = moulds.swirl ||= swirl();

  for (const side of face.single ? [0] : [-1, 1]) {
    const size = face.single ? .480 : (face.size || .095) * 2.500;
    const eye = panel(dizzy, size, size, spiral, { x: side * (face.apart || 0), y: face.y, z: face.z + .070, cutout: true, bright: true });
    eye.name = "swirl";
  }

  for (const side of [-1, 1]) {
    const leg = group(root, side * .170, .250, 0);
    leg.name = side < 0 ? "left" : "right";
    sculpt().rod(.042, .042, .200, DARK, 0, -.090, 0).ball(.095, .062, .135, DARK, 0, -.190, .040).done(leg);
  }

  const halo = group(root, 0, 1.250, 0);
  halo.name = "halo";

  for (let i = 0; i < 4; i++) {
    const turn = i * PI / 2;
    sculpt().cut(star(.090), .040, i % 2 ? "#fff" : "#ffd84f", 0, 0, -.020).done(group(halo, Math.cos(turn) * .420, 0, Math.sin(turn) * .420));
  }

  return root;
}

export function makeCreature(kind) {
  const root = (moulds[kind] ||= mould(kind)).clone();
  const find = (name) => root.getObjectByName(name);
  const dizzy = find("dizzy");
  return { root, body: find("body"), open: find("open"), dizzy, swirls: dizzy.children, left: find("left"), right: find("right"), halo: find("halo") };
}

// ---- Dust, stars and words ----

const burst = (text, paper, ink) => picture(256, 160, (pen, w, h) => {
  pen.translate(w / 2, h / 2);
  pen.beginPath();

  for (let i = 0; i < 28; i++) {
    const far = i % 2 ? .740 : 1;
    pen.lineTo(Math.cos(i * PI / 14) * w * .480 * far, Math.sin(i * PI / 14) * h * .470 * far);
  }

  pen.closePath();
  pen.fillStyle = paper;
  pen.strokeStyle = DARK;
  pen.lineWidth = 7;
  pen.lineJoin = "round";
  pen.stroke();
  pen.fill();
  pen.rotate(-.080);
  pen.font = `46px ${DISPLAY}`;
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.lineWidth = 9;
  pen.strokeStyle = "#fff";
  pen.strokeText(text, 0, 4, w * .680);
  pen.fillStyle = ink;
  pen.fillText(text, 0, 4, w * .680);
});

export function makeBits() {
  const puff = sculpt().ball(.150, .130, .150, "#fff3ee", 0, 0, 0).ball(.090, .080, .090, "#ffe1dc", .100, .050, .040);
  const spark = sculpt().cut(star(.130), .050, "#ffd84f", 0, 0, -.025);
  const made = { puff: puff.done(), star: spark.done() };
  [["pop0", "PIKO!", "#ffe07a", RED], ["pop1", "SQUEAK!", "#ffe07a", "#b3208a"], ["pop2", "NOPE!", "#ffd0da", RED]].forEach(([name, ...look]) => {
    made[name] = new T.Sprite(new T.SpriteMaterial({ map: burst(...look), alphaTest: .5 }));
    made[name].scale.set(1.700, 1.060, 1);
    made[name].layers.set(1);
  });
  return made;
}
