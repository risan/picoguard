import * as T from "three";
import { KINDS, TINT, makeCreature, makeFlat, hammer, makeGhost, makePico } from "./actors.js";
import { DISPLAY, group, picture, sculpt, star } from "./kit.js";
import { makeComputer, makePhone, makeTv } from "./stage.js";
import { makeView } from "./view.js";

// Draws the same characters as strips of small pictures, for the rest of the page. See pictures.mjs.
const TILT = .235;
const DISTANCE = 17;
const DARK = "#2a0f2b";
const RED = "#dc2640";
const PI = Math.PI;

// These two are only in the line-up, not in the game.
KINDS.app = (p) => {
  p.box(.640, .960, .160, .070, DARK, 0, .500, 0).box(.550, .840, .170, .040, "#9fd2ff", 0, .500, .004).box(.170, .030, .176, .010, DARK, 0, .890, .004);
  p.ring(.400, .040, PI, "#2f6fc4", 0, .620, -.010, 0, 0, 0, 1, 1.050, 1);

  for (const side of [-1, 1]) {
    p.ball(.095, .170, .150, RED, side * .390, .560, 0).ball(.050, .130, .110, "#ff7a86", side * .440, .560, .020);
    p.ball(.052, .052, .024, RED, side * .040, .240, .096);
  }

  p.cone(.082, .110, 4, RED, 0, .180, .094, PI, 0, 0, 1, 1, .250).ring(.080, .017, PI * .900, DARK, 0, .440, .094, 0, 0, PI * 1.050);
  return { y: .590, z: .090, apart: .130 };
};
KINDS.tube = (p, extra) => {
  p.box(1.040, .720, .180, .060, DARK, 0, .360, 0).box(.920, .540, .190, .030, "#9fd2ff", 0, .400, .004).box(.920, .045, .200, 0, "#6d3f5e", 0, .080, .006).box(.560, .045, .206, 0, RED, -.180, .080, .008);

  for (const side of [-1, 1]) {
    p.rod(.036, .036, .300, DARK, side * .620, .260, 0, 0, 0, side * .550).ball(.075, .080, .070, "#fff", side * .705, .130, .010);
  }

  p.ring(.062, .017, PI * .900, DARK, 0, .440, .100, 0, 0, .160).box(.480, .300, .080, .040, "#ffc93f", .110, .870, 0, 0, 0, -.120);
  extra.panels.push([.330, .170, picture(128, 66, (pen, w, h) => {
    pen.fillStyle = "#ffc93f";
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = DARK;
    pen.font = `56px ${DISPLAY}`;
    pen.textAlign = "center";
    pen.fillText("AD", w / 2, 54);
  }), .110, .865, .044]);
  return { y: .570, z: .100, apart: .210 };
};
Object.assign(TINT, { app: "#2f6fc4", tube: "#2a0f2b" });

// A row of frames, with two dots for every CSS pixel. `dots` is the number of CSS pixels in one unit of the 3D world.
function strip(width, height, dots, ground, frames) {
  const own = document.createElement("canvas");
  const view = makeView(own);
  const { camera } = view;
  camera.fov = T.MathUtils.radToDeg(2 * Math.atan(height / (2 * dots * DISTANCE)));
  camera.aspect = width / height;
  camera.position.set(0, Math.sin(TILT) * DISTANCE, Math.cos(TILT) * DISTANCE);
  camera.rotation.set(-TILT, 0, 0);
  camera.setViewOffset(width, height, 0, ground - height / 2, width, height);
  view.resize(width, height, dots, 2);
  const sheet = document.createElement("canvas");
  sheet.width = width * 2 * frames.length;
  sheet.height = height * 2;
  const pen = sheet.getContext("2d");
  frames.forEach((frame, i) => {
    const scene = new T.Scene();
    const sun = new T.DirectionalLight("#fff0d4", 2.300);
    sun.position.set(5, 9, 11);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 3, bottom: -1, near: 4, far: 24 });
    sun.shadow.normalBias = .020;
    sun.shadow.radius = 3;
    const rim = new T.DirectionalLight("#9fcfff", .900);
    rim.position.set(-6, 5, -6);
    scene.add(new T.HemisphereLight("#f4f6ff", "#e0b8a8", 1.600), sun, rim, frame());
    view.draw(scene);
    pen.drawImage(own, i * width * 2, 0);
  });
  return sheet.toDataURL("image/webp", .860);
}

