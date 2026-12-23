import * as T from "three";
import { KINDS, TINT, makeCreature, makeFlat, hammer, makeGhost, makePico } from "./actors.js";
import { DISPLAY, group, picture } from "./kit.js";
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

  // The arms make a large X: "no, not possible".
  for (const side of [-1, 1]) {
    const z = side > 0 ? .330 : .250;
    p.rod(.042, .042, .300, DARK, side * .450, .110, .170, PI / 2, 0, side * -.350).ball(.052, .052, .052, DARK, side * .395, .062, z);
    p.rod(.042, .042, .620, DARK, side * .110, .190, z, 0, 0, side * 1.150).ball(.095, .110, .080, "#fff", side * -.200, .325, z + .010).ball(.034, .062, .036, "#fff", side * -.130, .390, z + .020, 0, 0, side * -.500);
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
  return made;
});
