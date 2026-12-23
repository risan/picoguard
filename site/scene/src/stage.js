import * as T from "three";
import { DISPLAY, group, panel, picture, sculpt } from "./kit.js";

const PI = Math.PI;
const NAVY = "#27306b";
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

// ---- Screens ----

const tvScreen = (frame) => picture(640, 360, (pen, w, h) => {
  const sky = pen.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#1b1147");
  sky.addColorStop(.450, "#7a2d8f");
  sky.addColorStop(.700, "#ff7a6b");
  pen.fillStyle = sky;
  pen.fillRect(0, 0, w, h);
  pen.fillStyle = "#ffd98a";
  pen.beginPath();
  pen.arc(470, 140, 52, 0, 7);
  pen.fill();
  pen.fillStyle = "#4a1a66";
  pen.beginPath();
  pen.moveTo(240, 250);
  [[330, 120], [400, 190], [480, 100], [580, 200], [640, 150], [640, 250]].forEach((point) => pen.lineTo(...point));
  pen.fill();
  const shade = pen.createLinearGradient(0, 0, 420, 0);
  shade.addColorStop(0, "#0d0a24ee");
  shade.addColorStop(1, "#0d0a2400");
  pen.fillStyle = shade;
  pen.fillRect(0, 0, w, h);
  pen.fillStyle = "#0d0a24";
  pen.fillRect(0, 236, w, 124);
  pen.fillStyle = "#fff";
  pen.font = `44px ${DISPLAY}`;
  pen.fillText("PICO", 34, 92);
  pen.fillText("AT NIGHT", 34, 138);
  pen.fillRect(34, 162, 104, 34);
  pen.fillStyle = "#ffffff44";
  pen.fillRect(150, 162, 104, 34);
  pen.fillStyle = "#0d0a24";
  pen.beginPath();
  pen.moveTo(74, 170);
  pen.lineTo(74, 188);
  pen.lineTo(94, 179);
  pen.fill();
  ["#ff5c6c", "#3fb6e8", "#ffc93f", "#5fd08a", "#b57bee"].forEach((color, i) => {
    const on = i === frame % 5;
    const x = 34 + i * 118 - (on ? 5 : 0);
    pen.fillStyle = on ? "#fff" : "#0d0a24";
    pen.fillRect(x - 4, 252 - (on ? 9 : 0), on ? 122 : 112, on ? 96 : 80);
    pen.fillStyle = color;
    pen.fillRect(x, 256 - (on ? 9 : 0), on ? 114 : 104, on ? 88 : 72);
    pen.fillStyle = "#ffffff66";
    pen.beginPath();
    pen.arc(x + 74, 284, 18, 0, 7);
    pen.fill();
    pen.fillRect(x + 10, 304, 46, 8);
  });
});

const phoneScreen = (frame) => picture(180, 380, (pen, w, h) => {
  const back = pen.createLinearGradient(0, 0, w, h);
  back.addColorStop(0, "#7a5cff");
  back.addColorStop(1, "#ff7ab0");
  pen.fillStyle = back;
  pen.fillRect(0, 0, w, h);
  pen.fillStyle = "#0a0712";
  pen.beginPath();
  pen.roundRect(58, 14, 64, 20, 10);
  pen.fill();
  pen.fillStyle = "#ffffffee";
  pen.beginPath();
  pen.roundRect(14, 50, 152, 92, 18);
  pen.fill();
  pen.fillStyle = frame ? "#ff5c6c" : "#3fb6e8";
  pen.beginPath();
  pen.roundRect(26, 62, 44, 44, 12);
  pen.fill();
  pen.fillStyle = "#3a2a50";
  pen.fillRect(82, 66, 70, 10);
  pen.fillStyle = "#b9adc8";
  pen.fillRect(82, 86, 52, 8);
  pen.fillRect(26, 118, 124, 8);
  ["#ffc93f", "#5fd08a", "#ff5c6c", "#3fb6e8", "#fff", "#ff9a4a", "#b57bee", "#2fd0c0", "#ffd0da"].forEach((color, i) => {
    pen.fillStyle = color;
    pen.beginPath();
    pen.roundRect(18 + (i % 3) * 52, 164 + Math.floor(i / 3) * 56, 40, 40, 11);
    pen.fill();
  });
  pen.fillStyle = "#ffffff55";
  pen.beginPath();
  pen.roundRect(12, 334, 156, 34, 16);
  pen.fill();
});

