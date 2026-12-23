import * as T from "three";
import { DISPLAY, group, panel, picture, sculpt, star } from "./kit.js";
import { computer as computerScreen, phone as phoneScreens, television } from "./screens.js";

const PI = Math.PI;
const RED = "#dc2640";
const GOLD = "#ffc93f";
const DARK = "#2a0f2b";
const CREAM = "#fff3df";

function sign(text, w, h, paper, ink) {
  return picture(w, h, (pen) => {
    pen.fillStyle = paper;
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = ink;
    pen.font = `${h * .780}px ${DISPLAY}`;
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    pen.fillText(text, w / 2, h * .530, w * .940);
  });
}

// The same "random" number for the same place, so that the scene always looks the same.
const luck = (i, k = 0) => {
  const far = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return far - Math.floor(far);
};

// ---- The house: an open doll's house, so that you look into the living room ----

const WOOD = "#7a4a2b";
const OLD_WOOD = "#5f3620";

// Light plaster between dark beams.
const timber = (w, h, beams) => picture(w, h, (pen) => {
  pen.fillStyle = "#f6e3c2";
  pen.fillRect(0, 0, w, h);

  for (let i = 0; i < 260; i++) {
    pen.fillStyle = i % 2 ? "#fff3dc55" : "#d9bd9244";
    pen.beginPath();
    pen.ellipse(luck(i, 1) * w, luck(i, 2) * h, 6 + luck(i, 3) * 20, 3 + luck(i, 4) * 8, 0, 0, 7);
    pen.fill();
  }

  pen.lineCap = "square";
  beams.forEach(([x1, y1, x2, y2]) => [["#4a2816", 36], [WOOD, 28], ["#8f5a35", 8]].forEach(([color, wide]) => {
    pen.strokeStyle = color;
    pen.lineWidth = wide;
    pen.beginPath();
    pen.moveTo(x1 * w, y1 * h);
    pen.lineTo(x2 * w, y2 * h);
    pen.stroke();
  }));
});

const CLAY = ["#c8643e", "#b5512f", "#d97c50", "#a5452b", "#cd6d44", "#e39464", "#bd5a35"];

// Round clay tiles on a slope that goes down to the visitor. Each tile lies on the one below it.
function tiles(p, { from, to, eave, ridge, wide = .200, rows = 8, seed = 0 }) {
  const slope = Math.atan2(ridge.y - eave.y, eave.z - ridge.z);
  const long = Math.hypot(ridge.y - eave.y, eave.z - ridge.z) / rows;
  const half = wide * .520;
  const tile = new T.Shape().moveTo(half, 0).absarc(0, 0, half, 0, PI, false).lineTo(-half + .026, 0).absarc(0, 0, half - .026, PI, 0, true).lineTo(half, 0);
  const amount = Math.round((to - from) / wide);

  for (let row = 0; row < rows; row++) {
    const t = (row + .960) / rows;

    for (let i = 0; i < amount; i++) {
      const k = i * 31 + row * 7 + seed;
      const x = from + (i + .500) * (to - from) / amount;
      const tint = luck(k) < .045 ? "#8f8a4e" : CLAY[Math.floor(luck(k, 2) * CLAY.length)];
      p.add(new T.ExtrudeGeometry(tile, { depth: long * 1.180, bevelEnabled: false, curveSegments: 7 }), tint, x, eave.y + (ridge.y - eave.y) * t + .034 + luck(k, 3) * .010, eave.z + (ridge.z - eave.z) * t, slope - .070, (luck(k, 4) - .500) * .050, 0);
    }
  }
}

// The tiles on top, where the two slopes meet.
function ridgeTiles(p, from, to, y, z) {
  const amount = Math.round((to - from) / .340);
  const tile = new T.Shape().moveTo(.150, 0).absarc(0, 0, .150, 0, PI, false).lineTo(-.118, 0).absarc(0, 0, .118, PI, 0, true).lineTo(.150, 0);

  for (let i = 0; i < amount; i++) {
    const x = from + i * (to - from) / amount;
    p.add(new T.ExtrudeGeometry(tile, { depth: .400, bevelEnabled: false, curveSegments: 8 }), CLAY[Math.floor(luck(i, 9) * CLAY.length)], x, y + (i % 2) * .012, z, 0, PI / 2, 0);
  }
}

export const ROOM = { width: 6.350, back: -2.500, front: .980, high: 3.050, door: [-1.250, .720] };

