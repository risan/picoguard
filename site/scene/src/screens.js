import { DISPLAY, picture } from "./kit.js";

// What the screens in the living room show. Everything is drawn here, and nothing is a real brand.
const PI = Math.PI;
const INK = "#1d1230";
const wave = (value, low, high) => low + (Math.sin(value) * .5 + .5) * (high - low);

function round(pen, x, y, w, h, radius, color) {
  pen.fillStyle = color;
  pen.beginPath();
  pen.roundRect(x, y, w, h, radius);
  pen.fill();
}

function dot(pen, x, y, radius, color, radiusY = radius) {
  pen.fillStyle = color;
  pen.beginPath();
  pen.ellipse(x, y, radius, radiusY, 0, 0, PI * 2);
  pen.fill();
}

function fade(pen, h, ...colors) {
  const fill = pen.createLinearGradient(0, 0, 0, h);
  colors.forEach((color, i) => fill.addColorStop(i / (colors.length - 1), color));
  return fill;
}

function hills(pen, w, base, high, wide, offset, color) {
  pen.fillStyle = color;
  pen.beginPath();
  pen.moveTo(0, base + 200);

  for (let x = 0; x <= w + 10; x += 10) {
    const far = (x + offset) / wide;
    pen.lineTo(x, base - (Math.sin(far) * .5 + Math.sin(far * 2.300 + 1) * .3 + .5) * high);
  }

  pen.lineTo(w, base + 200);
  pen.fill();
}

// ---- Television: a film, a video site, a football match and a cartoon ----

function film(pen, w, h, t) {
  pen.fillStyle = fade(pen, h * .8, "#1a1145", "#6b2a86", "#ff7c5c", "#ffc27a");
  pen.fillRect(0, 0, w, h);
  dot(pen, 430, 176, 58, "#ffe6a3");
  hills(pen, w, 236, 90, 120, t * .3, "#7b2f78");
  hills(pen, w, 262, 62, 74, t * .9, "#4b1c5c");
  pen.fillStyle = "#241033";
  pen.fillRect(0, 262, w, 100);
  pen.fillStyle = "#ffd98a";

  for (let i = 0; i < 9; i++) {
    pen.fillRect(w - ((t * 7 + i * 84) % 756), 296, 44, 5);
  }

  // A small car on the way home.
  const y = 262 + Math.sin(t * .5) * 1.500;
  round(pen, 196, y, 150, 32, 12, "#ff4f5e");
  round(pen, 226, y - 26, 84, 36, 16, "#ff4f5e");
  round(pen, 234, y - 19, 32, 21, 6, "#bfe9ff");
  round(pen, 272, y - 19, 30, 21, 6, "#bfe9ff");
  dot(pen, 342, y + 13, 6, "#fff3b0");
  pen.fillStyle = "#fff3b033";
  pen.beginPath();
  pen.moveTo(346, y + 12);
  pen.lineTo(500, y - 4);
  pen.lineTo(500, y + 52);
  pen.fill();

  for (const x of [226, 314]) {
    dot(pen, x, y + 32, 15, "#120a1e");
    dot(pen, x, y + 32, 7, "#cfc6dc");
  }

  pen.fillStyle = "#05030a";
  pen.fillRect(0, 0, w, 36);
  pen.fillRect(0, h - 36, w, 36);
  pen.fillStyle = "#fff";
  pen.font = "600 20px Figtree, sans-serif";
  pen.textAlign = "center";
  pen.fillText(t % 240 < 120 ? "Are we there yet?" : "Five more minutes.", w / 2, h - 50);
}