const pcScreen = (frame) => picture(480, 300, (pen, w, h) => {
  pen.fillStyle = "#fdfaf6";
  pen.fillRect(0, 0, w, h);
  pen.fillStyle = "#e4dcea";
  pen.fillRect(0, 0, w, 34);
  ["#ff6b76", "#ffc93f", "#6fd07c"].forEach((color, i) => {
    pen.fillStyle = color;
    pen.beginPath();
    pen.arc(20 + i * 20, 17, 7, 0, 7);
    pen.fill();
  });
  pen.fillStyle = "#fff";
  pen.fillRect(96, 8, 300, 18);
  pen.fillStyle = DARK;
  pen.font = `30px ${DISPLAY}`;
  pen.fillText("THE NEWS", 24, 72);
  pen.fillStyle = "#6fb8f0";
  pen.fillRect(24, 88, 270, 112);
  pen.fillStyle = "#4a8f5e";
  pen.beginPath();
  pen.moveTo(24, 200);
  pen.lineTo(110, 122);
  pen.lineTo(170, 170);
  pen.lineTo(226, 130);
  pen.lineTo(294, 200);
  pen.fill();
  pen.fillStyle = "#c9c0d2";
  [214, 232, 250, 268].forEach((y, i) => pen.fillRect(24, y, 270 - i * 34, 9));
  pen.fillStyle = frame ? RED : GOLD;
  pen.fillRect(318, 52, 138, 226);
  pen.fillStyle = frame ? "#fff" : RED;
  pen.font = `44px ${DISPLAY}`;
  pen.textAlign = "center";
  pen.fillText(frame ? "WOW" : "AD", 387, 140);
  pen.fillRect(340, 196, 94, 34);
});

// ---- The house: an open doll's house, so that you look into the living room ----

