import * as T from "three";
import { DISPLAY, group, paint, panel, picture, sculpt, star } from "./kit.js";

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
  p.box(.560, .660, .050, .012, "#c98648", 3.420, 1.940, B + .030).box(.460, .560, .054, 0, "#bfe3fb", 3.420, 1.940, B + .032).ball(.130, .130, .030, "#b4c2da", 3.420, 1.940, B + .060).ball(.085, .075, .030, "#ffd2b0", 3.420, 1.920, B + .072).box(.260, .150, .030, .030, RED, 3.420, 1.740, B + .060).ball(.050, .090, .030, "#ff4a68", 3.450, 2.100, B + .060, 0, 0, -.500);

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
  // The desk in the corner: a thick oak top on two white cabinets, with a soft mat.
  p.box(2.420, .090, 1.000, .030, "#d9a066", 4.680, .820, B + .520).box(2.360, .030, .940, 0, "#b97a42", 4.680, .765, B + .515).box(1.300, .420, .030, .010, "#f1dcc0", 4.680, .540, B + .200);

  for (const x of [3.780, 5.580]) {
    p.box(.560, .720, .860, .024, "#fffaf0", x, .390, B + .510).box(.500, .060, .800, 0, "#5b3a5e", x, .030, B + .510);

    for (const y of [.640, .430, .200]) {
      p.box(.480, y < .300 ? .240 : .180, .024, .012, "#ffe7c6", x, y, B + .945).box(.150, .030, .030, .010, GOLD, x, y + .020, B + .968);
    }
  }

  p.box(1.420, .012, .560, .004, "#5a4a9c", 4.640, .871, B + .720);
  // The computer stands on the desk. Its glass side shows three colored fans.
  p.box(.440, .900, .700, .030, "#2b2140", 5.600, 1.320, B + .430).box(.340, .800, .012, 0, "#14111d", 5.600, 1.320, B + .784);
  ["#ff5cb0", "#7a7bff", "#3fd8e8"].forEach((color, i) => p.ring(.100, .022, PI * 2, color, 5.600, 1.575 - i * .255, B + .798).ball(.026, .026, .012, color, 5.600, 1.575 - i * .255, B + .796));
  // Keyboard and mouse.
  p.box(.840, .034, .270, .012, "#fbf8ff", 4.530, .893, B + .800, .060);

  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 11; i++) {
      p.box(.058, .022, .060, 0, ["#ff8fc0", "#8f9bff", "#6fdcea", "#3a3650", "#3a3650"][(i + row) % 5], 4.175 + i * .071, .918 - row * .005, B + .724 + row * .076);
    }
  }

  p.ball(.062, .036, .096, "#fbf8ff", 5.110, .894, B + .800);
  // A big glass of juice with a straw.
  p.rod(.130, .105, .330, "#ffb347", 3.680, 1.030, B + .330).rod(.142, .138, .070, "#eaf6ff", 3.680, 1.225, B + .330).rod(.112, .112, .040, "#dcefff", 3.680, .880, B + .330).rod(.016, .016, .400, RED, 3.730, 1.330, B + .330, 0, 0, -.250).rod(.070, .070, .018, "#ffe07a", 3.570, 1.260, B + .360, PI / 2, .300, 0);
  // A shelf with books above the desk, and a hanging lamp.
  p.box(1.350, .050, .260, .010, "#c98648", 4.700, 2.180, B + .140);
  ["#4a7bd0", "#e4577a", "#ffc93f", "#5fb98a", "#8b5fc7", "#fff6e8", "#e4577a"].forEach((color, i) => p.box(.070, .260 + (i % 3) * .040, .190, .006, color, 4.160 + i * .080, 2.335 + (i % 3) * .020, B + .150, 0, 0, i === 6 ? -.200 : 0));
  p.rod(.085, .065, .130, "#fff6e8", 5.140, 2.270, B + .150);

  for (let i = 0; i < 7; i++) {
    p.ball(.040, .130, .030, i % 2 ? "#5fb98a" : "#4aa176", 5.140 + Math.sin(i * 2.400) * .080, 2.410 + (i % 3) * .030, B + .150 + Math.cos(i * 2.400) * .050, 0, 0, -Math.sin(i * 2.400) * .600);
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

  // The wide screen of the computer.
  const computer = group(root, 4.590, .865, B + .340);
  sculpt().box(.460, .024, .280, .010, "#e4dfee", 0, .012, .020).box(.090, .260, .040, .010, "#cfc8dc", 0, .140, -.040).box(1.400, .840, .050, .016, "#14111d", 0, .630, 0).box(.700, .400, .060, .010, "#e4dfee", 0, .600, -.030).done(computer);
  const pcFrames = [0, 1].map(pcScreen);
  const pcPanel = panel(computer, 1.350, .795, pcFrames[0], { bright: true, y: .630, z: .027 });

  // The phone lies flat on the desk.
  const phone = group(root, 3.760, .890, B + .760);
  phone.rotation.set(-PI / 2, 0, .420);
  sculpt().box(.300, .560, .034, .016, "#2b2140", 0, 0, 0).done(phone);
  const phoneFrames = [0, 1].map(phoneScreen);
  const phonePanel = panel(phone, .270, .528, phoneFrames[0], { bright: true, z: .019 });

  return {
    show(clock) {
      tvPanel.material.map = tvFrames[Math.floor(clock / 75) % 5];
      phonePanel.material.map = phoneFrames[Math.floor(clock / 110) % 2];
      pcPanel.material.map = pcFrames[Math.floor(clock / 90) % 2];
    },
  };
}