const STEPS = 8;
const rest = { right: .750, held: 2.350, left: .620, wideR: .620, wideL: .300, lean: 0, turn: .420, swing: 0, bob: 0, tilt: .420, squash: 0, visor: 1 };

function guard(face) {
  const pico = makePico();
  Object.entries(pico.looks).forEach(([name, mesh]) => {
    mesh.visible = name === face || name === "smile";
  });
  pico.pose(rest, 1, 20);
  pico.root.position.x = -.100;
  return pico.root;
}

function creature(kind, i) {
  const { root, body, left, right, wings } = makeCreature(kind);
  const step = i / STEPS * PI * 2;
  wings.forEach((wing) => {
    wing.visible = false;
  });
  root.rotation.y = .180;
  body.position.y = .200 + Math.abs(Math.sin(step)) * .070;
  body.rotation.z = Math.sin(step) * .070;
  left.rotation.x = Math.sin(step) * .700;
  right.rotation.x = -Math.sin(step) * .700;
  return root;
}

// Two arms that make a large X: "no, not possible".
function hands() {
  const root = group();

  for (const side of [-1, 1]) {
    const arm = group(root, side * -.030, .520, side * .110);
    arm.rotation.z = side * .720;
    const p = sculpt().feel(.300).rod(.105, .130, .620, RED, 0, -.300, 0).rod(.135, .135, .090, "#ffc93f", 0, -.010, 0).rod(.150, .150, .110, "#fffdf8", 0, .080, 0);
    // A glove with four fingers and a thumb.
    p.ball(.165, .180, .095, "#fffdf8", 0, .270, 0);
    [[-.115, .400, .230], [-.040, .440, .070], [.040, .440, -.070], [.115, .400, -.230]].forEach(([x, y, lean]) => p.add(new T.CapsuleGeometry(.047, .150, 8, 16), "#fffdf8", x, y, .010, 0, 0, lean));
    p.add(new T.CapsuleGeometry(.050, .110, 8, 16), "#fffdf8", side * .185, .270, .020, 0, 0, side * -.900);
    p.done(arm);
  }

  return root;
}

// ---- The scale that compares the memory ----

function block(color, light) {
  const root = group();
  sculpt().feel(.700).box(1, 1, 1, .120, color, 0, .500, 0).box(.660, .660, .040, .016, light, 0, .500, .490).done(root);
  return root;
}

function plank() {
  const root = group();
  const p = sculpt().feel(.200, .350).box(10.600, .260, 1, .060, "#c98648", 0, 0, 0).feel(.450);
  [-5.150, -.900, .900, 5.150].forEach((x) => p.box(.220, .290, 1.040, .030, "#ffc93f", x, 0, 0));
  [-5.150, 5.150].forEach((x) => p.ball(.050, .050, .030, "#a86d14", x, 0, .530));
  p.done(root);
  return root;
}

// A small castle tower carries the plank.
function foot() {
  const root = group();
  const p = sculpt().feel(.050, .500);

  for (let row = 0; row < 5; row++) {
    const wide = .640 - row * .050;

    for (let i = 0; i < 9; i++) {
      const turn = (i + row % 2 * .500) / 9 * PI * 2;
      p.box(wide * .690, .172, .200, .030, ["#cfc3d2", "#c2b4c8", "#d9cfdb"][(i + row) % 3], Math.sin(turn) * wide, .090 + row * .180, Math.cos(turn) * wide, 0, turn, 0);
    }
  }

  p.rod(.420, .560, .880, "#a898ae", 0, .440, 0).feel(.500).rod(.200, .200, 1.100, "#ffc93f", 0, .960, 0, PI / 2).cut(star(.140), .030, RED, 0, .960, .550);
  p.done(root);
  return root;
}

function device(make, clock) {
  const root = group();
  root.rotation.y = -.340;
  make(root, clock);
  return root;
}