function house() {
  const root = group();
  const { width: W, back: B, front: F, high: H, door } = ROOM;
  const deep = F - B;
  const mid = (F + B) / 2;
  const p = sculpt();

  // A floor of wooden boards.
  for (let row = 0; row < 11; row++) {
    for (let i = 0; i < 5; i++) {
      const from = Math.max(0, i * 1.500 - (row % 3) * .500);
      const to = Math.min(W, (i + 1) * 1.500 - (row % 3) * .500);

      if (to > from) {
        p.box(to - from - .012, .060, deep / 11 - .012, 0, ["#d99a5f", "#cf8d52", "#e0a56b", "#c98648"][(i * 3 + row * 2) % 4], (from + to) / 2, -.026, B + (row + .500) * deep / 11);
      }
    }
  }

  p.box(W, .040, deep, 0, "#8f5730", W / 2, -.060, mid);
  // The inside of the walls, with a striped paper above white wood.
  p.box(W, H, .120, 0, "#ffdf9e", W / 2, H / 2, B - .060).box(.120, H, deep, 0, "#f9d189", -.060, H / 2, mid);

  for (let i = 0; i < 21; i++) {
    p.box(.110, H - .800, .010, 0, "#ffd284", .150 + i * .302, H / 2 + .400, B + .006);
  }

  for (let i = 0; i < 12; i++) {
    p.box(.010, H - .800, .110, 0, "#f3c678", .006, H / 2 + .400, B + .200 + i * .310);
  }

  p.box(W, .760, .030, 0, CREAM, W / 2, .380, B + .015).box(W, .060, .070, .010, "#fffaf0", W / 2, .780, B + .030).box(W, .120, .060, 0, "#fffaf0", W / 2, .060, B + .030);
  p.box(.030, .760, deep, 0, "#f7e6cb", .015, .380, mid).box(.070, .060, deep, .010, "#fffaf0", .030, .780, mid).box(.060, .120, deep, 0, "#fffaf0", .030, .060, mid);

  for (let i = 0; i < 9; i++) {
    p.box(.500, .440, .014, .006, "#fffaf0", .420 + i * .690, .420, B + .036);
  }

  // The cut edges of the walls and the ceiling, so that it is clear where the front wall was.
  p.feel(.050, .550).box(.260, H + .100, .160, .020, WOOD, -.080, H / 2, F + .010).box(W + .560, .200, .200, .020, WOOD, W / 2, H + .050, F).box(W + .500, .120, deep, .010, OLD_WOOD, W / 2, H + .080, mid);
  p.box(W + .400, .180, .240, .010, OLD_WOOD, W / 2, -.062, F + .010);

  // The ends of the beams that carry the roof, and two braces in the corners.
  for (let i = 0; i < 13; i++) {
    p.box(.130, .130, .300, .016, i % 2 ? WOOD : "#6b3f24", -.060 + i * .540, H + .200, F + .060);
  }

  p.box(.120, .860, .120, .020, WOOD, .270, H - .330, F - .010, 0, 0, -.800).box(.120, .860, .120, .020, WOOD, W - .270, H - .330, F - .010, 0, 0, .800).feel(.150);
  // The right wall is seen from outside. The front door is in it.
  p.box(.200, H, door[0] - B, 0, "#f1dcb8", W + .080, H / 2, (door[0] + B) / 2).box(.200, H - 1.950, door[1] - door[0], 0, "#f1dcb8", W + .080, (H + 1.950) / 2, (door[0] + door[1]) / 2);
  p.box(.200, H, F - door[1], 0, "#f1dcb8", W + .080, H / 2, (F + door[1]) / 2);
  p.feel(.050, .550).box(.340, .170, door[1] - door[0] + .360, .020, WOOD, W + .080, 2.020, (door[0] + door[1]) / 2).box(.340, 1.950, .150, .020, WOOD, W + .080, .970, door[0]).box(.340, 1.950, .150, .020, WOOD, W + .080, .970, door[1]).box(.360, H + .060, .180, .020, WOOD, W + .080, H / 2, F - .060);
  p.feel(0, .700).box(.850, .040, 1.500, .010, "#8a5a3a", W + .720, .020, (door[0] + door[1]) / 2).box(.690, .044, 1.300, .010, "#b98454", W + .720, .021, (door[0] + door[1]) / 2);

  // The roof of old clay tiles. The front slope faces the visitor.
  const ridge = { y: H + 1.080, z: mid - .200 };
  const eave = { y: H + .150, z: F + .190 };
  const slope = Math.atan2(ridge.y - eave.y, eave.z - ridge.z);
  const length = Math.hypot(ridge.y - eave.y, eave.z - ridge.z);
  p.feel(0, .400);

  for (const side of [1, -1]) {
    p.box(W + .800, .080, length, 0, "#6e2d1c", W / 2 + .040, (ridge.y + eave.y) / 2 - .030, ridge.z + side * (eave.z - ridge.z) / 2, side * slope);
  }

  const gable = new T.Shape([[eave.z - .350, 0], [ridge.z, ridge.y - eave.y - .130], [2 * ridge.z - eave.z + .350, 0]].map(([z, y]) => new T.Vector2(-z, y)));
  p.cut(gable, .120, "#f1dcb8", W + .040, H + .130, 0, 0, PI / 2, 0).feel(.050, .550).box(.060, .900, .120, .010, WOOD, W + .190, H + .560, ridge.z).box(.060, .110, 1.800, .010, WOOD, W + .190, H + .420, ridge.z);

  for (const side of [1, -1]) {
    p.box(.120, .180, length + .060, .020, WOOD, W + .440, (ridge.y + eave.y) / 2 - .020, ridge.z + side * (eave.z - ridge.z) / 2, side * slope);
  }

  p.feel(.100, .480);
  tiles(p, { from: -.360, to: W + .440, eave, ridge });
  ridgeTiles(p, -.380, W + .420, ridge.y + .010, ridge.z);

  // The small roof above the door, on two wooden arms. It goes down to the right.
  const porch = sculpt().feel(0, .400).box(2.300, .050, .800, 0, "#6e2d1c", 0, -.030, 0, .420).feel(.100, .480);
  tiles(porch, { from: -1.150, to: 1.150, eave: { y: -.170, z: .420 }, ridge: { y: .180, z: -.400 }, rows: 3, seed: 90 });
  porch.feel(.050, .550);
  [-.900, .900].forEach((x) => porch.box(.090, .090, .620, .014, WOOD, x, -.240, -.060, -.500));
  const cover = group(root, W + .560, 2.310, -.270);
  cover.rotation.y = PI / 2;
  porch.done(cover);

  p.feel(.150);
  furniture(p, B);
  p.done(root);

  panel(root, door[0] - B - .060, H, timber(200, 512, [[.080, 0, .080, 1], [.920, 0, .920, 1], [0, .340, 1, .340], [.100, .960, .900, .380]]), { x: W + .184, y: H / 2, z: (door[0] + B) / 2 - .020, ry: PI / 2 });
  panel(root, door[1] - door[0], H - 2.030, timber(384, 200, [[0, .900, 1, .900], [.500, 0, .500, 1]]), { x: W + .184, y: (H + 2.030) / 2, z: (door[0] + door[1]) / 2, ry: PI / 2 });

  // The front door stands open.
  const leaf = group(root, W + .200, 0, door[0] + .020);
  leaf.rotation.y = .300;
  sculpt().box(.920, 1.880, .080, .020, RED, .480, .960, 0).box(.660, .560, .020, .010, "#a8152f", .480, .480, .042).box(.660, .620, .020, .010, "#fffaf0", .480, 1.400, .042).box(.580, .540, .024, 0, "#a9d9fb", .480, 1.400, .044)
    .box(.030, .540, .030, 0, "#fffaf0", .480, 1.400, .050).box(.580, .030, .030, 0, "#fffaf0", .480, 1.400, .050).ball(.050, .050, .050, GOLD, .850, .900, .080).done(leaf);

  return { root, ...devices(root, B) };
}

