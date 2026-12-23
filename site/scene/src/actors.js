import * as T from "three";
import { DISPLAY, group, panel, picture, sculpt, star } from "./kit.js";

const PI = Math.PI;
const SKIN = "#ffd2b0";
const RED = "#dc2640";
const GOLD = "#ffc93f";
const DARK = "#2a0f2b";

// The depth of a round shape at a point on its front, so that a face sits on it.
const front = (rx, ry, rz) => (x, y) => rz * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2 - (y / ry) ** 2));

export function hammer() {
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

const STEEL = "#b4c2da";
const SHINE = "#dde7f6";
const SHADE = "#7f8eb2";
const MAIL = "#66718f";
const LEATHER = "#8a5532";

// A part of a round shell. The front is at 0; `from` and `to` go from the top (0) to the bottom (1).
const shell = (width, from, to, center = 0) => new T.SphereGeometry(1, 28, 14, PI / 2 + center - width, width * 2, from * PI, (to - from) * PI);

function shield() {
  const made = group();
  const outline = (s) => new T.Shape().moveTo(-.300 * s, .300 * s).quadraticCurveTo(0, .380 * s, .300 * s, .300 * s).lineTo(.300 * s, -.020 * s).quadraticCurveTo(.270 * s, -.300 * s, 0, -.440 * s).quadraticCurveTo(-.270 * s, -.300 * s, -.300 * s, -.020 * s).lineTo(-.300 * s, .300 * s);
  sculpt().cut(outline(1.120), .060, GOLD, 0, 0, 0).cut(outline(.960), .030, "#3f74d6", 0, 0, .050).cut(star(.170), .024, "#fff6e4", 0, -.010, .078).done(made);
  return made;
}

export function makePico() {
  const root = group();
  const body = group(root);
  const joints = { root, body, legs: [] };

  for (const side of [-1, 1]) {
    const leg = group(body, side * .185, .680, 0);
    const p = sculpt().rod(.165, .140, .300, SHADE, 0, -.130, 0).ball(.150, .110, .160, SHINE, 0, -.300, .030).rod(.135, .160, .260, STEEL, 0, -.440, 0).ring(.150, .016, PI * 2, SHADE, 0, -.540, 0, PI / 2);
    p.ball(.170, .105, .270, STEEL, 0, -.580, .070).box(.350, .030, .180, .010, SHADE, 0, -.540, .120, .250).box(.310, .040, .460, .018, "#4a5270", 0, -.660, .070);
    p.done(leg);
    joints.legs.push(leg);
  }

  // Chain mail below, and a red coat with a star over it.
  const torso = joints.torso = group(body, 0, .600, 0);
  const coat = sculpt().spin([[0, -.070], [.440, -.070], [.440, .060], [0, .060]], MAIL).spin([[.400, .050], [.480, 0], [.500, .020], [.425, .250], [.390, .420], [.400, .600], [.330, .740], [.190, .800], [0, .800]], RED);
  coat.spin([[.488, -.018], [.508, .006], [.498, .062], [.484, .062]], GOLD);

  for (let i = 0; i < 26; i++) {
    const turn = i * PI / 13;
    coat.ball(.030, .034, .030, i % 2 ? "#8793b0" : "#56607e", Math.sin(turn) * .440, -.075, Math.cos(turn) * .440);
  }

  coat.rod(.432, .438, .075, LEATHER, 0, .255, 0).box(.110, .100, .040, .012, GOLD, .020, .255, .428).box(.150, .150, .100, .030, "#a8693d", -.310, .190, .330, 0, -.700, 0);
  coat.cut(star(.170), .034, GOLD, 0, .520, .375, -.060).ring(.250, .070, PI * 2, MAIL, 0, .770, 0, PI / 2).ring(.270, .024, PI * 2, "#8793b0", 0, .735, 0, PI / 2);
  coat.done(torso);

  joints.arms = [-1, 1].map((side) => {
    const spread = group(torso, side * .430, .630, 0);
    sculpt().ball(.205, .175, .200, STEEL, side * .020, .040, 0).ball(.215, .080, .210, SHINE, side * .030, -.035, 0).ring(.196, .018, PI * 2, SHADE, side * .030, -.070, 0, PI / 2).ball(.030, .030, .030, GOLD, side * .080, .080, .165).done(spread);
    const arm = group(spread);
    const p = sculpt().rod(.120, .110, .260, MAIL, 0, -.150, 0).ball(.125, .090, .130, SHINE, 0, -.260, 0).rod(.105, .140, .180, STEEL, 0, -.370, 0).ring(.140, .016, PI * 2, SHADE, 0, -.445, 0, PI / 2);
    p.ball(.120, .115, .120, STEEL, 0, -.520, 0).ball(.050, .070, .050, SHINE, side * -.090, -.500, .070);
    p.done(arm);
    return { spread, arm };
  });
  joints.hammer = hammer();
  joints.hammer.position.set(0, -.520, 0);
  joints.hammer.scale.setScalar(1.120);
  joints.shield = group(null, 0, -.460, 0);
  const plate = shield();
  plate.position.set(0, .080, .170);
  joints.shield.add(plate);

  const head = joints.head = group(torso, 0, .840, 0);
  head.scale.setScalar(1.100);
  const face = group(head, 0, .360, 0);
  const at = front(.500, .440, .460);
  const skull = sculpt().ball(.500, .440, .460, SKIN, 0, 0, 0).ball(.046, .036, .040, "#ffb08e", 0, -.080, at(0, -.080));

  for (const side of [-1, 1]) {
    skull.ball(.080, .046, .022, "#ff9aa0", side * .290, -.130, at(.290, -.130) - .004, 0, side * .650, 0);
  }

  skull.done(face).receiveShadow = false;

  const looks = joints.looks = {};
  const look = (name, draw) => {
    const p = sculpt();
    draw(p);
    looks[name] = p.done(face);
    looks[name].castShadow = false;
  };
  look("open", (p) => [-1, 1].forEach((side) => {
    p.ball(.066, .100, .034, DARK, side * .170, -.010, at(.170, -.010)).ball(.025, .032, .016, "#fff", side * .170 - .020, .032, at(.170, .030) + .028).ball(.012, .014, .012, "#fff", side * .170 + .024, -.046, at(.170, -.046) + .030);
    p.box(.130, .032, .030, .010, "#7a3f2c", side * .180, .138, at(.180, .138) + .014, 0, 0, side * -.140);
  }));
  look("shut", (p) => [-1, 1].forEach((side) => p.ring(.066, .017, PI, DARK, side * .170, -.020, at(.170, 0) + .012, 0, side * .300, 0)));
  look("smile", (p) => p.ring(.072, .015, PI * .800, "#8c2a3c", 0, -.145, at(0, -.190) + .012, .300, 0, PI * 1.100));
  look("shout", (p) => p.ball(.092, .084, .030, "#7a1630", 0, -.215, at(0, -.215)).ball(.054, .036, .020, "#ff7a86", 0, -.252, at(0, -.252) + .020));

  // The helmet is open at the face. It is a size too big, which is the joke.
  const helmet = joints.hat = group(head, 0, .380, 0);
  const steel = sculpt().add(shell(PI, 0, .340), STEEL, 0, 0, 0, 0, 0, 0, .610, .600, .590).add(shell(PI - .880, .330, .800, PI), STEEL, 0, 0, 0, 0, 0, 0, .610, .600, .590);
  steel.add(shell(PI, .325, .365), SHINE, 0, 0, 0, 0, 0, 0, .628, .610, .608).add(shell(PI - .860, .770, .810, PI), SHINE, 0, 0, 0, 0, 0, 0, .640, .612, .620);

  for (const side of [-1, 1]) {
    // The rim beside the cheeks, and the round hinge of the visor.
    steel.add(shell(.060, .340, .800, side * -.880), SHINE, 0, 0, 0, 0, 0, 0, .632, .612, .612);
    steel.rod(.110, .110, .060, GOLD, side * .610, .010, .030, 0, 0, PI / 2).rod(.055, .055, .080, "#c98a1c", side * .615, .010, .030, 0, 0, PI / 2);

    for (let i = 0; i < 3; i++) {
      steel.ball(.022, .022, .022, GOLD, side * (.510 - i * .010), -.200 - i * .090, .330 - i * .030);
    }
  }

  steel.ring(.605, .036, PI * .680, SHINE, 0, .010, 0, 0, PI / 2, 0, 1, 1, 1).rod(.050, .080, .090, GOLD, 0, .620, -.060).done(helmet);
  // A big feather that curls to the back.
  const plume = sculpt();

  // One soft core, with strands that hang off both sides of it.
  const curl = (t) => ({ x: t * .130, y: .640 + Math.sin(t * 2.500) * .440, z: -.060 - t * t * .800 });

  for (let i = 0; i < 22; i++) {
    const t = i / 21;
    const { x, y, z } = curl(t);
    const fat = .055 + Math.sin(Math.min(1, t * 1.200) * PI) * .110;
    plume.ball(fat, .120, fat, i < 5 ? "#e8304f" : "#ff4a68", x, y, z, -t * 2.200);

    for (const side of [-1, 1]) {
      plume.ball(.150 * (1.100 - t * .600), .042, .062, side > 0 ? "#ff7c90" : "#f23b5a", x + side * fat * .950, y - .030, z, -t * 2.200, 0, side * -.600);
    }
  }

  joints.plume = plume.done(group(helmet));

  const visor = joints.visor = group(helmet, 0, .010, .030);
  const mask = sculpt().add(shell(1.180, .300, .690), SHINE, 0, 0, 0, 0, 0, 0, .665, .640, .650).add(shell(.900, .420, .465), DARK, 0, 0, 0, 0, 0, 0, .672, .647, .657).add(shell(1.180, .670, .700), SHADE, 0, 0, 0, 0, 0, 0, .675, .648, .660).add(shell(1.180, .295, .325), SHADE, 0, 0, 0, 0, 0, 0, .675, .648, .660);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const across = side * (.220 + (i % 3) * .170);
      const down = (.540 + Math.floor(i / 3) * .070) * PI;
      mask.ball(.022, .022, .022, DARK, Math.sin(across) * Math.sin(down) * .665, Math.cos(down) * .640, Math.cos(across) * Math.sin(down) * .652);
    }

    mask.box(.050, .100, .300, .010, STEEL, side * .625, 0, .120);
  }

  mask.done(visor);

  const turnBy = new T.Quaternion();
  const part = new T.Quaternion();
  const angle = new T.Euler();
  joints.pose = (pose, dir, clock) => {
    joints.root.rotation.y = pose.turn;
    joints.body.position.y = pose.bob;
    joints.body.scale.set(1 - pose.squash * .600, 1 + pose.squash, 1 - pose.squash * .600);
    joints.torso.rotation.x = pose.lean;
    joints.head.rotation.x = -pose.lean * .600;
    joints.head.rotation.y = -pose.turn * .280;
    joints.hat.rotation.z = Math.sin(clock * .060 - .800) * .012 - pose.swing * .030;
    joints.visor.rotation.x = -pose.visor * 1.050;
    joints.plume.rotation.x = Math.sin(clock * .050) * .030 - pose.lean * .300 + pose.bob;
    joints.plume.rotation.z = Math.sin(clock * .041) * .050;
    joints.legs[0].rotation.x = -pose.swing;
    joints.legs[1].rotation.x = pose.swing;
    // The hammer is always in the hand that is closer to the visitor.
    const side = dir < 0 ? 1 : -1;
    const [own, other] = side > 0 ? [joints.arms[1], joints.arms[0]] : joints.arms;
    own.arm.rotation.x = -pose.right;
    other.arm.rotation.x = -pose.left;
    own.spread.rotation.z = side * pose.wideR;
    other.spread.rotation.z = -side * pose.wideL;

    if (joints.hammer.parent !== own.arm) {
      own.arm.add(joints.hammer);
      other.arm.add(joints.shield);
    }

    joints.shield.rotation.x = pose.left * .850;
    joints.shield.rotation.y = -side * .250;

    turnBy.setFromEuler(angle.set(0, 0, side * pose.wideR)).multiply(part.setFromEuler(angle.set(-pose.right, 0, 0))).invert();
    joints.hammer.quaternion.copy(turnBy.multiply(part.setFromEuler(angle.set(0, 0, -side * pose.tilt))).multiply(part.setFromEuler(angle.set(-pose.right - pose.held, 0, 0))));
  };
  return joints;
}