function videos(pen, w, h, t) {
  pen.fillStyle = "#17131f";
  pen.fillRect(0, 0, w, h);
  round(pen, 18, 13, 36, 25, 8, "#ff2f45");
  pen.fillStyle = "#fff";
  pen.beginPath();
  pen.moveTo(31, 19);
  pen.lineTo(43, 25.500);
  pen.lineTo(31, 32);
  pen.fill();
  round(pen, 170, 12, 280, 27, 13, "#2f2939");
  dot(pen, 610, 25, 13, "#7dd3a8");
  // The player: a cat that plays the drums.
  pen.save();
  pen.beginPath();
  pen.roundRect(18, 52, 414, 234, 10);
  pen.clip();
  pen.fillStyle = "#ffcf5c";
  pen.fillRect(18, 52, 414, 234);

  for (let i = 0; i < 12; i++) {
    pen.fillStyle = "#ffdc85";
    pen.beginPath();
    pen.moveTo(225, 180);
    pen.arc(225, 180, 320, t * .012 + i * PI / 6, t * .012 + i * PI / 6 + PI / 12);
    pen.fill();
  }

  const beat = Math.abs(Math.sin(t * .22));
  const nod = beat * 9;
  round(pen, 176, 170 + nod * .4, 98, 100, 40, "#5a4a78");
  dot(pen, 225, 146 + nod, 50, "#6d5b90", 43);

  for (const side of [-1, 1]) {
    pen.fillStyle = "#6d5b90";
    pen.beginPath();
    pen.moveTo(225 + side * 48, 134 + nod);
    pen.lineTo(225 + side * 42, 84 + nod);
    pen.lineTo(225 + side * 10, 108 + nod);
    pen.fill();
    dot(pen, 225 + side * 20, 142 + nod, 9, "#fff");
    dot(pen, 225 + side * 20 + 2, 144 + nod, 5, INK);
    pen.strokeStyle = "#8a5532";
    pen.lineWidth = 7;
    pen.lineCap = "round";
    pen.beginPath();
    pen.moveTo(225 + side * 46, 206);
    pen.lineTo(225 + side * 92, 226 - (Math.sin(t * .44 + side) * .5 + .5) * 58);
    pen.stroke();
    round(pen, 225 + side * 92 - 44, 228, 88, 62, 8, side < 0 ? "#e8404f" : "#3f8ff0");
    dot(pen, 225 + side * 92, 229, 44, "#fff6e4", 11);
  }

  dot(pen, 225, 158 + nod, 5, "#ff9ab0", 4);
  pen.restore();
  pen.fillStyle = "#ffffff44";
  pen.fillRect(28, 274, 394, 5);
  pen.fillStyle = "#ff2f45";
  pen.fillRect(28, 274, 394 * ((t % 420) / 420), 5);
  dot(pen, 28 + 394 * ((t % 420) / 420), 276.500, 7, "#ff2f45");
  pen.fillStyle = "#fff";
  pen.font = "700 20px Figtree, sans-serif";
  pen.textAlign = "left";
  pen.fillText("Cat learns the drums, day 12", 18, 314);
  pen.fillStyle = "#a79fb5";
  pen.font = "500 15px Figtree, sans-serif";
  pen.fillText("2.1M views", 18, 338);
  ["#4fb0ee", "#ff7a59", "#6fcf8a", "#b57bee"].forEach((color, i) => {
    const y = 52 + i * 76;
    round(pen, 450, y, 108, 64, 7, color);
    dot(pen, 504 + Math.sin(i * 2) * 20, y + 36, 17, "#ffffff77");
    round(pen, 568, y + 6, 56, 8, 4, "#e9e4f2");
    round(pen, 568, y + 22, 42, 7, 3, "#7e758e");
  });
}

function match(pen, w, h, t) {
  for (let i = 0; i < 9; i++) {
    pen.fillStyle = i % 2 ? "#4fae57" : "#58ba60";
    pen.fillRect(i * 80 - 40, 0, 80, h);
  }

  pen.strokeStyle = "#ffffffb0";
  pen.lineWidth = 4;
  pen.strokeRect(24, 30, w - 48, h - 54);
  pen.beginPath();
  pen.moveTo(w / 2, 30);
  pen.lineTo(w / 2, h - 24);
  pen.moveTo(w / 2 + 52, h / 2);
  pen.arc(w / 2, h / 2, 52, 0, PI * 2);
  pen.stroke();
  pen.strokeRect(24, 110, 80, 140);
  pen.strokeRect(w - 104, 110, 80, 140);
  const ball = { x: wave(t * .031, 90, 550), y: wave(t * .047 + 1, 80, 300) };

  for (let i = 0; i < 12; i++) {
    const home = { x: 100 + (i * 173) % 460, y: 72 + (i * 97) % 230 };
    const x = home.x + (ball.x - home.x) * .22 + Math.sin(t * .05 + i) * 16;
    const y = home.y + (ball.y - home.y) * .22 + Math.cos(t * .06 + i * 2) * 12;
    const color = i % 2 ? "#ff4a5c" : "#2f6fe0";
    dot(pen, x + 4, y + 15, 11, "#0004", 5);
    round(pen, x - 9, y - 3, 18, 18, 6, color);
    dot(pen, x, y - 9, 8, i % 3 ? "#ffd2b0" : "#a86b45");
  }

  dot(pen, ball.x + 2, ball.y + 8, 7, "#0004", 4);
  dot(pen, ball.x, ball.y - Math.abs(Math.sin(t * .12)) * 12, 7, "#fff");
  round(pen, 34, 14, 222, 34, 8, "#1d1230ee");
  pen.fillStyle = "#fff";
  pen.font = `19px ${DISPLAY}`;
  pen.textAlign = "left";
  pen.fillText("PICO 2 : 0 ADS", 46, 38);
  round(pen, 262, 14, 66, 34, 8, "#ffd45e");
  pen.fillStyle = INK;
  pen.fillText(`${70 + Math.floor(t / 30) % 20}'`, 276, 38);
}