function furniture(p, B) {
  // A window with curtains in the left wall.
  p.box(.060, 1.160, 1.160, .010, "#fffaf0", .030, 1.700, -.800).box(.040, 1.020, 1.020, 0, "#9ad4fb", .055, 1.700, -.800).box(.050, 1.020, .040, 0, "#fffaf0", .070, 1.700, -.800).box(.050, .040, 1.020, 0, "#fffaf0", .070, 1.700, -.800);
  p.box(.160, .060, 1.300, .010, "#fffaf0", .080, 1.100, -.800).rod(.022, .022, 1.700, GOLD, .150, 2.380, -.800, PI / 2);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      p.rod(.046, .062, 1.300, i % 2 ? "#e4577a" : "#d8446a", .150, 1.710, -.800 + side * (.520 + i * .070));
    }
  }

  // A framed picture between the television and the desk.
  p.box(.560, .660, .050, .012, "#c98648", 3.420, 1.940, B + .030).box(.460, .560, .054, 0, "#bfe3fb", 3.420, 1.940, B + .032).ball(.130, .130, .030, "#b4c2da", 3.420, 1.940, B + .060).ball(.085, .075, .030, "#ffd2b0", 3.420, 1.920, B + .072).box(.260, .150, .030, .030, RED, 3.420, 1.740, B + .060).ball(.050, .090, .030, "#ff4a68", 3.450, 2.100, B + .060, 0, 0, -.500);

  // A low media bench that hangs on the wall.
  p.box(2.750, .340, .480, .030, "#8a5532", 1.780, .430, B + .270).box(2.790, .040, .520, .010, "#b9794a", 1.780, .610, B + .270);

  for (let i = 0; i < 38; i++) {
    p.box(.034, .270, .020, 0, "#a5683d", .490 + i * .070, .430, B + .515);
  }

  p.box(1.300, .080, .120, .030, "#2b2733", 1.780, .670, B + .380).box(.090, .340, .260, .020, "#fbf8ff", 3.000, .800, B + .280).box(.030, .350, .270, 0, "#2b2733", 3.000, .800, B + .285);
  ["#e4577a", "#4a7bd0", "#ffc93f"].forEach((color, i) => p.box(.300 - i * .030, .055, .220, .008, color, .620, .660 + i * .056, B + .270, 0, i * .200, 0));

  // The rug, with a fringe.
  p.feel(0, .500).rod(1.280, 1.280, .024, "#f08fae", 2.150, .018, -.550, 0, 0, 0, 1.350, 1, .760).rod(1.120, 1.120, .026, "#fff0e4", 2.150, .020, -.550, 0, 0, 0, 1.350, 1, .760).rod(.940, .940, .028, "#7ea8e8", 2.150, .022, -.550, 0, 0, 0, 1.350, 1, .760).rod(.700, .700, .030, "#fff0e4", 2.150, .024, -.550, 0, 0, 0, 1.350, 1, .760);

  for (let i = 0; i < 90; i++) {
    const turn = i * PI / 45;
    p.box(.070, .014, .016, 0, "#fbd3de", 2.150 + Math.cos(turn) * 1.760, .014, -.550 + Math.sin(turn) * .990, 0, -turn, 0);
  }

  p.feel(.150);
  // The desk in the corner: a thick oak top on two white cabinets, with a soft mat.
  p.box(2.420, .090, 1.000, .030, "#d9a066", 4.680, .820, B + .520).box(2.360, .030, .940, 0, "#b97a42", 4.680, .765, B + .515).box(1.300, .420, .030, .010, "#f1dcc0", 4.680, .540, B + .200);

  for (const x of [3.780, 5.580]) {
    p.box(.560, .720, .860, .024, "#fffaf0", x, .390, B + .510).box(.500, .060, .800, 0, "#5b3a5e", x, .030, B + .510);

    for (const y of [.640, .430, .200]) {
      p.box(.480, y < .300 ? .240 : .180, .024, .012, "#ffe7c6", x, y, B + .945).box(.150, .030, .030, .010, GOLD, x, y + .020, B + .968);
    }
  }

  p.box(1.420, .012, .560, .004, "#5a4a9c", 4.640, .871, B + .720);
  // The computer stands on the desk. Its fans turn: see devices().
  p.feel(.500).box(.480, .940, .700, .030, "#2b2140", 5.580, 1.340, B + .430).box(.400, .860, .012, 0, "#0d0a16", 5.580, 1.340, B + .784).feel(.150);
  // Keyboard and mouse.
  p.box(.840, .034, .270, .012, "#17131f", 4.530, .893, B + .800, .060);

  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 11; i++) {
      p.box(.058, .022, .060, 0, i === 10 && row === 2 ? RED : "#2f2a3b", 4.175 + i * .071, .918 - row * .005, B + .724 + row * .076);
    }
  }

  p.ball(.062, .036, .096, "#17131f", 5.110, .894, B + .800).box(.012, .010, .030, 0, RED, 5.110, .928, B + .770);
  // A mug of coffee on a saucer.
  p.feel(.700).rod(.155, .110, .020, "#fffaf0", 3.690, .880, B + .360).spin([[0, 0], [.072, 0], [.090, .018], [.099, .180], [.090, .180], [.081, .030], [0, .030]], "#e8574f", 3.690, .890, B + .360).ring(.054, .015, PI * 1.200, "#e8574f", 3.597, .986, B + .384, 0, .400, PI * .400);
  p.rod(.090, .090, .008, "#5a2f1a", 3.690, 1.044, B + .360).rod(.056, .056, .010, "#c98f5c", 3.690, 1.045, B + .360).feel(.150);
  // A shelf with books above the desk, and a hanging lamp.
  p.box(1.350, .050, .260, .010, "#c98648", 4.700, 2.180, B + .140);
  ["#4a7bd0", "#e4577a", "#ffc93f", "#5fb98a", "#8b5fc7", "#fff6e8", "#e4577a"].forEach((color, i) => p.box(.070, .260 + (i % 3) * .040, .190, .006, color, 4.160 + i * .080, 2.335 + (i % 3) * .020, B + .150, 0, 0, i === 6 ? -.200 : 0));
  p.rod(.085, .065, .130, "#fff6e8", 5.140, 2.270, B + .150);

  for (let i = 0; i < 7; i++) {
    p.ball(.040, .130, .030, i % 2 ? "#5fb98a" : "#4aa176", 5.140 + Math.sin(i * 2.400) * .080, 2.410 + (i % 3) * .030, B + .150 + Math.cos(i * 2.400) * .050, 0, 0, -Math.sin(i * 2.400) * .600);
  }

  // A lamp hangs from the ceiling. The bulb is inside the shade, and only its lower half shows.
  p.feel(.600).rod(.012, .012, .200, DARK, 3.480, 2.960, -.300).rod(.050, .070, .080, "#c98a1c", 3.480, 2.850, -.300).spin([[.320, -.090], [.330, -.110], [.352, -.110], [.345, -.080], [.165, .150], [.060, .180], [.050, .160], [.150, .130], [.320, -.090]], "#ffc93f", 3.480, 2.680, -.300).feel(0).ball(.080, .080, .080, "#fff6cf", 3.480, 2.600, -.300).feel(.150);

  // A plant with large leaves, in a pot on a wooden stand.
  const [px, pz] = [.560, B + 1.150];
  p.feel(.500).spin([[0, 0], [.190, 0], [.250, .060], [.300, .320], [.325, .330], [.325, .390], [.285, .390], [.270, .330], [0, .330]], "#3f8f9c", px, .210, pz).feel(0, .600).rod(.270, .270, .020, "#4a2c1c", px, .540, pz);

  for (let i = 0; i < 14; i++) {
    const turn = i * PI / 7;
    p.feel(.500).ball(.030, .044, .014, i % 2 ? "#ffd45e" : "#fff6e4", px + Math.sin(turn) * .282, .400, pz + Math.cos(turn) * .282, 0, turn);
  }

  p.feel(.050, .500).ring(.250, .022, PI * 2, WOOD, px, .190, pz, PI / 2);

  for (let i = 0; i < 4; i++) {
    const turn = PI / 4 + i * PI / 2;
    p.rod(.022, .018, .240, WOOD, px + Math.sin(turn) * .230, .110, pz + Math.cos(turn) * .230);
  }

  const leaf = new T.Shape().moveTo(0, 0).bezierCurveTo(.200, .060, .230, .340, 0, .620).bezierCurveTo(-.230, .340, -.200, .060, 0, 0);

  for (let i = 0; i < 15; i++) {
    const turn = i * 2.400;
    const out = .250 + (i / 15) * .850;
    const high = .620 + (1 - i / 15) * .420;
    const stem = { x: px + Math.sin(turn) * out * .220, z: pz + Math.cos(turn) * out * .220 };
    p.feel(.350, .250).add(new T.ExtrudeGeometry(leaf, { depth: .012, bevelEnabled: false, curveSegments: 10 }), ["#3f9a62", "#57b574", "#2f8456", "#6cc487"][i % 4], stem.x, high, stem.z, out * .700 * Math.cos(turn), turn * .500, -Math.sin(turn) * out * .900);
    p.rod(.010, .013, high - .460, "#4aa176", (px + stem.x) / 2, (high + .520) / 2, (pz + stem.z) / 2, Math.cos(turn) * .200, 0, -Math.sin(turn) * .200);
  }

  p.feel(.150);
}

const haloPicture = picture(64, 64, (pen) => {
  const fill = pen.createRadialGradient(32, 32, 2, 32, 32, 32);
  fill.addColorStop(0, "#fffc");
  fill.addColorStop(.400, "#fff5");
  fill.addColorStop(1, "#fff0");
  pen.fillStyle = fill;
  pen.fillRect(0, 0, 64, 64);
});
// The light is added to what is behind it, and does not make the page darker.
const ADDED = { transparent: true, depthWrite: false, map: haloPicture, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor };
const glowing = () => new T.MeshBasicMaterial(ADDED);