// ---- Pico's castle ----

const STONES = ["#cfc3d2", "#c2b4c8", "#d9cfdb", "#b8a9bf"];
const MORTAR = "#a898ae";

function castle() {
  const root = group();
  const p = sculpt();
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

    p.cone(.640, .860, 24, "#3f74d6", x, 3.690, .150).ring(.625, .034, PI * 2, GOLD, x, 3.270, .150, PI / 2).rod(.022, .022, .500, "#8a5532", x, 4.320, .150).ball(.048, .048, .048, GOLD, x, 4.580, .150);
    // A narrow window with warm light.
    p.box(.200, .500, .060, .020, "#8d7d96", x, 2.250, .750).box(.110, .400, .080, 0, "#ffd86b", x, 2.250, .756).box(.110, .030, .090, 0, "#8d7d96", x, 2.250, .756);
    // A long banner on the wall beside the door.
    const cloth = new T.Shape().moveTo(-.150, 0).lineTo(.150, 0).lineTo(.150, -.860).lineTo(0, -.720).lineTo(-.150, -.860);
    p.cut(cloth, .030, RED, side * .830, 2.260, .690).rod(.024, .024, .400, GOLD, side * .830, 2.270, .710, 0, 0, PI / 2).cut(star(.095), .020, GOLD, side * .830, 1.900, .720);
  }

  // The door: dark wood below a round arch, with a shield above it.
  const door = new T.Shape().moveTo(.480, 0).lineTo(.480, .900).absarc(0, .900, .480, 0, PI, false).lineTo(-.480, 0);
  p.cut(door, .060, "#6b3f1e", 0, 0, .660);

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

  p.box(.920, .070, .030, 0, "#4a5270", 0, .300, .730).box(.920, .070, .030, 0, "#4a5270", 0, .900, .730);
  [-.360, -.120, .120, .360].forEach((x) => p.ball(.028, .028, .028, GOLD, x, .300, .750).ball(.028, .028, .028, GOLD, x, .900, .750));
  const crest = (s) => new T.Shape().moveTo(-.300 * s, .300 * s).quadraticCurveTo(0, .380 * s, .300 * s, .300 * s).lineTo(.300 * s, -.020 * s).quadraticCurveTo(.270 * s, -.300 * s, 0, -.440 * s).quadraticCurveTo(-.270 * s, -.300 * s, -.300 * s, -.020 * s);
  p.cut(crest(1), .060, GOLD, 0, 2.080, .690).cut(crest(.840), .030, "#3f74d6", 0, 2.080, .740).cut(star(.150), .024, "#fff6e4", 0, 2.070, .766);
  // A stone step.
  p.box(1.500, .070, .500, .020, "#d9cfdb", 0, .030, .900).done(root);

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