function brick(w, h, across, down) {
  return picture(w, h, (pen) => {
    pen.fillStyle = "#f3c9b4";
    pen.fillRect(0, 0, w, h);

    for (let row = 0; row < down; row++) {
      for (let i = -1; i <= across; i++) {
        pen.fillStyle = ["#d9705f", "#cf6253", "#e27f6c", "#c65a50"][(i * 3 + row * 5 + 8) % 4];
        pen.fillRect((i + (row % 2) / 2) * w / across + 2, row * h / down + 2, w / across - 4, h / down - 4);
      }
    }
  });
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
  p.box(.260, H + .100, .140, .010, "#fffaf0", -.080, H / 2, F + .010).box(W + .560, .150, deep + .100, .010, "#fffaf0", W / 2, H + .060, mid);
  p.box(W + .400, .100, .180, .010, "#b0476a", W / 2, -.080, F + .020);
  // The right wall is seen from outside. The front door is in it.
  p.box(.200, H, door[0] - B, 0, "#e9b9a4", W + .080, H / 2, (door[0] + B) / 2).box(.200, H - 1.950, door[1] - door[0], 0, "#e9b9a4", W + .080, (H + 1.950) / 2, (door[0] + door[1]) / 2);
  p.box(.200, H, F - door[1], 0, "#e9b9a4", W + .080, H / 2, (F + door[1]) / 2);
  p.box(.300, .110, door[1] - door[0] + .200, .020, "#fffaf0", W + .080, 1.980, (door[0] + door[1]) / 2).box(.300, 1.950, .100, .020, "#fffaf0", W + .080, .970, door[0]).box(.300, 1.950, .100, .020, "#fffaf0", W + .080, .970, door[1]);
  p.box(.850, .040, 1.500, .010, "#7c4a86", W + .720, .020, (door[0] + door[1]) / 2).box(.690, .044, 1.300, .010, "#a86bb0", W + .720, .021, (door[0] + door[1]) / 2);
  // A small roof above the door.
  p.box(.780, .070, 2.450, .020, "#c22f55", W + .480, 2.240, -.270, 0, 0, -.340).box(.700, .050, 2.350, .010, "#fffaf0", W + .460, 2.190, -.270, 0, 0, -.340);

  // The roof, with rows of round tiles. The front slope faces the visitor.
  const ridge = { y: H + .980, z: mid - .200 };
  const eave = { y: H + .120, z: F + .130 };
  const slope = Math.atan2(ridge.y - eave.y, eave.z - ridge.z);
  const length = Math.hypot(ridge.y - eave.y, eave.z - ridge.z);
  p.box(W + .800, .080, length, 0, "#8f1f42", W / 2 + .040, (ridge.y + eave.y) / 2 - .050, (ridge.z + eave.z) / 2, slope).box(W + .800, .080, length, 0, "#8f1f42", W / 2 + .040, (ridge.y + eave.y) / 2 - .050, 2 * ridge.z - (ridge.z + eave.z) / 2, -slope);
  const gable = new T.Shape([[eave.z - .350, 0], [ridge.z, ridge.y - eave.y - .130], [2 * ridge.z - eave.z + .350, 0]].map(([z, y]) => new T.Vector2(-z, y)));
  p.cut(gable, .120, "#ffe9c9", W + .040, H + .130, 0, 0, PI / 2, 0).rod(.200, .200, .060, "#6fb8f0", W + .180, H + .530, ridge.z, 0, 0, PI / 2).ring(.200, .035, PI * 2, "#fffaf0", W + .210, H + .530, ridge.z, 0, PI / 2, 0);

  for (let row = 0; row < 8; row++) {
    const t = (row + .450) / 8;

    for (let i = 0; i < 24; i++) {
      const x = -.340 + (i + (row % 2) / 2) * .306;

      if (x < W + .420) {
        p.rod(.156, .156, .040, ["#e0405a", "#d63552", "#e84f64", "#c92c4c"][(i * 5 + row * 3) % 4], x, eave.y + (ridge.y - eave.y) * t + .030, eave.z + (ridge.z - eave.z) * t, slope + .100, 0, 0, 1, 1, 1.250);
      }
    }
  }

  p.rod(.075, .075, W + .820, "#ff7a86", W / 2 + .040, ridge.y, ridge.z, 0, 0, PI / 2).box(W + .840, .090, .090, .020, "#fffaf0", W / 2 + .040, eave.y - .060, eave.z + .010);
  p.box(.560, .900, .440, 0, "#c65a50", W - 1.500, ridge.y, ridge.z - .050).box(.680, .120, .560, .020, "#fffaf0", W - 1.500, ridge.y + .430, ridge.z - .050).rod(.110, .130, .160, "#8f4a40", W - 1.500, ridge.y + .550, ridge.z - .050);

  furniture(p, B);
  p.done(root);

  const wall = brick(256, 256, 5, 14);
  panel(root, door[0] - B - .060, H, wall, { x: W + .184, y: H / 2, z: (door[0] + B) / 2 - .020, ry: PI / 2 });
  const over = brick(384, 128, 8, 4);
  panel(root, door[1] - door[0], H - 2.030, over, { x: W + .184, y: (H + 2.030) / 2, z: (door[0] + door[1]) / 2, ry: PI / 2 });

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
  p.box(.560, .660, .050, .012, "#c98648", 3.420, 1.640, B + .030).box(.460, .560, .054, 0, "#bfe3fb", 3.420, 1.640, B + .032).ball(.130, .130, .030, "#b4c2da", 3.420, 1.640, B + .060).ball(.085, .075, .030, "#ffd2b0", 3.420, 1.620, B + .072).box(.260, .150, .030, .030, RED, 3.420, 1.440, B + .060).ball(.050, .090, .030, "#ff4a68", 3.450, 1.800, B + .060, 0, 0, -.500);

  // A low media bench that hangs on the wall.
  p.box(2.750, .340, .480, .030, "#8a5532", 1.780, .430, B + .270).box(2.790, .040, .520, .010, "#b9794a", 1.780, .610, B + .270);

  for (let i = 0; i < 38; i++) {
    p.box(.034, .270, .020, 0, "#a5683d", .490 + i * .070, .430, B + .515);
  }

  p.box(1.300, .080, .120, .030, "#2b2733", 1.780, .670, B + .380).box(.090, .340, .260, .020, "#fbf8ff", 3.000, .800, B + .280).box(.030, .350, .270, 0, "#2b2733", 3.000, .800, B + .285);
  ["#e4577a", "#4a7bd0", "#ffc93f"].forEach((color, i) => p.box(.300 - i * .030, .055, .220, .008, color, .620, .660 + i * .056, B + .270, 0, i * .200, 0));

  // The rug, a pouf, a side table for the phone, and a desk.
  p.rod(1.280, 1.280, .024, "#f08fae", 1.950, .018, -.550, 0, 0, 0, 1.350, 1, .760).rod(1.120, 1.120, .026, "#fff0e4", 1.950, .020, -.550, 0, 0, 0, 1.350, 1, .760).rod(.940, .940, .028, "#7ea8e8", 1.950, .022, -.550, 0, 0, 0, 1.350, 1, .760).rod(.700, .700, .030, "#fff0e4", 1.950, .024, -.550, 0, 0, 0, 1.350, 1, .760);
  p.ball(.400, .260, .400, "#5b7fd0", .640, .240, -1.300).ring(.330, .016, PI * 2, "#8fb0f0", .640, .400, -1.300, PI / 2);
  // The desk in the corner: drawers on the right, and a computer with colored fans on the floor beside it.
  p.box(2.100, .070, .860, .020, "#c98648", 4.980, .800, B + .450).box(.440, .640, .700, .020, "#fff6e8", 5.720, .440, B + .420);

  for (const y of [.640, .440, .240]) {
    p.box(.360, .160, .020, .010, "#ffe3bd", 5.720, y, B + .778).ball(.026, .026, .026, GOLD, 5.720, y, B + .796);
  }

  [B + .130, B + .780].forEach((z) => p.rod(.032, .024, .780, "#a5683d", 4.020, .390, z));
  p.box(.380, .840, .720, .024, "#2b2140", 3.620, .450, B + .460).box(.300, .760, .010, 0, "#14111d", 3.620, .450, B + .824);
  ["#ff5cb0", "#7a7bff", "#3fd8e8"].forEach((color, i) => p.ring(.092, .020, PI * 2, color, 3.620, .690 - i * .240, B + .836).ball(.024, .024, .012, color, 3.620, .690 - i * .240, B + .834));
  // On the desk: keyboard, mouse, mug and a stand for the phone.
  p.box(.780, .030, .240, .010, "#fbf8ff", 4.620, .850, B + .680, .060);

  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 11; i++) {
      p.box(.054, .020, .054, 0, ["#ff8fc0", "#8f9bff", "#6fdcea", "#3a3650", "#3a3650"][(i + row) % 5], 4.290 + i * .066, .874 - row * .004, B + .612 + row * .068);
    }
  }

  p.ball(.050, .028, .080, "#fbf8ff", 5.120, .852, B + .690).rod(.066, .058, .130, "#e4577a", 3.980 + .180, .900, B + .300).rod(.150, .170, .040, "#fbf8ff", 5.560, .855, B + .420).box(.060, .420, .050, .010, "#e4dfee", 5.560, 1.040, B + .340, -.200);
  // A shelf with books above the desk, and a hanging lamp.
  p.box(1.350, .050, .260, .010, "#c98648", 5.000, 1.900, B + .140);
  ["#4a7bd0", "#e4577a", "#ffc93f", "#5fb98a", "#8b5fc7", "#fff6e8", "#e4577a"].forEach((color, i) => p.box(.070, .260 + (i % 3) * .040, .190, .006, color, 4.460 + i * .080, 2.055 + (i % 3) * .020, B + .150, 0, 0, i === 6 ? -.200 : 0));
  p.rod(.085, .065, .130, "#fff6e8", 5.440, 1.990, B + .150);

  for (let i = 0; i < 7; i++) {
    p.ball(.040, .130, .030, i % 2 ? "#5fb98a" : "#4aa176", 5.440 + Math.sin(i * 2.400) * .080, 2.130 + (i % 3) * .030, B + .150 + Math.cos(i * 2.400) * .050, 0, 0, -Math.sin(i * 2.400) * .600);
  }

  p.rod(.012, .012, .620, DARK, 3.500, 2.700, -.500).spin([[.060, .220], [.140, .200], [.330, 0], [.310, 0]], "#ffc93f", 3.500, 2.260, -.500).ball(.090, .090, .090, "#fffbe0", 3.500, 2.270, -.500);
  // A tall plant in the corner.
  p.rod(.190, .140, .340, "#fff6e8", .330, .190, B + .360);

  for (let i = 0; i < 11; i++) {
    const turn = i * 2.400;
    p.ball(.075, .330, .030, i % 2 ? "#5fb98a" : "#3f9470", .330 + Math.sin(turn) * .180, .680 + (i % 4) * .110, B + .400 + Math.cos(turn) * .130, Math.cos(turn) * .500, 0, -Math.sin(turn) * .550);
  }
}