function devices(root, B) {
  // A thin television on the wall. A soft light behind it colors the wall.
  const tv = group(root, 1.780, 1.530, B + .110);
  sculpt().box(2.460, 1.390, .050, .016, "#14111d", 0, 0, 0).box(1.600, .800, .070, .010, "#2b2733", 0, 0, -.040).done(tv);
  const channel = television();
  panel(tv, 2.420, 1.350, channel.texture, { bright: true, z: .027 });
  const glow = new T.Mesh(new T.PlaneGeometry(3.500, 2.300), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: picture(128, 96, (pen, w, h) => {
    const shine = pen.createRadialGradient(w / 2, h / 2, 26, w / 2, h / 2, 62);
    shine.addColorStop(0, "#c45cff");
    shine.addColorStop(.550, "#ff6bb488");
    shine.addColorStop(1, "#ff6bb400");
    pen.fillStyle = shine;
    pen.fillRect(0, 0, w, h);
  }) }));
  glow.position.z = -.080;
  glow.layers.set(1);
  tv.add(glow);

  // The wide screen of the computer.
  const computer = group(root, 4.590, .865, B + .340);
  sculpt().feel(.450).box(.560, .036, .320, .014, "#17131f", 0, .018, .020).box(.190, .290, .070, .016, "#211c2c", 0, .160, -.040).box(1.400, .840, .050, .016, "#14111d", 0, .630, 0).box(.700, .400, .060, .010, "#17131f", 0, .600, -.030).done(computer);
  const pages = computerScreen();
  panel(computer, 1.350, .795, pages.texture, { bright: true, y: .630, z: .027 });

  // Three fans with colored light, behind the glass of the computer. A fan turns too fast to see its blades:
  // it is a disc of light with a dark middle.
  const disc = picture(128, 128, (pen) => {
    pen.translate(64, 64);
    const sweep = pen.createConicGradient(0, 0, 0);
    [[0, 1], [.180, .420], [.333, 1], [.513, .420], [.666, 1], [.846, .420], [1, 1]].forEach(([at, light]) => sweep.addColorStop(at, `rgb(${255 * light}, ${255 * light}, ${255 * light})`));
    pen.fillStyle = sweep;
    pen.beginPath();
    pen.arc(0, 0, 64, 0, PI * 2);
    pen.fill();
    const edge = pen.createRadialGradient(0, 0, 14, 0, 0, 64);
    [[0, "#0006"], [.450, "#0000"], [.800, "#fff0"], [.900, "#fff"], [1, "#fff"]].forEach(([at, color]) => edge.addColorStop(at, color));
    pen.fillStyle = edge;
    pen.fill();
  });
  const fans = [0, 1, 2].map((i) => {
    const fan = group(root, 5.580, 1.620 - i * .280, B + .796);
    const light = new T.MeshBasicMaterial({ map: disc });
    const blades = new T.Mesh(new T.CircleGeometry(.122, 40), light);
    const middle = new T.Mesh(new T.CircleGeometry(.036, 24), new T.MeshBasicMaterial({ color: "#0a0712" }));
    middle.position.z = .020;
    const shine = new T.Mesh(new T.PlaneGeometry(.560, .560), glowing());
    shine.position.z = .012;
    shine.layers.set(1);
    fan.add(blades, middle, shine);
    return { blades, light, shine };
  });
  // Steam above the coffee.
  const steam = [0, 1, 2].map((i) => {
    const wisp = new T.Mesh(new T.PlaneGeometry(.085, .220), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: picture(48, 96, (pen, w, h) => {
      pen.filter = "blur(4px)";
      pen.strokeStyle = "#fff";
      pen.lineWidth = 9;
      pen.beginPath();
      pen.moveTo(w / 2, h - 12);
      pen.bezierCurveTo(6, h * .650, w - 6, h * .400, w / 2, 12);
      pen.stroke();
    }) }));
    wisp.layers.set(1);
    root.add(wisp);
    return { wisp, x: 3.655 + i * .035 };
  });

  // The phone lies flat on the desk.
  const phone = group(root, 3.760, .890, B + .760);
  phone.rotation.set(-PI / 2, 0, .420);
  sculpt().box(.300, .560, .034, .016, "#2b2140", 0, 0, 0).done(phone);
  const phoneFrames = phoneScreens();
  const phonePanel = panel(phone, .270, .528, phoneFrames[0], { bright: true, z: .019 });

  return {
    show(clock) {
      channel.show(clock);
      pages.show(clock);
      phonePanel.material.map = phoneFrames[Math.floor(clock / 110) % 2];
      fans.forEach(({ blades, light, shine }, i) => {
        blades.rotation.z = -clock * .090 - i;
        light.color.setHSL((clock * .0007 + i * .160) % 1, 1, .580);
        shine.material.color.copy(light.color).multiplyScalar(.750);
      });
      steam.forEach(({ wisp, x }, i) => {
        const t = (clock * .006 + i / 3) % 1;
        wisp.position.set(x + Math.sin(t * 5 + i) * .025, 1.130 + t * .260, B + .420);
        wisp.scale.set(.700 + t * .800, .700 + t * .600, 1);
        wisp.material.opacity = Math.sin(t * PI) * .600;
      });
    },
  };
}

// ---- Pico's castle ----

const STONES = ["#cfc3d2", "#c2b4c8", "#d9cfdb", "#b8a9bf"];
const MORTAR = "#a898ae";
const SLATE = ["#3f74d6", "#3667c4", "#4d84e6", "#2f5cb4"];

// First leans something back, and then turns it around.
function turned(turn, lean) {
  const { x, y, z } = new T.Euler(lean, turn, 0, "YXZ").reorder("XYZ");
  return [x, y, z];
}