function cartoon(pen, w, h, t) {
  pen.fillStyle = fade(pen, h, "#0c1a4a", "#2b2f86", "#6a46b8");
  pen.fillRect(0, 0, w, h);

  for (let i = 0; i < 70; i++) {
    const quick = 1 + (i % 3);
    dot(pen, w - ((t * quick * 1.300 + i * 97) % (w + 20)), (i * 53) % h, .8 + quick * .5, i % 5 ? "#fff" : "#ffe07a");
  }

  const planet = w + 160 - (t * .9) % (w + 360);
  dot(pen, planet, 250, 78, "#ff9a5c");
  dot(pen, planet - 18, 228, 20, "#ffb884");
  dot(pen, planet + 30, 274, 14, "#e67f45");
  pen.strokeStyle = "#ffe2b0";
  pen.lineWidth = 9;
  pen.beginPath();
  pen.ellipse(planet, 250, 122, 26, -.300, 0, PI * 2);
  pen.stroke();
  const y = 150 + Math.sin(t * .05) * 26;
  pen.save();
  pen.translate(270, y);
  pen.rotate(Math.sin(t * .05 + 1.300) * .120);
  pen.fillStyle = t % 8 < 4 ? "#ffd45e" : "#ff8a3c";
  pen.beginPath();
  pen.moveTo(-86, -18);
  pen.lineTo(-150 - (t % 8) * 4, 0);
  pen.lineTo(-86, 18);
  pen.fill();
  pen.fillStyle = "#ff4a5c";
  pen.beginPath();
  pen.moveTo(-90, -48);
  pen.lineTo(-30, -20);
  pen.lineTo(-30, 20);
  pen.lineTo(-90, 48);
  pen.fill();
  dot(pen, 0, 0, 92, "#f6f3ff", 36);
  pen.fillStyle = "#ff4a5c";
  pen.beginPath();
  pen.ellipse(0, 0, 92, 36, 0, -.820, .820);
  pen.fill();
  dot(pen, 10, -4, 24, "#3f4a8c");
  dot(pen, 10, -4, 19, "#9fe0ff");
  dot(pen, 10, 0, 12, "#ffd2b0");
  dot(pen, 6, -2, 2, INK);
  dot(pen, 14, -2, 2, INK);
  pen.restore();
}

const PROGRAMS = [film, videos, match, cartoon];
const LONG = 460;

export function television() {
  const texture = picture(640, 360, () => {});
  const pen = texture.image.getContext("2d");
  let last = -9;
  return { texture, show(clock) {
    if (clock - last < 3) {
      return;
    }

    last = clock;

    const now = Math.floor(clock / LONG) % PROGRAMS.length;
    const since = clock % LONG;
    PROGRAMS[now](pen, 640, 360, clock);

    // The picture is dark for a moment when the channel changes.
    if (since < 18) {
      pen.fillStyle = `rgba(8, 5, 16, ${1 - since / 18})`;
      pen.fillRect(0, 0, 640, 360);
    }

    texture.needsUpdate = true;
  } };
}

// ---- Computer: somebody reads three long pages ----

const lines = (pen, x, y, w, amount, color = "#cfc8da", gap = 17) => {
  for (let i = 0; i < amount; i++) {
    round(pen, x, y + i * gap, w * (i % 4 === 3 ? .62 : .92 + (i * 7 % 5) * .02), 8, 4, color);
  }
};

const heading = (pen, text, x, y, size, color = INK) => {
  pen.fillStyle = color;
  pen.font = `${size}px ${DISPLAY}`;
  pen.fillText(text, x, y);
};