function devices(root, B) {
  // A thin television on the wall. A soft light behind it colors the wall.
  const tv = group(root, 1.780, 1.530, B + .110);
  sculpt().box(2.460, 1.390, .050, .016, "#14111d", 0, 0, 0).box(1.600, .800, .070, .010, "#2b2733", 0, 0, -.040).done(tv);
  const tvFrames = [0, 1, 2, 3, 4].map(tvScreen);
  const tvPanel = panel(tv, 2.420, 1.350, tvFrames[0], { bright: true, z: .027 });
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

  // A desktop computer with a wide screen.
  const computer = group(root, 4.600, .835, B + .330);
  sculpt().box(.420, .024, .260, .010, "#e4dfee", 0, .012, .020).box(.080, .260, .040, .010, "#cfc8dc", 0, .140, -.040).box(1.260, .760, .050, .016, "#14111d", 0, .600, 0).box(.700, .400, .060, .010, "#e4dfee", 0, .580, -.030).done(computer);
  const pcFrames = [0, 1].map(pcScreen);
  const pcPanel = panel(computer, 1.220, .720, pcFrames[0], { bright: true, y: .600, z: .027 });

  const phone = group(root, 5.560, 1.270, B + .440);
  phone.rotation.set(-.160, -.060, 0);
  sculpt().box(.420, .840, .050, .024, "#2b2140", 0, 0, 0).box(.020, .120, .030, 0, "#c9c0dc", .215, .160, 0).done(phone);
  const phoneFrames = [0, 1].map(phoneScreen);
  const phonePanel = panel(phone, .385, .804, phoneFrames[0], { bright: true, z: .027 });

  return {
    show(clock) {
      tvPanel.material.map = tvFrames[Math.floor(clock / 75) % 5];
      phonePanel.material.map = phoneFrames[Math.floor(clock / 110) % 2];
      pcPanel.material.map = pcFrames[Math.floor(clock / 90) % 2];
    },
  };
}