function castle() {
  const root = group();
  const p = sculpt().feel(0, .620);
  const teeth = (x, y, z, i) => p.box(.250, .280, .220, .020, STONES[i % 4], x, y, z);

  // The gatehouse in the middle: blocks of stone, and a wider top with teeth.
  p.box(2.300, 2.500, 1.300, 0, MORTAR, 0, 1.250, 0);

  for (let row = 0; row < 10; row++) {
    for (let i = 0; i < 7; i++) {
      const x = -1.140 + (i + .500) * .326 + (row % 2 ? .080 : -.080);
      p.box(.306, .226, .080, .020, STONES[(i * 3 + row * 5) % 4], Math.max(-1, Math.min(1, x)), .130 + row * .250, .645);
    }
  }

  p.box(2.500, .160, 1.500, .020, "#d9cfdb", 0, 2.560, 0);

  for (let i = 0; i < 6; i++) {
    teeth(-1.050 + i * .420, 2.770, .640, i);
    teeth(-1.050 + i * .420, 2.770, -.640, i + 2);
  }

  // A round tower on each side, with a pointed roof.
  for (const side of [-1, 1]) {
    const x = side * 1.480;
    p.rod(.560, .600, 3.050, MORTAR, x, 1.525, .150);

    for (let row = 0; row < 12; row++) {
      for (let i = 0; i < 7; i++) {
        const turn = -1.350 + i * .450 + (row % 2) * .225;
        p.box(.262, .226, .070, .018, STONES[(i * 3 + row * 5 + side + 1) % 4], x + Math.sin(turn) * .590, .130 + row * .250, .150 + Math.cos(turn) * .590, 0, turn, 0);
      }
    }

    p.rod(.740, .620, .180, "#d9cfdb", x, 3.120, .150);

    for (let i = 0; i < 9; i++) {
      const turn = -1.570 + i * .3925;
      p.box(.190, .240, .110, .016, STONES[i % 4], x + Math.sin(turn) * .680, 3.320, .150 + Math.cos(turn) * .680, 0, turn, 0);
    }

    p.cone(.620, .840, 32, "#2a4f99", x, 3.690, .150).feel(.250, .350);

    // Rows of slate on the pointed roof.
    for (let row = 0; row < 9; row++) {
      const t = row / 9;
      const wide = .640 * (1 - t) + .012;
      const amount = Math.max(7, Math.round(wide * PI * 2 / .125));

      for (let i = 0; i < amount; i++) {
        const turn = (i + (row % 2) / 2) * PI * 2 / amount;
        p.box(Math.min(.122, wide * PI * 2 / amount * .960), .170, .026, .008, SLATE[Math.floor(luck(i + row * 40, side + 3) * 4)], x + Math.sin(turn) * wide, 3.300 + t * .860, .150 + Math.cos(turn) * wide, ...turned(turn, -.560));
      }
    }

    p.feel(.500).ring(.625, .034, PI * 2, GOLD, x, 3.270, .150, PI / 2).rod(.022, .022, .500, "#8a5532", x, 4.320, .150).ball(.048, .048, .048, GOLD, x, 4.580, .150);
    // A narrow window with warm light.
    p.feel(.100, .300).box(.200, .500, .060, .020, "#8d7d96", x, 2.250, .750).box(.110, .400, .080, 0, "#ffd86b", x, 2.250, .756).box(.110, .030, .090, 0, "#8d7d96", x, 2.250, .756);
    // A long banner on the wall beside the door.
    const cloth = new T.Shape().moveTo(-.150, 0).lineTo(.150, 0).lineTo(.150, -.860).lineTo(0, -.720).lineTo(-.150, -.860);
    p.feel(0, .300).cut(cloth, .030, RED, side * .830, 2.260, .690).rod(.024, .024, .400, GOLD, side * .830, 2.270, .710, 0, 0, PI / 2).cut(star(.095), .020, GOLD, side * .830, 1.900, .720);
  }

  // The door: dark wood below a round arch, with a shield above it.
  const door = new T.Shape().moveTo(.480, 0).lineTo(.480, .900).absarc(0, .900, .480, 0, PI, false).lineTo(-.480, 0);
  p.feel(0, .600).cut(door, .060, "#6b3f1e", 0, 0, .660);

  for (let i = 0; i < 9; i++) {
    const turn = PI * (i + .500) / 9;
    p.box(.200, .150, .110, .020, STONES[(i * 2 + 2) % 4], Math.cos(turn) * .570, .900 + Math.sin(turn) * .570, .710, 0, 0, turn);
  }

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      p.box(.170, .210, .110, .020, STONES[(i * 2 + 1) % 4], side * .570, .110 + i * .220, .710);
    }
  }

  for (let i = 0; i < 6; i++) {
    p.box(.012, 1.290 - Math.abs(i - 2.500) * .070, .020, 0, "#4a2a14", -.375 + i * .150, .620, .724);
  }

  p.feel(.550).box(.920, .070, .030, 0, "#4a5270", 0, .300, .730).box(.920, .070, .030, 0, "#4a5270", 0, .900, .730);
  [-.360, -.120, .120, .360].forEach((x) => p.ball(.028, .028, .028, GOLD, x, .300, .750).ball(.028, .028, .028, GOLD, x, .900, .750));
  const crest = (s) => new T.Shape().moveTo(-.300 * s, .300 * s).quadraticCurveTo(0, .380 * s, .300 * s, .300 * s).lineTo(.300 * s, -.020 * s).quadraticCurveTo(.270 * s, -.300 * s, 0, -.440 * s).quadraticCurveTo(-.270 * s, -.300 * s, -.300 * s, -.020 * s);
  p.cut(crest(1), .060, GOLD, 0, 2.080, .690).cut(crest(.840), .030, "#3f74d6", 0, 2.080, .740).cut(star(.150), .024, "#fff6e4", 0, 2.070, .766);
  // A stone step.
  p.feel(0, .620).box(1.500, .070, .500, .020, "#d9cfdb", 0, .030, .900).done(root);

  const cloth = new T.Shape().moveTo(0, .160).lineTo(.600, .100).lineTo(.440, 0).lineTo(.600, -.100).lineTo(0, -.160);
  const flags = [-1, 1].map((side) => {
    const flag = group(root, side * 1.480 + .020, 4.400, .150);
    sculpt().cut(cloth, .030, "#ff4a68", 0, 0, 0).done(flag);
    return flag;
  });
  return { root, flags };
}

// ---- Running lamps ----

// Points at equal distances along a closed line.
function along(corners, amount, z) {
  const parts = corners.map(([x, y], i) => {
    const [nextX, nextY] = corners[(i + 1) % corners.length];
    return { x, y, nextX, nextY, long: Math.hypot(nextX - x, nextY - y) };
  });
  const total = parts.reduce((sum, { long }) => sum + long, 0);
  return Array.from({ length: amount }, (_, i) => {
    let far = i / amount * total;
    const part = parts.find(({ long }) => (far < long ? true : (far -= long, false)));
    const t = far / part.long;
    return [part.x + (part.nextX - part.x) * t, part.y + (part.nextY - part.y) * t, z];
  });
}

function lamps(parent, spots, size) {
  const bulbs = new T.InstancedMesh(new T.SphereGeometry(size, 10, 8), new T.MeshBasicMaterial(), spots.length);
  const shine = new T.BufferGeometry();
  shine.setAttribute("position", new T.Float32BufferAttribute(spots.flatMap(([x, y, z]) => [x, y, z + .080]), 3));
  shine.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(spots.length * 3), 3));
  const halo = new T.Points(shine, new T.PointsMaterial({ ...ADDED, sizeAttenuation: false, vertexColors: true }));
  halo.layers.set(1);
  const spot = new T.Matrix4();
  spots.forEach((at, i) => bulbs.setMatrixAt(i, spot.makeTranslation(...at)));
  parent.add(bulbs, halo);
  const [off, on, tint] = [new T.Color("#7a3f3a"), new T.Color("#fff6c4"), new T.Color()];

  const show = (clock, quick) => {
    const step = clock / (quick ? 5 : 9);

    for (let i = 0; i < spots.length; i++) {
      // Every fourth lamp is on. The light runs along the chain and leaves a short tail.
      const tail = (((step - i) % 4) + 4) % 4;
      const light = Math.max(0, 1 - tail / 2.200);
      bulbs.setColorAt(i, tint.lerpColors(off, on, light));
      shine.attributes.color.setXYZ(i, light, light * .620, light * .180);
    }

    bulbs.instanceColor.needsUpdate = true;
    shine.attributes.color.needsUpdate = true;
  };
  // `dots` is the number of drawn dots in one unit of the 3D world.
  return { show, fit(dots) {
    halo.material.size = size * 2.900 * dots;
  } };
}

// ---- The internet: a gate, with a sky and flying clouds behind it ----