function landscape(pen, x, y, w, h, sky, ground) {
  pen.save();
  pen.beginPath();
  pen.roundRect(x, y, w, h, 8);
  pen.clip();
  pen.fillStyle = sky;
  pen.fillRect(x, y, w, h);
  dot(pen, x + w * .76, y + h * .3, h * .13, "#fff3b0");
  pen.fillStyle = ground;
  pen.beginPath();
  pen.moveTo(x, y + h);
  [[0, .7], [.2, .42], [.36, .66], [.56, .34], [.8, .7], [1, .5], [1, 1]].forEach(([far, high]) => pen.lineTo(x + w * far, y + h * high));
  pen.fill();
  pen.restore();
}

// The place of an advertisement stays empty: Pico did not let it in.
function empty(pen, x, y, w, h) {
  pen.strokeStyle = "#d9b9c6";
  pen.lineWidth = 3;
  pen.setLineDash([9, 7]);
  pen.strokeRect(x, y, w, h);
  pen.setLineDash([]);
  pen.fillStyle = "#a8527a";
  pen.font = '500 17px "DM Mono", monospace';
  pen.textAlign = "center";
  pen.fillText("0.0.0.0", x + w / 2, y + h / 2 + 6);
  pen.textAlign = "left";
}

const news = (pen) => {
  heading(pen, "THE DAILY NEWS", 26, 52, 34);
  pen.fillStyle = INK;
  pen.fillRect(26, 66, 588, 3);
  landscape(pen, 26, 84, 400, 190, "#7cc4f5", "#4f9a62");
  empty(pen, 446, 86, 166, 186);
  heading(pen, "Hedgehog wins race", 26, 312, 25);
  lines(pen, 26, 328, 400, 8);
  lines(pen, 446, 292, 168, 10);
  landscape(pen, 26, 484, 284, 150, "#ffc98a", "#b5603c");
  landscape(pen, 330, 484, 284, 150, "#bfa3f0", "#5b4596");
  heading(pen, "Soup is back", 26, 666, 22);
  heading(pen, "Rain, then sun", 330, 666, 22);
  lines(pen, 26, 682, 284, 9);
  lines(pen, 330, 682, 284, 9);
  empty(pen, 26, 850, 588, 80);
  lines(pen, 26, 952, 588, 10);
};

const shop = (pen) => {
  round(pen, 0, 0, 640, 74, 0, "#2f8f83");
  heading(pen, "tiny chairs", 26, 48, 31, "#fff");
  round(pen, 520, 22, 94, 30, 15, "#ffd45e");
  ["#ff7a6b", "#4fa8ee", "#ffc93f", "#8a6fd6", "#5fb98a", "#ff9a4a", "#e4577a", "#3f74d6", "#c98648"].forEach((color, i) => {
    const x = 26 + (i % 3) * 200;
    const y = 98 + Math.floor(i / 3) * 290;
    round(pen, x, y, 184, 180, 12, "#f2ecf6");
    round(pen, x + 58, y + 34, 68, 66, 12, color);
    round(pen, x + 48, y + 92, 88, 20, 8, color);
    round(pen, x + 54, y + 112, 9, 42, 3, "#7d4d24");
    round(pen, x + 121, y + 112, 9, 42, 3, "#7d4d24");
    lines(pen, x, y + 194, 170, 2);
    round(pen, x, y + 232, 66, 24, 12, INK);
  });
};

const garden = (pen) => {
  pen.fillStyle = "#eef7ea";
  pen.fillRect(0, 0, 640, 1040);
  landscape(pen, 0, 0, 640, 210, "#a8dcf5", "#5fa85c");
  heading(pen, "How to grow a lemon", 26, 254, 32, "#24502f");

  for (let i = 0; i < 4; i++) {
    const y = 286 + i * 184;
    dot(pen, 66, y + 58, 40, "#cfe8c4");
    dot(pen, 66, y + 58, 11 + i * 6, "#ffd93f", 9 + i * 5);
    round(pen, 62, y + 26 - i * 4, 8, 20, 4, "#4f9a62");
    heading(pen, `Step ${i + 1}`, 130, y + 26, 23, "#24502f");
    lines(pen, 130, y + 44, 470, 6, "#b9d3b4");
  }
};

const PAGES = [["the-daily.example", news], ["tiny-chairs.example", shop], ["lemon-garden.example", garden]];