const DEVICES = {
  tv: [112, 84, 40, 8, (root) => {
    makeTv(root, 0, .930).channel.show(1500);
    sculpt().feel(.300).box(1.100, .050, .420, .020, "#2b2733", 0, .025, 0).box(.160, .260, .070, .010, "#2b2733", 0, .150, -.030).done(root);
  }],
  pc: [112, 84, 60, 8, (root) => {
    makeComputer(root, -.260, 0, 0).pages.show(300);
    const p = sculpt().feel(.500).box(.400, .860, .620, .030, "#2b2140", .760, .430, -.050).box(.330, .780, .012, 0, "#0d0a16", .760, .430, .264);
    ["#ff5fb0", "#8f7bff", "#3fd0ff"].forEach((color, i) => p.ring(.092, .020, PI * 2, color, .760, .680 - i * .250, .276).ball(.070, .070, .010, color, .760, .680 - i * .250, .272).ball(.028, .028, .020, "#0a0712", .760, .680 - i * .250, .280));
    p.done(root);
  }],
  phone: [112, 84, 126, 8, (root) => {
    makePhone(root, 0, .290).phone.rotation.x = -.060;
  }],
};

// ---- Clouds: many soft balls that grow together, seen in the light of the sun ----

const cloudShader = `
precision highp float;
uniform vec4 balls[110];
uniform vec2 size;

float away(vec3 p) {
  float near = 9.0;

  for (int i = 0; i < 110; i++) {
    float own = length(p - balls[i].xyz) - balls[i].w;
    float mixed = max(0.075 - abs(near - own), 0.0) / 0.075;
    near = min(near, own) - mixed * mixed * 0.01875;
  }

  // The lower side is almost flat.
  float flat_ = -p.y - 0.52;
  float mixed = max(0.24 - abs(near - flat_), 0.0) / 0.24;
  return max(near, flat_) + mixed * mixed * 0.06;
}

void main() {
  vec2 at = (gl_FragCoord.xy / size - 0.5) * vec2(4.6, 3.312);
  vec3 p = vec3(at, 3.0);
  float gone = 0.0;
  float close = 9.0;

  for (int i = 0; i < 110; i++) {
    float own = away(p);
    close = min(close, own);

    if (own < 0.002 || gone > 6.0) {
      break;
    }

    p.z -= own * 0.9;
    gone += own * 0.9;
  }

  float alpha = 1.0 - smoothstep(0.002, 0.030, close);
  vec2 e = vec2(0.020, 0.0);
  vec3 side = normalize(vec3(away(p + e.xyy) - away(p - e.xyy), away(p + e.yxy) - away(p - e.yxy), away(p + e.yyx) - away(p - e.yyx)));
  vec3 sun = normalize(vec3(0.45, 0.85, 0.60));
  float light = dot(side, sun) * 0.5 + 0.5;
  float open = 0.0;
  float shadow = 0.0;

  for (int i = 1; i < 9; i++) {
    float far = float(i) * 0.060;
    open += clamp(away(p + side * far) / far, 0.0, 1.0) / 8.0;
    shadow += clamp(away(p + side * 0.05 + sun * far * 1.8) / far * 1.6, 0.0, 1.0) / 8.0;
  }

  light = light * (0.45 + 0.55 * shadow) * (0.35 + 0.65 * open);
  vec3 seen = mix(vec3(0.53, 0.68, 0.93), vec3(0.80, 0.88, 0.99), smoothstep(0.05, 0.42, light));
  seen = mix(seen, vec3(1.0, 0.995, 0.985), smoothstep(0.34, 0.74, light));
  // Warm light from the ground.
  seen += vec3(0.10, 0.045, 0.02) * max(0.0, -side.y);
  gl_FragColor = vec4(min(seen, vec3(1.0)) * alpha, alpha);
}`;