// ---- Pico's tower ----

function tower() {
  const root = group();
  const p = sculpt().box(1.300, 2.300, 1.100, 0, "#a898ae", 0, 1.150, 0);
  const stones = ["#cfc3d2", "#c2b4c8", "#d9cfdb", "#b8a9bf"];

  // Blocks of stone on the front and on both sides.
  for (let row = 0; row < 9; row++) {
    for (let i = 0; i < 4; i++) {
      const x = -.660 + (i + .500) * .330 + (row % 2 ? .080 : -.080);
      p.box(.310, .230, .080, .020, stones[(i * 3 + row * 5) % 4], Math.max(-.540, Math.min(.540, x)), .130 + row * .255, .545);

      for (const side of [-1, 1]) {
        p.box(.080, .230, .260, .020, stones[(i + row * 3) % 4], side * .645, .130 + row * .255, -.420 + i * .280);
      }
    }
  }

  // The top is a little wider, with teeth.
  p.box(1.560, .180, 1.340, .020, "#d9cfdb", 0, 2.380, 0);

  for (let i = 0; i < 4; i++) {
    p.box(.260, .300, .200, .020, stones[i], -.650 + i * .434, 2.610, .570).box(.260, .300, .200, .020, stones[3 - i], -.650 + i * .434, 2.610, -.570);
  }

  for (const side of [-1, 1]) {
    p.box(.200, .300, .260, .020, stones[1], side * .680, 2.610, 0);
  }

  // The door, a flag, and a small window.
  const door = new T.Shape().moveTo(.330, 0).lineTo(.330, .720).absarc(0, .720, .330, 0, PI, false).lineTo(-.330, 0);
  p.cut(door, .060, "#6b3f1e", 0, 0, .570).ring(.350, .050, PI, "#8d7d96", 0, .720, .610);

  for (const side of [-1, 1]) {
    p.box(.100, .720, .100, .010, "#8d7d96", side * .350, .360, .600);
  }

  for (let i = 0; i < 4; i++) {
    p.box(.012, 1.000 - Math.abs(i - 1.500) * .070, .020, 0, "#4a2a14", -.230 + i * .153, .480, .635);
  }

  p.box(.600, .050, .030, 0, "#4a5270", 0, .250, .640).box(.600, .050, .030, 0, "#4a5270", 0, .700, .640).ball(.040, .040, .040, GOLD, .200, .480, .650);
  p.box(.130, .460, .060, .020, "#8d7d96", 0, 1.750, .570).box(.070, .380, .070, 0, "#1c1424", 0, 1.750, .575).rod(.024, .024, 1.000, "#8a5532", .300, 3.050, 0).ball(.050, .050, .050, GOLD, .300, 3.570, 0).done(root);
  const flag = group(root, .320, 3.360, 0);
  const cloth = new T.Shape().moveTo(0, .170).lineTo(.660, .110).lineTo(.480, 0).lineTo(.660, -.110).lineTo(0, -.170);
  sculpt().cut(cloth, .030, "#ff4a68", 0, 0, 0).done(flag);
  return { root, flag };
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

const haloPicture = picture(64, 64, (pen) => {
  const fill = pen.createRadialGradient(32, 32, 2, 32, 32, 32);
  fill.addColorStop(0, "#fffc");
  fill.addColorStop(.400, "#fff5");
  fill.addColorStop(1, "#fff0");
  pen.fillStyle = fill;
  pen.fillRect(0, 0, 64, 64);
});

function lamps(parent, spots, size) {
  const bulbs = new T.InstancedMesh(new T.SphereGeometry(size, 10, 8), new T.MeshBasicMaterial(), spots.length);
  const shine = new T.BufferGeometry();
  shine.setAttribute("position", new T.Float32BufferAttribute(spots.flatMap(([x, y, z]) => [x, y, z + .080]), 3));
  shine.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(spots.length * 3), 3));
  // The light is added to what is behind it, and does not make the page darker.
  const halo = new T.Points(shine, new T.PointsMaterial({ sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, map: haloPicture,
    blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor }));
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