export function computer() {
  const texture = picture(640, 380, () => {});
  const pen = texture.image.getContext("2d");
  const pages = PAGES.map(([name, draw]) => ({ name, sheet: picture(640, 1040, (own, w, h) => {
    own.fillStyle = "#fdfaf6";
    own.fillRect(0, 0, w, h);
    draw(own);
  }).image }));
  let last = -9;
  return { texture, show(clock) {
    if (clock - last < 3) {
      return;
    }

    last = clock;

    const own = clock + 200;
    const { name, sheet } = pages[Math.floor(own / 640) % pages.length];
    const since = own % 640;
    // The page moves in steps, like a hand on a mouse wheel.
    const step = Math.floor(since / 110);
    const part = Math.min(1, (since % 110) / 34);
    const down = Math.min(700, (Math.max(0, step - 1) + (step ? part * part * (3 - 2 * part) : 0)) * 150);
    pen.drawImage(sheet, 0, down, 640, 340, 0, 40, 640, 340);
    pen.fillStyle = "#e2d9ea";
    pen.fillRect(0, 0, 640, 40);
    ["#ff6b76", "#ffc93f", "#6fd07c"].forEach((color, i) => dot(pen, 22 + i * 22, 20, 7, color));
    round(pen, 104, 7, 410, 26, 13, "#fff");
    pen.fillStyle = INK;
    pen.font = '500 16px "DM Mono", monospace';
    pen.textAlign = "left";
    pen.fillText(name.slice(0, Math.floor(since / 2)), 120, 26);
    round(pen, 628, 48, 7, 324, 4, "#0001");
    round(pen, 628, 48 + down / 700 * 220, 7, 104, 4, "#b8abc6");
    // The mouse pointer.
    const x = 420 + Math.sin(own * .013) * 120;
    const y = 220 + Math.sin(own * .019) * 70;
    pen.fillStyle = "#1d1230";
    pen.strokeStyle = "#fff";
    pen.lineWidth = 3;
    pen.beginPath();
    [[0, 0], [0, 25], [6, 19], [11, 29], [16, 27], [11, 17], [19, 17]].forEach(([dx, dy]) => pen.lineTo(x + dx, y + dy));
    pen.closePath();
    pen.stroke();
    pen.fill();
    texture.needsUpdate = true;
  } };
}

// ---- Phone ----

// ---- Phone: a feed that somebody scrolls, and short videos ----

const POSTS = [["#ff9a4a", "#ffd45e", "#c93a5c"], ["#4aa9f0", "#c5ecff", "#2f8456"], ["#7a5cff", "#ff9ac0", "#3a1a6b"], ["#2fb8a8", "#fff1b8", "#1c6b72"], ["#ff5c7c", "#ffc9a0", "#7a2350"]];

function feed(pen, w) {
  pen.fillStyle = "#fffafc";
  pen.fillRect(0, 0, w, 1000);
  POSTS.forEach(([main, light, dark], i) => {
    const y = 10 + i * 196;
    dot(pen, 24, y + 14, 12, main);
    round(pen, 44, y + 5, 66, 8, 4, "#3a2a50");
    round(pen, 44, y + 18, 40, 6, 3, "#c9bcd4");
    pen.save();
    pen.beginPath();
    pen.roundRect(10, y + 36, w - 20, 118, 12);
    pen.clip();
    const sky = pen.createLinearGradient(0, y + 36, 0, y + 154);
    sky.addColorStop(0, main);
    sky.addColorStop(1, light);
    pen.fillStyle = sky;
    pen.fillRect(10, y + 36, w - 20, 118);
    dot(pen, 50 + i * 22, y + 72, 15, "#fff6d8");
    dot(pen, 50, y + 176, 78, dark, 50);
    dot(pen, 140, y + 184, 74, dark, 66);
    pen.restore();
    heart(pen, 22, y + 168, .900, i % 2 ? "#c9bcd4" : "#ff3f62");
    round(pen, 40, y + 164, 70, 7, 3, "#c9bcd4");
  });
}

function heart(pen, x, y, size, color) {
  pen.fillStyle = color;
  pen.beginPath();
  pen.moveTo(x, y + 8 * size);
  pen.bezierCurveTo(x - 14 * size, y - 2 * size, x - 6 * size, y - 11 * size, x, y - 4 * size);
  pen.bezierCurveTo(x + 6 * size, y - 11 * size, x + 14 * size, y - 2 * size, x, y + 8 * size);
  pen.fill();
}