export const GATE = { z: -1.950, half: 1.120, base: 1.420, deep: 1.750 };

// Where a good name flies, from the step in front of the gate to the far cloud. `t` goes from 0 to 1.
export const FLIGHT = new T.CatmullRomCurve3([[0, 0, .500], [-.050, .420, -.250], [.480, .850, -.800], [-.420, 1.250, -1.100], [.180, 1.640, -1.280], [.120, 1.780, -1.380]].map((at) => new T.Vector3(...at)));

// The sky behind the gate: it is always evening there, so that the internet is a place of its own. The
// clouds are pictures (see pictures.mjs) that fly past at different speeds, and the low sun colors them.
const skyShader = `
varying vec2 at;
uniform sampler2D one, two, three;
uniform float time;

vec4 cloud(sampler2D sheet, float x, float y, float wide, float speed, float start) {
  float far = mod(start + time * speed, 1.0 + wide * 2.0) - wide;
  vec2 own = vec2((at.x - far) / wide + 0.5, (at.y - y) / (wide * 0.72) + 0.5);
  vec4 seen = own.x > 0.0 && own.x < 1.0 && own.y > 0.0 && own.y < 1.0 ? texture2D(sheet, own) : vec4(0.0);
  // Dark parts become violet, and bright parts get the light of the sun.
  float light = smoothstep(0.45, 1.0, seen.r);
  seen.rgb = mix(vec3(0.74, 0.24, 0.36), vec3(1.0, 0.86, 0.66), light);
  return seen;
}

void main() {
  vec3 seen = mix(vec3(1.0, 0.74, 0.30), vec3(1.0, 0.36, 0.14), smoothstep(0.10, 0.46, at.y));
  seen = mix(seen, vec3(0.94, 0.20, 0.16), smoothstep(0.40, 0.74, at.y));
  seen = mix(seen, vec3(0.55, 0.10, 0.34), smoothstep(0.70, 1.0, at.y));
  float sun = length((at - vec2(0.50, 0.30)) * vec2(1.55, 1.0));
  seen += vec3(1.0, 0.55, 0.15) * 0.45 * exp(-sun * 7.0);
  seen = mix(seen, vec3(1.0, 0.93, 0.62), 1.0 - smoothstep(0.112, 0.118, sun));
  vec4 layer = cloud(three, 0.0, 0.300, 0.300, 0.00022, 0.30) * 0.8;
  seen = mix(seen, layer.rgb, layer.a);
  layer = cloud(one, 0.0, 0.830, 0.340, 0.00030, 1.10) * 0.8;
  seen = mix(seen, layer.rgb * 0.9, layer.a);
  layer = cloud(two, 0.0, 0.180, 0.460, 0.00044, 0.85) * 0.9;
  seen = mix(seen, layer.rgb, layer.a);
  layer = cloud(one, 0.0, 0.420, 0.420, 0.00062, 0.10);
  seen = mix(seen, layer.rgb, layer.a);
  gl_FragColor = vec4(seen, 1.0);
}`;

const loader = new T.TextureLoader();