export const POSES = {
  wind: { tilt: .100, right: 2.750, held: .900, left: .900, lean: -.180, squash: -.040 },
  hit: { tilt: 0, right: 1.300, held: -.420, left: -.300, lean: .420, wideR: .050, visor: 0 },
};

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

export const KINDS = {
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
    p.ball(.370, .360, .330, "#7a50c4", 0, .420, 0);
    const spot = new T.Vector3();

    // Soft lobes all around, like fur.
    for (let i = 0; i < 40; i++) {
      const y = 1 - (i + .500) / 20;
      const turn = i * 2.400;
      const wide = Math.sqrt(1 - y * y);
      spot.set(Math.cos(turn) * wide, y, Math.sin(turn) * wide);

      if (spot.z < .550) {
        p.ball(.125, .125, .110, ["#7a50c4", "#8a5fd6", "#6d45b4"][i % 3], spot.x * .370, .420 + spot.y * .360, spot.z * .320);
      }
    }

    p.ball(.075, .060, .020, "#5a3699", .240, .640, .250, 0, .600).ball(.055, .055, .020, "#5a3699", -.260, .260, .250, 0, -.600).ball(.045, .040, .020, "#5a3699", .270, .250, .245, 0, .600);
    p.ball(.175, .100, .030, "#3a0d22", 0, .270, .316).box(.350, .060, .050, 0, "#7a50c4", 0, .352, .320).cone(.040, .095, 4, "#fff", -.095, .290, .345, PI).cone(.040, .095, 4, "#fff", .095, .290, .345, PI);
    return { y: .510, z: .325, apart: .135, angry: true, size: .105 };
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
  mask(p, extra, open) {
    // A tracker with glasses, a false nose and a mustache.
    p.box(.980, .700, .200, .060, DARK, 0, .370, 0).box(.900, .620, .200, .040, "#fffdf8", 0, .370, .010);

    for (const side of [-1, 1]) {
      p.ring(.128, .034, PI * 2, DARK, side * .200, .500, .140).ball(.150, .058, .050, DARK, side * .120, .235, .160, 0, 0, side * -.220).cone(.046, .130, 5, DARK, side * .275, .285, .155, 0, 0, side * -1.000);
      open.ball(.110, .110, .030, "#fff", side * .200, .500, .125).ball(.050, .054, .026, DARK, side * .200, .495, .152);
    }

    p.box(.120, .036, .036, 0, DARK, 0, .520, .150).ball(.085, .115, .100, "#f2a07c", 0, .365, .160);
    extra.panels.push([.800, .110, picture(256, 36, (pen, w, h) => {
      pen.fillStyle = "#fffdf8";
      pen.fillRect(0, 0, w, h);
      pen.fillStyle = DARK;
      pen.font = '24px "DM Mono", monospace';
      pen.textAlign = "center";
      pen.fillText("news.example", w / 2, 26, w);
    }), 0, .110, .116]);
    return { single: true };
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

  for (const side of [-1, 1]) {
    const leg = group(root, side * .170, .250, 0);
    leg.name = side < 0 ? "left" : "right";
    sculpt().rod(.042, .042, .200, DARK, 0, -.090, 0).ball(.095, .062, .135, DARK, 0, -.190, .040).done(leg);

    // Small wings for the way up. Only the good ones get them.
    const wing = group(body, side * .360, .420, -.120);
    wing.name = side < 0 ? "wingLeft" : "wingRight";
    const feathers = sculpt();

    for (let i = 0; i < 4; i++) {
      feathers.ball(.240 - i * .030, .070, .030, i % 2 ? "#e3f1ff" : "#fff", side * (.200 - i * .020), .110 - i * .085, 0, 0, 0, side * (.550 - i * .260));
    }

    feathers.done(wing);
  }

  return root;
}

export function makeCreature(kind) {
  const root = (moulds[kind] ||= mould(kind)).clone();
  const find = (name) => root.getObjectByName(name);
  return { root, body: find("body"), left: find("left"), right: find("right"), wings: [find("wingLeft"), find("wingRight")] };
}

// ---- What is left after the hammer: a flat one, and then a ghost of smoke ----

export const TINT = { ad: "#dc2640", spy: "#b57a43", germ: "#7a50c4", mask: "#efe6ee" };

export function makeFlat(kind) {
  const name = `flat-${kind}`;

  if (!moulds[name]) {
    const root = moulds[name] = group();
    const p = sculpt().ball(.700, .055, .420, TINT[kind], 0, .050, 0);

    for (let i = 0; i < 9; i++) {
      const turn = i * 2.400;
      p.ball(.200, .045, .150, TINT[kind], Math.sin(turn) * .620, .045, Math.cos(turn) * .370);
    }

    // Two surprised eyes stand on top.
    for (const side of [-1, 1]) {
      p.ball(.150, .160, .110, "#fff", side * .170, .200, .060);

      for (const lean of [-1, 1]) {
        p.box(.170, .040, .030, .008, DARK, side * .170, .210, .172, 0, 0, lean * PI / 4);
      }
    }

    p.ball(.090, .022, .050, "#ff7a9a", .040, .100, .330).done(root);
  }

  return moulds[name].clone();
}

// The hem has five soft waves that go around, and the body swings a little from side to side.
const ghostVertex = `
uniform float time;
varying vec3 side;
varying float low;

void main() {
  vec3 at = position;
  low = clamp(1.0 - at.y / 0.8, 0.0, 1.0);
  float wave = sin(atan(position.x, position.z) * 5.0 + time * 0.07);
  float hem = low * low * low;
  at.xz *= 1.0 + wave * 0.10 * hem;
  at.y -= (0.5 + 0.5 * wave) * 0.17 * hem;
  at.x += sin(at.y * 4.0 - time * 0.12) * 0.07 * low;
  side = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
}`;

const ghostFragment = `
uniform vec3 color;
uniform float opacity;
varying vec3 side;
varying float low;

void main() {
  float rim = 1.0 - abs(normalize(side).z);
  gl_FragColor = vec4(mix(vec3(1.0), color, 0.10 + 0.55 * smoothstep(0.45, 1.0, rim)) * 0.5, opacity * (0.74 + 0.24 * rim) * (1.0 - 0.50 * low * low));
}`;

let layer = 1;

export function makeGhost(kind) {
  const root = group();

  if (!moulds.ghost) {
    const line = new T.SplineCurve([[.410, 0], [.365, .110], [.340, .260], [.335, .420], [.312, .570], [.245, .710], [.130, .800], [0, .828]].map(([x, y]) => new T.Vector2(x, y)));
    const smoke = new T.LatheGeometry(line.getPoints(40).map(({ x, y }) => new T.Vector2(Math.max(0, x), y)), 100);
    const face = sculpt();

    for (const side of [-1, 1]) {
      face.ball(.045, .075, .020, DARK, side * .120, .540, .315).ball(.016, .020, .010, "#fff", side * .120 - .012, .570, .334);
    }

    face.ball(.045, .055, .020, DARK, 0, .390, .340);
    moulds.ghost = { smoke, face: face.done().geometry };
  }

  const smoke = new T.Mesh(moulds.ghost.smoke, new T.ShaderMaterial({ vertexShader: ghostVertex, fragmentShader: ghostFragment, transparent: true, depthWrite: false,
    uniforms: { time: { value: 0 }, opacity: { value: 1 }, color: { value: new T.Color(TINT[kind]) } } }));
  const face = new T.Mesh(moulds.ghost.face, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
  // A new ghost covers the older ones, also their faces.
  smoke.renderOrder = layer++;
  face.renderOrder = layer++;
  root.add(smoke, face);
  root.children.forEach((mesh) => mesh.layers.set(1));
  return { root, show(time, opacity) {
    smoke.material.uniforms.time.value = time;
    smoke.material.uniforms.opacity.value = opacity;
    face.material.opacity = Math.min(1, opacity * 1.100);
  }, free() {
    smoke.material.dispose();
    face.material.dispose();
  } };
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