// A ball that jumps, a fish, and a cup of tea: one short video after the other.
function short(pen, w, h, kind, t) {
  const [main, light, dark] = POSTS[(kind * 2 + 1) % 5];
  pen.fillStyle = fade(pen, h, dark, main, light);
  pen.fillRect(0, 0, w, h);

  if (kind % 2) {
    const up = Math.abs(Math.sin(t * .070));
    dot(pen, w / 2, 262, 40 - up * 16, "#0003", 9 - up * 3);
    dot(pen, w / 2, 226 - up * 112, 32 + (1 - up) * 3, "#ffd45e", 32 - (1 - up) * 5);
    dot(pen, w / 2 - 10, 216 - up * 112, 4, INK);
    dot(pen, w / 2 + 10, 216 - up * 112, 4, INK);
  } else {
    const x = w / 2 + Math.sin(t * .030) * 34;
    const y = 180 + Math.sin(t * .050) * 18;
    const way = Math.cos(t * .030) > 0 ? 1 : -1;
    pen.fillStyle = "#ff8a3c";
    pen.beginPath();
    pen.moveTo(x - way * 24, y);
    pen.lineTo(x - way * 56, y - 20 + Math.sin(t * .200) * 6);
    pen.lineTo(x - way * 56, y + 20 + Math.sin(t * .200) * 6);
    pen.fill();
    dot(pen, x, y, 34, "#ffab4a", 24);
    dot(pen, x + way * 16, y - 5, 5, INK);

    for (let i = 0; i < 6; i++) {
      dot(pen, 20 + i * 29, h - (t * (.700 + i * .130) + i * 70) % h, 3 + i % 3, "#fff8");
    }
  }

  // The buttons at the side, and a heart that goes up.
  heart(pen, w - 20, 210, 1.100, "#fff");
  dot(pen, w - 20, 246, 9, "#fff");
  round(pen, w - 29, 266, 18, 13, 5, "#fff");
  round(pen, 14, h - 46, 84, 8, 4, "#fff");
  round(pen, 14, h - 32, 116, 6, 3, "#fffa");
  round(pen, 0, h - 5, w * ((t % 330) / 330), 5, 0, "#ff3f62");
  const rise = t % 110;

  if (rise < 60) {
    pen.globalAlpha = 1 - rise / 60;
    heart(pen, w - 20 + Math.sin(rise * .150) * 7, 196 - rise * 1.400, 1.200, "#ff3f62");
    pen.globalAlpha = 1;
  }
}

// `rest` is the number of steps between two pictures. A phone that is far away needs only a few.
export function phone(rest = 2) {
  const [w, h] = [180, 380];
  const texture = picture(w * 1.500, h * 1.500, () => {});
  const pen = texture.image.getContext("2d");
  const sheet = picture(w * 1.500, 1500, (own) => {
    own.scale(1.500, 1.500);
    feed(own, w);
  }).image;
  const soft = (part) => part * part * (3 - 2 * part);
  let last = -9;
  return { texture, show(clock) {
    if (clock - last < rest && clock >= last) {
      return;
    }

    last = clock;
    pen.setTransform(1.500, 0, 0, 1.500, 0, 0);
    const since = clock % 1650;

    if (since < 660) {
      // The thumb moves the feed in jumps.
      const step = Math.floor(since / 110);
      const down = Math.min(620, (Math.max(0, step - 1) + (step ? soft(Math.min(1, (since % 110) / 30)) : 0)) * 124);
      pen.drawImage(sheet, 0, down * 1.500, w * 1.500, 340 * 1.500, 0, 40, w, 340);
      pen.fillStyle = "#fff";
      pen.fillRect(0, 0, w, 40);
      round(pen, 12, 340, w - 24, 30, 15, "#1d1230ee");
      ["#ff5c7c", "#fff", "#fff", "#fff"].forEach((color, i) => dot(pen, 36 + i * 36, 355, 6, color));
    } else {
      const own = since - 660;
      const kind = Math.floor(own / 330);
      const move = soft(Math.min(1, (own % 330) / 26));
      short(pen, w, h, kind, own % 330);

      // The next video pushes the one before it away.
      if (move < 1 && kind) {
        pen.drawImage(texture.image, 0, 0, w * 1.500, h * 1.500, 0, (1 - move) * h, w, h);
        pen.save();
        pen.beginPath();
        pen.rect(0, 0, w, (1 - move) * h);
        pen.clip();
        pen.translate(0, -move * h);
        short(pen, w, h, kind - 1, 329);
        pen.restore();
      }
    }

    round(pen, 60, 12, 60, 18, 9, "#0a0712");
    texture.needsUpdate = true;
  } };
}