// ---- The internet: a cloud with a sign ----

export const CLOUD = { y: 2.780, z: -1.300 };

function internet() {
  const root = group();
  const p = sculpt();
  [[0, .100, 1.000, .780], [-.950, -.080, .760, .600], [.980, -.060, .780, .610], [-.480, .420, .660, .560], [.500, .440, .700, .580], [-1.620, -.280, .480, .380], [1.660, -.260, .480, .380], [0, -.380, 1.300, .360], [-.850, -.420, .800, .300], [.900, -.420, .820, .300]].forEach(([x, y, w, h], i) => {
    p.ball(w, h, .560 + (i % 3) * .060, i < 7 ? "#f3f8ff" : "#c4defa", x, y, -.200 + (i % 2) * .080);
  });

  // Signal waves on top.
  p.ball(.060, .060, .060, "#3f8ff0", 0, 1.050, 0);
  [.160, .270].forEach((radius) => p.ring(radius, .036, PI * .560, "#3f8ff0", 0, 1.030, 0, 0, 0, PI * .220));
  p.box(2.780, .660, .160, .060, GOLD, 0, -.080, .560).box(2.660, .540, .180, .040, "#2c1146", 0, -.080, .564).done(root);
  panel(root, 2.260, .400, sign("INTERNET", 560, 100, "#2c1146", "#fffbe0"), { y: -.080, z: .660, bright: true });
  const [w, h] = [1.310, .250];
  const light = lamps(root, along([[-w, h - .080], [w, h - .080], [w, -h - .080], [-w, -h - .080]], 40, .670), .055);
  return { root, ...light };
}