// ---- The internet: a gate, with a sky and flying clouds behind it ----

export const GATE = { z: -1.950, half: 1.120, base: 1.420, deep: 1.750 };

// Where a good name flies, from the step in front of the gate to the far cloud. `t` goes from 0 to 1.
export const FLIGHT = new T.CatmullRomCurve3([[0, 0, .500], [-.050, .420, -.250], [.480, .850, -.800], [-.420, 1.250, -1.100], [.180, 1.640, -1.280], [.120, 1.780, -1.380]].map((at) => new T.Vector3(...at)));

// Clouds have a light of their own, so that their lower side is not dark.
const fluff = paint.clone();
fluff.emissive.set("#5f8fc8");
fluff.emissiveIntensity = .550;

function puffs(parent, size, color, ...at) {
  const cloud = group(parent, ...at);
  const c = sculpt();
  [[0, 0, .800], [.800, -.100, .620], [-.800, -.120, .600], [.350, .350, .620], [-.400, .280, .560], [1.400, -.250, .380], [-1.400, -.250, .380]].forEach(([x, y, r]) => c.ball(r * size, r * .800 * size, r * .600 * size, color, x * size, y * size, 0));
  const mesh = c.done(cloud);
  mesh.material = fluff;
  mesh.castShadow = mesh.receiveShadow = false;
  return cloud;
}