function cloudPicture(name) {
  const texture = loader.load(name);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

function internet() {
  const root = group();
  const { half, base, deep } = GATE;
  const outer = half + .440;
  const thick = .560;
  const frame = new T.Shape().moveTo(outer, 0).lineTo(outer, base).absarc(0, base, outer, 0, PI, false).lineTo(-outer, 0).lineTo(-half, 0).lineTo(-half, base).absarc(0, base, half, PI, 0, true).lineTo(half, 0);
  // The wall above the arch closes the corners.
  const wall = new T.Shape().moveTo(outer, base).lineTo(outer - .140, 3.040).lineTo(-outer + .140, 3.040).lineTo(-outer, base).absarc(0, base, half + .200, PI, 0, true);
  const p = sculpt().feel(.300).cut(frame, thick, "#3d1a5b", 0, 0, -thick / 2).cut(wall, .300, "#6a3a92", 0, 0, -.200);
  [-1, 1].forEach((side) => p.cut(star(.130), .030, GOLD, side * (outer - .200), 2.560, .100));
  p.ring(outer, .050, PI, GOLD, 0, base, thick / 2).ring(half, .050, PI, GOLD, 0, base, thick / 2);

  for (const side of [-1, 1]) {
    p.box(.100, base, .100, .010, GOLD, side * outer, base / 2, thick / 2).box(.100, base, .100, .010, GOLD, side * half, base / 2, thick / 2);
    p.box(.660, .240, thick + .240, .030, "#ff5c78", side * (half + outer) / 2, .120, 0).box(.600, .080, thick + .180, .020, GOLD, side * (half + outer) / 2, .270, 0);
  }

  p.done(root);

  const board = group(root, 0, 3.040, .300);
  sculpt().box(2.980, .700, .160, .060, GOLD, 0, 0, 0).box(2.860, .580, .180, .040, "#2c1146", 0, 0, .004).done(board);
  panel(board, 2.420, .430, sign("INTERNET", 560, 100, "#2c1146", "#fffbe0"), { z: .100, bright: true });
  // A round badge on top of the sign, with the waves of a radio signal.
  const waves = sculpt().feel(.500).cut(new T.Shape().absarc(0, .300, .420, 0, PI), .120, GOLD, 0, 0, -.060).cut(new T.Shape().absarc(0, .300, .350, 0, PI), .030, "#2c1146", 0, 0, .060).ball(.044, .044, .030, "#8fe0ff", 0, .380, .100);
  [.120, .205].forEach((radius) => waves.ring(radius, .026, PI * .560, "#8fe0ff", 0, .380, .100, 0, 0, PI * .220));
  waves.done(board);

  // The sky is a round wall behind the opening, so that it has no corners.
  const round = new T.CylinderGeometry(outer - .060, outer - .060, 3.200, 40, 1, true, PI / 2, PI);
  const time = { value: 0 };
  const [one, two, three] = ["/cloud-1.webp", "/cloud-2.webp", "/cloud-3.webp"].map(cloudPicture);
  const sky = new T.Mesh(round, new T.ShaderMaterial({ side: T.DoubleSide, fragmentShader: skyShader, uniforms: { time, one: { value: one }, two: { value: two }, three: { value: three } },
    vertexShader: "varying vec2 at; void main() { at = vec2(1.0 - uv.x, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }" }));
  sky.scale.z = deep / outer;
  sky.position.set(0, 1.350, -.200);
  root.add(sky);
  // The cloud where the good names arrive.
  const home = new T.Mesh(new T.PlaneGeometry(1.450, 1.044), new T.MeshBasicMaterial({ map: two, color: "#ffc39a", transparent: true, depthWrite: false, fog: false }));
  root.add(home);

  // One chain of lamps goes over the arch, and one goes around the sign.
  const middle = (half + outer) / 2;
  const over = [];

  for (let i = 0; i < 6; i++) {
    over.push([-middle, .460 + i * .190, thick / 2 + .030]);
  }

  for (let i = 0; i <= 20; i++) {
    const turn = PI - i * PI / 20;
    over.push([Math.cos(turn) * middle, base + .060 + Math.sin(turn) * middle, thick / 2 + .030]);
  }

  for (let i = 0; i < 6; i++) {
    over.push([middle, 1.410 - i * .190, thick / 2 + .030]);
  }

  const [w, h] = [1.410, .270];
  const chains = [lamps(root, over, .062), lamps(board, along([[-w, h], [w, h], [w, -h], [-w, -h]], 42, .110), .055)];
  return { root, board, fit: (dots) => chains.forEach((chain) => chain.fit(dots)), show(clock, quick, bounce) {
    chains.forEach((chain) => chain.show(clock, quick));
    time.value = clock;
    home.scale.set(1 + bounce * 2, 1 - bounce * 2, 1);
    home.position.set(.080 + Math.sin(clock * .006) * .160, 1.800 + Math.sin(clock * .020) * .040, -1.250);
  } };
}

// ---- The arrow that shows the way ----

function arrow() {
  const root = group();
  sculpt().feel(.050, .550).rod(.060, .080, 1.300, "#8a5532", 0, .650, 0).rod(.200, .240, .080, "#6b3f1e", 0, .040, 0).done(root);
  const board = group(root, 0, 1.340, .080);
  board.rotation.z = .200;
  const shape = (s) => [[-.980, .250], [.420, .250], [.420, .500], [1.020, 0], [.420, -.500], [.420, -.250], [-.980, -.250]].map(([x, y]) => new T.Vector2(x * s, y * s));
  sculpt().cut(new T.Shape(shape(1.120)), .120, GOLD, 0, 0, -.060).cut(new T.Shape(shape(1)), .040, "#2c1146", 0, 0, .050).done(board);
  panel(board, 1.260, .300, sign("THIS WAY", 420, 100, "#2c1146", "#fffbe0"), { x: -.290, z: .094, bright: true });
  const light = lamps(board, along(shape(1.060).map(({ x, y }) => [x, y]), 28, .100), .046);
  // Three marks that light up one after the other.
  const marks = [0, 1, 2].map((i) => {
    const mark = new T.Shape([[0, .130], [.090, .130], [.190, 0], [.090, -.130], [0, -.130], [.100, 0]].map(([x, y]) => new T.Vector2(x, y)));
    const mesh = new T.Mesh(new T.ShapeGeometry(mark), new T.MeshBasicMaterial());
    mesh.position.set(.400 + i * .150, 0, .096);
    board.add(mesh);
    return mesh;
  });
  const [off, on] = [new T.Color("#7a4a86"), new T.Color("#ffd84f")];

  return { root, fit: light.fit, show(clock, quick) {
    light.show(clock, quick);
    marks.forEach((mesh, i) => mesh.material.color.copy(Math.floor(clock / 14) % 4 === i ? on : off));
  } };
}

// ---- Outside ----

const LEAVES = ["#e8622c", "#f28a2e", "#f7b03c", "#d9432b", "#ffcf56", "#c93a2c"];

// Leaves in the shade are a deep red. Black would make the yellow ones look green.
const SHADED = new T.Color("#a52a14");

// Collects thousands of leaves and draws them together. Every leaf is a small folded shape.
function foliage() {
  const leaves = [];
  const up = new T.Vector3(0, 1, 0);
  return {
    // A bunch of leaves around a point. The leaves at the top get more light than those inside and below.
    bunch(at, fat, amount, long, warm, seed) {
      for (let i = 0; i < amount; i++) {
        const high = 1 - 2 * (i + .500) / amount;
        const turn = i * 2.400 + luck(i, seed) * .800;
        const wide = Math.sqrt(1 - high * high);
        const out = new T.Vector3(Math.cos(turn) * wide, high, Math.sin(turn) * wide);
        const far = fat * (.620 + luck(i, seed + 1) * .480);
        const lean = out.clone().add(new T.Vector3(luck(i, seed + 2) - .500, luck(i, seed + 3) - .750, luck(i, seed + 4) - .500).multiplyScalar(1.300)).normalize();
        const color = new T.Color(LEAVES[(warm + Math.floor(luck(i, seed + 5) * 2.400) + (high > .250 ? 1 : 0)) % 6]).lerp(SHADED, .520 - .300 * (high + 1) / 2 - .220 * (far / fat - .620) / .480);
        leaves.push({ at: at.clone().addScaledVector(out, far).setY(at.y + out.y * far * .860), lean, spin: luck(i, seed + 6) * PI * 2, long: long * (.750 + luck(i, seed + 7) * .600), color });
      }
    },
    done(parent) {
      const shape = new T.BufferGeometry();
      // Two halves that are folded along the middle, with a tip.
      const [side, fold] = [.300, .110];
      const spots = [[0, 0, 0], [side, .360, fold], [side * .640, .720, fold * .600], [0, 1, 0], [-side, .360, fold], [-side * .640, .720, fold * .600]];
      shape.setAttribute("position", new T.Float32BufferAttribute([[0, 1, 2], [0, 2, 3], [0, 5, 4], [0, 3, 5]].flat().flatMap((k) => spots[k]), 3));
      shape.computeVertexNormals();
      const mesh = new T.InstancedMesh(shape, new T.MeshLambertMaterial({ side: T.DoubleSide, emissive: "#ff8a3c", emissiveIntensity: .100 }), leaves.length);
      const [place, turn, own, size] = [new T.Matrix4(), new T.Quaternion(), new T.Quaternion(), new T.Vector3()];
      leaves.forEach(({ at, lean, spin, long, color }, i) => {
        turn.setFromUnitVectors(up, lean).multiply(own.setFromAxisAngle(up, spin));
        mesh.setMatrixAt(i, place.compose(at, turn, size.setScalar(long)));
        mesh.setColorAt(i, color);
      });
      // Their own shadows would cost a lot of time in every frame, so the colors above do that work.
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      parent.add(mesh);
    },
  };
}

const BARK = "#6d4530";

// The trunk splits into thinner and thinner branches, and bunches of leaves sit at their ends.
function autumnTree(p, leaves, x, z, size, warm) {
  const up = new T.Vector3(0, 1, 0);
  const seed = Math.round(x * 10 + 300);

  function branch(from, way, long, thick, depth, k) {
    const to = from.clone().addScaledVector(way, long);
    const { x: rx, y: ry, z: rz } = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(up, way));
    const middle = from.clone().lerp(to, .500);
    p.add(new T.CylinderGeometry(thick * .660, thick, long * 1.060, 9), BARK, middle.x, middle.y, middle.z, rx, ry, rz);

    if (depth < 2) {
      leaves.bunch(to, (.330 + luck(k, seed) * .130) * size, 76, .165 * size, warm + (to.y > 1.900 * size ? 1 : 0), k * 9 + seed);
      p.feel(0, .800).add(new T.IcosahedronGeometry(.190 * size, 1), "#8d3420", to.x, to.y, to.z).feel(0, .700);
    }

    if (!depth) {
      return;
    }

    const amount = depth === 3 ? 4 : 3;

    for (let i = 0; i < amount; i++) {
      const turn = i / amount * PI * 2 + luck(k + i, seed + 1) * 1.200 + k;
      const wide = (depth === 3 ? .640 : .700) + luck(k + i, seed + 2) * .300;
      const next = new T.Vector3(Math.cos(turn) * wide, .720, Math.sin(turn) * wide * .800).addScaledVector(way, .350).normalize();
      branch(to, next, long * (depth === 3 ? .640 : .680) * (.850 + luck(k + i, seed + 3) * .300), thick * .580, depth - 1, k * 4 + i + 1);
    }
  }

  p.feel(0, .700);
  branch(new T.Vector3(x, 0, z), new T.Vector3((luck(1, seed) - .500) * .180, 1, 0).normalize(), 1.050 * size, .135 * size, 3, 0);

  for (let i = 0; i < 5; i++) {
    const turn = i * PI * 2 / 5 + .400;
    p.ball(.200 * size, .060 * size, .070 * size, BARK, x + Math.cos(turn) * .150 * size, .020, z + Math.sin(turn) * .130 * size, 0, -turn, -.250);
  }
}