// ---- The arrow that shows the way up ----

function arrow() {
  const root = group();
  sculpt().rod(.060, .080, 1.300, "#8a5532", 0, .650, 0).rod(.200, .240, .080, "#6b3f1e", 0, .040, 0).done(root);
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

// The round spot where the good ones take off.
function pad() {
  const root = group();
  sculpt().rod(.700, .760, .060, GOLD, 0, .020, 0, 0, 0, 0, 1, 1, .720).rod(.620, .620, .070, "#7cc4f8", 0, .024, 0, 0, 0, 0, 1, 1, .720).rod(.420, .420, .076, "#e3f3ff", 0, .026, 0, 0, 0, 0, 1, 1, .720).done(root);
  return root;
}

// ---- Outside ----

function outside() {
  const root = group();
  const p = sculpt();
  p.box(70, .300, 30, 0, "#ee93b0", 0, -.210, -13.300).box(70, .240, .100, 0, "#7a2347", 0, -.200, 1.680).box(70, .090, .140, .010, "#ffd0cf", 0, -.050, 1.700);

  // The path of stone plates.
  for (let i = 0; i < 74; i++) {
    for (let row = 0; row < 3; row++) {
      p.box(.660, .050, .820, 0, ["#f8d5c6", "#f3c9bb", "#fbdfd0", "#edbfb4"][(i * 3 + row * 5) % 4], -26 + i * .690 + (row % 2) * .340, -.040, -1.050 + row * .860);
    }
  }

  // Grass and flowers behind the path.
  for (let i = 0; i < 84; i++) {
    const x = -24 + (i * 7.370) % 48;
    const z = -1.750 - (i * 1.930) % 5;

    if (i % 4) {
      p.cone(.075, .260, 4, i % 3 ? "#d9688f" : "#ffc0cf", x, .010, z, .200, 0, .150).cone(.065, .200, 4, "#e27c9d", x + .100, 0, z, 0, 0, -.250);
    } else {
      p.rod(.012, .012, .180, "#b84a78", x, .030, z).ball(.090, .070, .090, i % 8 ? "#fff" : GOLD, x, .150, z);
    }
  }

  // A picket fence.
  for (let i = 0; i < 90; i++) {
    p.box(.110, .640, .040, 0, "#fff6ee", -20 + i * .450, .260, -3.500).cone(.078, .110, 4, "#fff6ee", -20 + i * .450, .630, -3.500, 0, PI / 4, 0, 1, 1, .400);
  }

  p.box(42, .070, .030, 0, "#f7e1da", 0, .160, -3.530).box(42, .070, .030, 0, "#f7e1da", 0, .430, -3.530);

  // Blossom trees.
  for (const [x, z, size] of [[-1.300, -5, 1], [2.300, -5.600, 1.150], [6.500, -6.200, 1.250], [11, -5, 1], [-12, -5.400, 1.200], [15.500, -6, 1.200], [-17, -5, 1]]) {
    p.rod(.090 * size, .150 * size, 1.300 * size, "#7d4a4c", x, .600 * size, z).rod(.050, .070, .600 * size, "#7d4a4c", x + .240 * size, 1.150 * size, z, 0, 0, -.800);

    for (let i = 0; i < 15; i++) {
      const turn = i * 2.400;
      const far = Math.sqrt(i / 15) * .820 * size;
      const fat = (.440 - i * .010) * size;
      p.add(new T.IcosahedronGeometry(fat, 1), ["#ff9dbd", "#ffb3cb", "#ff8bb0", "#ffc9d9"][i % 4], x + Math.cos(turn) * far, 1.900 * size - i * .035 * size + Math.sin(i * 5) * .160, z + Math.sin(turn) * far * .800);
    }
  }

  // The town, far away.
  for (let i = 0; i < 46; i++) {
    const x = -34 + i * 1.500;
    const high = 1.500 + ((i * 37) % 11) * .230;
    const z = -15 - (i % 3) * 2;
    const color = ["#f58fae", "#ef84a6", "#fa9db8"][i % 3];
    p.box(1.300, high, 1.200, 0, color, x, high / 2, z);

    if (i % 4 === 1) {
      p.cone(1.000, .700, 4, "#e4779b", x, high + .350, z, 0, PI / 4, 0);
    } else if (i % 4 === 3) {
      p.rod(.300, .300, .400, "#e4779b", x, high + .200, z).rod(.020, .020, .700, "#e4779b", x + .400, high + .300, z);
    }

    for (let row = 0; row < Math.floor(high / .400); row++) {
      for (let column = 0; column < 3; column++) {
        if ((i + row * 2 + column * 5) % 3) {
          p.box(.170, .190, .020, 0, (i + row + column) % 4 ? "#ffd3d6" : "#fff0c0", x - .380 + column * .380, .300 + row * .400, z + .610);
        }
      }
    }
  }

  const ground = p.done(root);
  ground.castShadow = true;
  const clouds = [[-7, 3.600, .700], [1.500, 3.500, .620], [6, 3.200, .700], [13, 3.700, .640]].map(([x, y, size]) => {
    const cloud = group(root, x, y, -11);
    const c = sculpt();
    [[0, 0, .800], [.800, -.100, .620], [-.800, -.120, .600], [.350, .350, .620], [-.400, .280, .560], [1.400, -.250, .380], [-1.400, -.250, .380]].forEach(([dx, dy, r]) => c.ball(r * size, r * .800 * size, r * .600 * size, "#fff4f4", dx * size, dy * size, 0));
    c.done(cloud).castShadow = false;
    return cloud;
  });
  return { root, clouds };
}

function lantern() {
  const root = group();
  const p = sculpt().rod(.160, .200, .120, NAVY, 0, .060, 0).rod(.040, .055, 2.100, NAVY, 0, 1.100, 0).ring(.060, .025, PI * 2, GOLD, 0, 1.600, 0, PI / 2);
  p.spin([[.090, 0], [.180, .340], [.170, .350], [0, .350]], "#fff0b0", 0, 2.150, 0).cone(.240, .200, 6, NAVY, 0, 2.600, 0).ball(.040, .050, .040, GOLD, 0, 2.730, 0);
  p.done(root);
  return root;
}

export function makeStage(scene) {
  const parts = { outside: outside(), house: house(), tower: tower(), internet: internet(), arrow: arrow(), pad: pad(), lantern: lantern(), post: group() };
  const box = sculpt().rod(.050, .050, .800, "#fff6ee", 0, .400, 0).box(.340, .260, .480, .060, "#4a7bd0", 0, .900, 0).box(.020, .200, .060, 0, RED, .180, 1.020, -.100);
  box.done(parts.post);
  scene.add(parts.outside.root, parts.house.root, parts.tower.root, parts.internet.root, parts.arrow.root, parts.pad, parts.lantern, parts.post);
  return parts;
}