function internet() {
  const root = group();
  const { half, base, deep } = GATE;
  const outer = half + .440;
  const thick = .560;
  const frame = new T.Shape().moveTo(outer, 0).lineTo(outer, base).absarc(0, base, outer, 0, PI, false).lineTo(-outer, 0).lineTo(-half, 0).lineTo(-half, base).absarc(0, base, half, PI, 0, true).lineTo(half, 0);
  // The wall above the arch closes the corners.
  const wall = new T.Shape().moveTo(outer, base).lineTo(outer, 3.040).lineTo(-outer, 3.040).lineTo(-outer, base).absarc(0, base, half + .200, PI, 0, true);
  const p = sculpt().cut(frame, thick, "#3d1a5b", 0, 0, -thick / 2).cut(wall, .300, "#6a3a92", 0, 0, -.200);
  [-1, 1].forEach((side) => p.cut(star(.130), .030, GOLD, side * (outer - .200), 2.560, .100));
  p.ring(outer, .050, PI, GOLD, 0, base, thick / 2).ring(half, .050, PI, GOLD, 0, base, thick / 2);

  for (const side of [-1, 1]) {
    p.box(.100, base, .100, .010, GOLD, side * outer, base / 2, thick / 2).box(.100, base, .100, .010, GOLD, side * half, base / 2, thick / 2);
    p.box(.660, .240, thick + .240, .030, "#ff5c78", side * (half + outer) / 2, .120, 0).box(.600, .080, thick + .180, .020, GOLD, side * (half + outer) / 2, .270, 0);
  }

  // Clouds hold the sign, and lie at the feet of the gate.
  [[0, .260, .760, .480], [-.800, .060, .620, .430], [.820, .080, .640, .440], [-1.420, -.160, .420, .320], [1.440, -.140, .420, .320]].forEach(([x, y, w, h]) => p.ball(w, h, .340, "#f3f8ff", x, 3.040 + y, -.060));
  [[-1.780, .160, .420, .280], [-1.320, .080, .300, .180], [1.780, .160, .420, .280], [1.320, .080, .300, .180], [-2.120, .060, .260, .160], [2.120, .060, .260, .160]].forEach(([x, y, w, h]) => p.ball(w, h, .260, "#f3f8ff", x, y, .420));
  p.done(root);

  const board = group(root, 0, 3.040, .300);
  sculpt().box(2.980, .700, .160, .060, GOLD, 0, 0, 0).box(2.860, .580, .180, .040, "#2c1146", 0, 0, .004).done(board);
  panel(board, 2.420, .430, sign("INTERNET", 560, 100, "#2c1146", "#fffbe0"), { z: .100, bright: true });
  const waves = sculpt().ball(.060, .060, .060, "#3f8ff0", 0, .440, 0);
  [.160, .270].forEach((radius) => waves.ring(radius, .036, PI * .560, "#3f8ff0", 0, .420, 0, 0, 0, PI * .220));
  waves.done(board);

  // The sky is a round wall behind the opening, so that it has no corners.
  const round = new T.CylinderGeometry(outer - .060, outer - .060, 2.900, 28, 1, true, PI / 2, PI);
  const sky = new T.Mesh(round, new T.MeshBasicMaterial({ side: T.DoubleSide, fog: false, map: picture(32, 256, (pen, w, h) => {
    const fill = pen.createLinearGradient(0, 0, 0, h);
    fill.addColorStop(0, "#1f5fd8");
    fill.addColorStop(.450, "#4aa6f8");
    fill.addColorStop(.800, "#a8e2ff");
    fill.addColorStop(1, "#f2fbff");
    pen.fillStyle = fill;
    pen.fillRect(0, 0, w, h);
  }) }));
  sky.scale.z = deep / outer;
  sky.position.set(0, 1.050, -.200);
  root.add(sky);
  // A floor of clouds.
  const floor = sculpt();

  for (let i = 0; i < 16; i++) {
    const turn = i * 2.400;
    const far = Math.sqrt((i + .500) / 16);
    floor.ball(.360, .200 + (i % 3) * .040, .300, i % 3 ? "#ffffff" : "#e4f3ff", Math.cos(turn) * far * 1.080, .030, -.900 + Math.sin(turn) * far * .700);
  }

  const bed = floor.done(root);
  bed.material = fluff;
  bed.castShadow = bed.receiveShadow = false;
  // The cloud where the good names arrive, and small ones that fly past.
  const home = puffs(root, .340, "#ffffff", .100, 1.780, -1.300);
  const drift = [[.150, .950, -.900, .0040], [.120, 2.050, -.700, .0060], [.170, 1.420, -.560, .0028]].map(([size, y, z, speed], i) => ({ cloud: puffs(root, size, i % 2 ? "#e4f3ff" : "#ffffff", 0, y, z), speed, start: i * 1.100 }));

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
    home.scale.set(1 + bounce * 2, 1 - bounce * 2, 1);
    home.position.y = 1.780 + Math.sin(clock * .020) * .040;
    drift.forEach(({ cloud, speed, start }) => {
      cloud.position.x = (start + clock * speed) % 3.200 - 1.600;
      cloud.scale.setScalar(Math.max(.001, Math.min(1, (1.420 - Math.abs(cloud.position.x)) * 4)));
    });
  } };
}

// ---- The arrow that shows the way ----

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
    p.box(.110, .640, .040, 0, "#fff6ee", -20 + i * .450, .260, -4.300).cone(.078, .110, 4, "#fff6ee", -20 + i * .450, .630, -4.300, 0, PI / 4, 0, 1, 1, .400);
  }

  p.box(42, .070, .030, 0, "#f7e1da", 0, .160, -4.330).box(42, .070, .030, 0, "#f7e1da", 0, .430, -4.330);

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
  const clouds = [[-7, 3.600, .700], [1.500, 3.500, .620], [6, 3.200, .700], [13, 3.700, .640]].map(([x, y, size]) => puffs(root, size, "#fff4f4", x, y, -11));
  return { root, clouds };
}

export function makeStage(scene) {
  const parts = { outside: outside(), house: house(), castle: castle(), internet: internet(), arrow: arrow(), post: group() };
  const box = sculpt().rod(.050, .050, .800, "#fff6ee", 0, .400, 0).box(.340, .260, .480, .060, "#4a7bd0", 0, .900, 0).box(.020, .200, .060, 0, RED, .180, 1.020, -.100);
  box.done(parts.post);
  scene.add(parts.outside.root, parts.house.root, parts.castle.root, parts.internet.root, parts.arrow.root, parts.post);
  return parts;
}