function cloud(seed, lumps, wide, high) {
  const luck = (i, k) => {
    const far = Math.sin(i * 91.7 + k * 47.3 + seed * 13.1) * 9631.7;
    return far - Math.floor(far);
  };
  // Every cloud has some towers of its own. Smaller balls sit on the larger ones.
  const large = Array.from({ length: lumps * 3 }, (_, i) => {
    const own = i % lumps;
    const up = Math.floor(i / lumps) / 2;
    const x = ((own + .250 + luck(own, 1) * .500) / lumps * 2 - 1) * wide;
    const top = high * (.300 + luck(own, 2) * .700) * (1 - .550 * (x / wide) ** 2);
    return new T.Vector4(x + (luck(i, 4) - .500) * .240, -.380 + up * top, (luck(i, 5) - .500) * .400, (.430 + luck(own, 3) * .140) * (1 - up * .400));
  });
  const balls = Array.from({ length: 110 }, (_, i) => {
    if (i < large.length) {
      return large[i];
    }

    const from = large[i % large.length];
    const turn = luck(i, 6) * PI * 2;
    const front = luck(i, 7) * 1.300 - .300;
    const out = Math.sqrt(Math.max(0, 1 - front * front));
    const size = from.w * (.240 + luck(i, 8) * .280);
    return new T.Vector4(from.x + Math.cos(turn) * out * from.w, from.y + Math.sin(turn) * out * from.w, from.z + front * from.w, size);
  });
  const width = 1280;
  const height = 922;
  const canvas = document.createElement("canvas");
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true });
  renderer.setSize(width, height, false);
  const scene = new T.Scene();
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.RawShaderMaterial({ vertexShader: "attribute vec3 position; void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: cloudShader, blending: T.NoBlending,
    uniforms: { balls: { value: balls }, size: { value: new T.Vector2(width, height) } } })));
  scene.children[0].frustumCulled = false;
  renderer.render(scene, new T.Camera());
  const small = document.createElement("canvas");
  small.width = width / 2;
  small.height = height / 2;
  const pen = small.getContext("2d");
  pen.imageSmoothingQuality = "high";
  pen.drawImage(canvas, 0, 0, small.width, small.height);
  renderer.dispose();
  return small.toDataURL("image/webp", .880);
}

window.clouds = () => ({ "cloud-1": cloud(1, 4, 1.300, 1.100), "cloud-2": cloud(5, 3, 1, 1.150), "cloud-3": cloud(9, 6, 1.700, .550), "cloud-4": cloud(14, 5, 1.500, 1.300) });

window.pictures = () => document.fonts.load(`40px ${DISPLAY}`).then(() => document.fonts.load('24px "DM Mono"')).then(() => {
  const made = {};
  const steps = Array.from({ length: STEPS }, (_, i) => i);

  for (const kind of ["ad", "spy", "germ", "mask", "app", "tube"]) {
    made[`cast-${kind}`] = strip(180, 190, 112, 22, [...steps.map((i) => () => creature(kind, i)), () => {
      const flat = makeFlat(kind);
      flat.scale.setScalar(.950);
      return flat;
    }]);
  }

  // Pico with open and with shut eyes.
  made["cast-pico"] = strip(300, 340, 90, 40, ["open", "shut"].map((face) => () => guard(face)));
  made["cast-ghost"] = strip(100, 120, 118, 14, [() => {
    const { root, show } = makeGhost("mask");
    show(10, .950);
    return root;
  }]);
  // The mouse pointer in the line-up.
  made.hammer = strip(200, 200, 176, 18, [() => {
    const root = group();
    const tool = hammer();
    tool.rotation.set(0, PI / 2 - .300, PI, "ZYX");
    root.add(tool);
    return root;
  }]);
  // What the mouse shows on the ad that nobody can block.
  made.hands = strip(200, 200, 176, 10, [hands]);
  Object.entries(DEVICES).forEach(([name, [width, height, dots, ground, make]]) => {
    made[`device-${name}`] = strip(width, height, dots, ground, [() => device(make)]);
  });
  made["block-ours"] = strip(64, 80, 60, 5, [() => block("#e0263f", "#ff5c70")]);
  made["block-other"] = strip(64, 80, 60, 5, [() => block("#2a78d2", "#5ba6f2")]);
  made.plank = strip(1100, 60, 100, 30, [plank]);
  made.foot = strip(160, 130, 100, 14, [foot]);
  return made;
});