function outside() {
  const root = group();
  const leaves = foliage();
  const p = sculpt().feel(0, .500);
  p.box(70, .300, 34, 0, "#93c163", 0, -.210, -15.300).box(70, 2, .120, 0, "#7a5236", 0, -1.080, 1.680).box(70, .070, .160, .010, "#a9d072", 0, -.050, 1.700);

  // The path of stone plates.
  for (let i = 0; i < 74; i++) {
    for (let row = 0; row < 3; row++) {
      p.box(.655 - luck(i, row) * .030, .060, .815, .020, ["#e9d9c4", "#dfcbb3", "#f2e5d3", "#d6c1a8"][Math.floor(luck(i, row + 4) * 4)], -26 + i * .690 + (row % 2) * .340, -.044 + luck(i, row + 8) * .008, -1.050 + row * .860);
    }
  }

  // Grass, flowers and fallen leaves behind the path.
  for (let i = 0; i < 260; i++) {
    const x = -20 + luck(i, 1) * 40;
    // Nothing grows where the house stands.
    const z = (x > .300 ? -1.700 : -2.750) - luck(i, 2) * 4;

    if (i % 7) {
      for (let k = 0; k < 3; k++) {
        p.cone(.028, .180 + luck(i, k + 3) * .130, 4, ["#7bb04e", "#a5cf6b", "#8abb58"][k], x + k * .050 - .050, .050, z, .200, 0, (k - 1) * -.300);
      }
    } else {
      p.rod(.012, .012, .180, "#6da14a", x, .030, z).ball(.070, .050, .070, i % 2 ? "#fff" : "#ffd45e", x, .150, z).ball(.030, .040, .030, i % 2 ? GOLD : "#e8622c", x, .170, z);
    }
  }

  for (let i = 0; i < 240; i++) {
    const x = -16 + luck(i, 12) * 32;
    const near = x > .300 && i % 4 === 0;
    p.add(new T.CircleGeometry(.040 + luck(i, 11) * .026, 6), LEAVES[i % 6], x, .014 + luck(i, 15) * .010, near ? luck(i, 13) * 2.600 - 1.200 : -2.750 - luck(i, 13) * 3.400, -PI / 2 + (luck(i, 14) - .500) * .500, 0, i);
  }

  // A picket fence.
  p.feel(.050, .450);

  for (let i = 0; i < 90; i++) {
    p.box(.120, .640, .040, .010, "#fff8ec", -20 + i * .450, .260, -4.300).cone(.085, .110, 4, "#fff8ec", -20 + i * .450, .630, -4.300, 0, PI / 4, 0, 1, 1, .400);
  }

  p.box(42, .070, .030, 0, "#efe2cf", 0, .160, -4.330).box(42, .070, .030, 0, "#efe2cf", 0, .430, -4.330);
  [[-1.300, -5.200, 1.050, 0], [2.300, -5.800, 1.250, 1], [6.500, -6.200, 1.350, 0], [11, -5, 1.050, 2], [-12, -5.400, 1.250, 1], [15.500, -6, 1.250, 0], [-17, -5, 1.050, 2], [-6.500, -6.500, 1.200, 1]].forEach(([x, z, size, warm]) => autumnTree(p, leaves, x, z, size, warm));

  // Hills with small trees, and a village far away.
  p.feel(0, .500);
  [[-19, -17, 9, 1.900, "#8fbf5f"], [-6, -18, 8, 2.300, "#84b657"], [4, -17, 7, 1.700, "#96c766"], [14, -18, 9, 2.400, "#88ba5a"], [27, -17, 9, 1.900, "#8fbf5f"], [-14, -23, 10, 3.300, "#76a955"], [1, -24, 9, 3.700, "#7bae58"], [10, -24, 8, 2.900, "#72a453"], [22, -24, 11, 3.500, "#76a955"]].forEach(([x, z, wide, high, color]) => p.ball(wide, high, 5, color, x, -.600, z));

  for (let i = 0; i < 70; i++) {
    const x = -26 + luck(i, 21) * 54;
    const size = .280 + luck(i, 22) * .300;
    const at = new T.Vector3(x, .600 + luck(i, 24) * .900, -12 - luck(i, 25) * 1.500);
    p.rod(.030, .055, at.y, BARK, x, at.y / 2, at.z).add(new T.IcosahedronGeometry(size * .700, 1), "#9a3d22", at.x, at.y, at.z);
    leaves.bunch(at, size, 70, .210, Math.floor(luck(i, 23) * 6), i);
  }

  for (let i = 0; i < 16; i++) {
    const x = -23 + i * 3.100 + luck(i, 31) * 1.200;
    const high = .900 + luck(i, 32) * .500;
    p.box(1.100, high, .900, 0, i % 2 ? "#f6e3c2" : "#efd7b4", x, high / 2 + .300, -11.500).cone(1, .800, 4, CLAY[i % 7], x, high + .690, -11.500, 0, PI / 4, 0, 1, 1, .900).box(.090, high, .020, 0, WOOD, x - .300, high / 2 + .300, -11.040).box(.090, high, .020, 0, WOOD, x + .300, high / 2 + .300, -11.040).box(.240, .280, .030, 0, "#ffe08a", x, high * .600 + .300, -11.040);
  }

  p.done(root);
  leaves.done(root);

  // Leaves that fall slowly.
  const amount = 26;
  const falling = new T.InstancedMesh(new T.CircleGeometry(.070, 5), new T.MeshLambertMaterial({ side: T.DoubleSide }), amount);
  const place = new T.Object3D();
  const tint = new T.Color();
  root.add(falling);

  for (let i = 0; i < amount; i++) {
    falling.setColorAt(i, tint.set(LEAVES[i % 6]));
  }

  return { root, show(clock) {
    for (let i = 0; i < amount; i++) {
      const t = (clock * (.0011 + luck(i, 41) * .0008) + luck(i, 42)) % 1;
      place.position.set(-11 + luck(i, 43) * 23 + Math.sin(t * 9 + i) * .450 + t * 1.200, 3.200 * (1 - t), i % 2 ? -2.800 - luck(i, 44) * 2.500 : -1.300 + luck(i, 44) * 2.300);
      place.position.x = i % 2 ? place.position.x : Math.abs(place.position.x) + .600;
      place.rotation.set(t * 14 + i, t * 9, i);
      place.updateMatrix();
      falling.setMatrixAt(i, place.matrix);
    }

    falling.instanceMatrix.needsUpdate = true;
  } };
}

export function makeStage(scene) {
  const parts = { outside: outside(), house: house(), castle: castle(), internet: internet(), arrow: arrow(), post: group() };
  const box = sculpt().rod(.050, .050, .800, "#fff6ee", 0, .400, 0).box(.340, .260, .480, .060, "#4a7bd0", 0, .900, 0).box(.020, .200, .060, 0, RED, .180, 1.020, -.100);
  box.done(parts.post);
  scene.add(parts.outside.root, parts.house.root, parts.castle.root, parts.internet.root, parts.arrow.root, parts.post);
  return parts;
}
