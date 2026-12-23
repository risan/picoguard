import * as T from "three";
import { KINDS, TINT, makeCreature, makeFlat, hammer, makeGhost, makePico } from "./actors.js";
import { DISPLAY, group, picture, sculpt, star } from "./kit.js";
import { DEVICES, SIZE, still } from "./devices.js";
import { aimView, makeView, studio } from "./view.js";

// Draws the same characters as strips of small pictures, for the rest of the page. See pictures.mjs.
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
// The ad of YouTube, sad or happy.
const tube = (glad) => (p, extra) => {
  p.box(1.040, .720, .180, .060, DARK, 0, .360, 0).box(.920, .540, .190, .030, "#9fd2ff", 0, .400, .004).box(.920, .045, .200, 0, "#6d3f5e", 0, .080, .006).box(.560, .045, .206, 0, RED, -.180, .080, .008);

  for (const side of [-1, 1]) {
    const up = glad ? 1 : -1;
    p.rod(.036, .036, .240, DARK, side * .590, .330 + up * .070, 0, 0, 0, side * -up * .650).ball(.072, .076, .070, "#fff", side * .670, .330 + up * .190, .010);
  }

  if (glad) {
    // It laughs, because nothing can hit it.
    p.cut(new T.Shape().moveTo(-.120, 0).absarc(0, 0, .120, PI, PI * 2), .012, DARK, 0, .420, .094).ball(.060, .045, .020, "#ff5c78", 0, .345, .104);
  } else {
    p.ring(.062, .017, PI * .900, DARK, 0, .400, .100, 0, 0, .160);
  }

  p.box(.480, .300, .080, .040, "#ffc93f", .110, .870, 0, 0, 0, -.120);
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
KINDS.tube = tube(false);
KINDS.glad = tube(true);
Object.assign(TINT, { app: "#2f6fc4", tube: "#2a0f2b" });

// A row of frames, with two dots for every CSS pixel. `dots` is the number of CSS pixels in one unit of the 3D world.
function strip(width, height, dots, ground, frames) {
  const own = document.createElement("canvas");
  const view = makeView(own);
  aimView(view, width, height, dots, ground);
  view.resize(width, height, dots, 2);
  const sheet = document.createElement("canvas");
  sheet.width = width * 2 * frames.length;
  sheet.height = height * 2;
  const pen = sheet.getContext("2d");
  frames.forEach((frame, i) => {
    const scene = new T.Scene();
    scene.add(...studio(2048, Math.max(3, height / dots * 1.200)), frame());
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

// A dome of glass stands over the ad of YouTube: everybody sees it, and nobody can reach it.
function underGlass(inside) {
  const root = group();
  root.scale.setScalar(.930);
  root.position.y = .050;
  inside.scale.setScalar(.840);
  inside.position.y = .050;
  inside.rotation.y = .120;
  root.add(inside);
  sculpt().feel(.500).rod(.790, .800, .080, "#7a4526", 0, .020, 0).rod(.770, .770, .040, "#ffc93f", 0, .070, 0).ball(.062, .062, .062, "#ffc93f", 0, 1.490, 0).rod(.030, .050, .060, "#ffc93f", 0, 1.430, 0).done(root);
  const side = [[.745, .080], [.745, .700]];

  for (let i = 1; i <= 20; i++) {
    side.push([Math.cos(i / 20 * PI / 2) * .745, .700 + Math.sin(i / 20 * PI / 2) * .720]);
  }

  const glass = new T.Mesh(new T.LatheGeometry(side.map(([x, y]) => new T.Vector2(x, y)), 64), new T.ShaderMaterial({ transparent: true, depthWrite: false,
    vertexShader: "varying vec3 way, eye; void main() { vec4 at = modelViewMatrix * vec4(position, 1.0); way = normalMatrix * normal; eye = -at.xyz; gl_Position = projectionMatrix * at; }",
    fragmentShader: `
      varying vec3 way, eye;
      void main() {
        vec3 side = normalize(way);
        float rim = 1.0 - abs(dot(side, normalize(eye)));
        // Two bright stripes, like a window that is mirrored in the glass.
        float left = (1.0 - smoothstep(0.0, 0.05, abs(side.x + 0.66) - 0.07)) * (1.0 - smoothstep(0.40, 0.62, side.y));
        float small = (1.0 - smoothstep(0.0, 0.03, abs(side.x + 0.86) - 0.015)) * (1.0 - smoothstep(0.30, 0.50, side.y));
        float right = (1.0 - smoothstep(0.0, 0.04, abs(side.x - 0.80) - 0.03)) * (1.0 - smoothstep(0.10, 0.30, side.y)) * 0.6;
        float shine = clamp(left + small + right, 0.0, 1.0);
        gl_FragColor = vec4(mix(vec3(0.42, 0.66, 0.88), vec3(1.0), max(shine, 1.0 - smoothstep(0.4, 0.7, rim))) * 0.5, 0.10 + pow(rim, 2.2) * 0.80 + shine * 0.55);
      }` }));
  root.add(glass);
  return root;
}

// ---- The scale that compares the memory ----

function block(color, light) {
  const root = group();
  sculpt().feel(.700).box(1, 1, 1, .120, color, 0, .500, 0).box(.660, .660, .040, .016, light, 0, .500, .490).done(root);
  return root;
}

const PLUM = "#7a2c52";

// The foot is a small castle tower, and a post of stone carries the beam.
function stand() {
  const root = group();
  const p = sculpt().feel(.050, .500);

  for (let row = 0; row < 3; row++) {
    const wide = 1.080 - row * .160;

    for (let i = 0; i < 13; i++) {
      const turn = (i + row % 2 * .500) / 13 * PI * 2;
      p.box(wide * .480, .172, .200, .030, ["#cfc3d2", "#c2b4c8", "#d9cfdb"][(i + row) % 3], Math.sin(turn) * wide, .090 + row * .180, Math.cos(turn) * wide, 0, turn, 0);
    }
  }

  p.rod(.720, .980, .500, "#a898ae", 0, .250, 0).feel(.450);
  p.spin([[0, .480], [.560, .480], [.560, .560], [.330, .660], [.200, .860], [.150, 1.100], [.130, 3.900], [.190, 4.020], [.190, 4.100], [0, 4.100]], PLUM);
  [.900, 2.400, 3.880].forEach((y) => p.rod(.190, .190, .100, "#ffc93f", 0, y, 0));
  p.done(root);
  return root;
}

// The beam turns around its middle, which is at the height of the ground of its picture.
function beam() {
  const root = group();
  const p = sculpt().feel(.250, .300);

  for (const side of [-1, 1]) {
    p.add(new T.CylinderGeometry(.070, .150, 3.100, 26), "#c98648", side * 1.620, 0, 0, 0, 0, side * -PI / 2);
  }

  p.feel(.550);
  [-1, 1].forEach((side) => p.rod(.100, .100, .120, "#ffc93f", side * 3.160, 0, 0, 0, 0, PI / 2).ball(.110, .110, .110, "#ffc93f", side * 3.300, 0, 0).rod(.135, .135, .090, "#ffc93f", side * .900, 0, 0, 0, 0, PI / 2));
  p.rod(.300, .300, .340, "#ffc93f", 0, 0, 0, PI / 2).rod(.235, .235, .370, RED, 0, 0, 0, PI / 2).cut(star(.170), .030, "#ffe9a8", 0, 0, .186).ball(.090, .130, .090, "#ffc93f", 0, .390, 0);
  p.done(root);
  return root;
}

// A pan hangs from its ring on three chains. The ring is 3.3 above the plate.
function pan() {
  const root = group();
  const p = sculpt().feel(.450).spin([[0, -.280], [.500, -.260], [1.300, -.150], [1.800, 0], [1.860, .020], [1.800, .030], [1.300, -.060], [0, -.060]], PLUM).ring(1.830, .040, PI * 2, "#ffc93f", 0, .015, 0, PI / 2).ball(.110, .090, .110, "#ffc93f", 0, -.310, 0);
  const top = new T.Vector3(0, 3.200, 0);

  for (const turn of [PI / 2, -PI / 2, PI]) {
    const from = new T.Vector3(Math.sin(turn) * 1.830, .020, Math.cos(turn) * 1.830);
    const way = top.clone().sub(from);
    const links = Math.round(way.length() / .125);
    const own = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), way.clone().normalize());

    for (let i = 0; i < links; i++) {
      const at = from.clone().addScaledVector(way, (i + .500) / links);
      const { x, y, z } = new T.Euler().setFromQuaternion(own.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), i % 2 * PI / 2)));
      p.add(new T.TorusGeometry(.042, .015, 8, 16), "#5b1f3e", at.x, at.y, at.z, x, y, z, 1, 1.700, 1);
    }
  }

  p.ring(.085, .026, PI * 2, "#ffc93f", 0, 3.260, 0).done(root);
  return root;
}

function feather() {
  const root = group();
  const p = sculpt().feel(.100);
  // The quill is a soft curve, and thin barbs stand along it.
  const curve = new T.QuadraticBezierCurve3(new T.Vector3(-.900, -.050, 0), new T.Vector3(0, -.180, 0), new T.Vector3(.860, .240, 0));
  p.add(new T.TubeGeometry(curve, 30, .017, 8), PLUM);

  for (let i = 0; i < 46; i++) {
    const t = .200 + i / 45 * .800;
    const at = curve.getPoint(t);
    const way = curve.getTangent(t);
    const lean = Math.atan2(way.y, way.x);
    const long = .250 * Math.sin(Math.min(1, (t - .160) * 1.700) * PI * .500) * (t > .820 ? Math.sqrt((1.030 - t) / .210) : 1);

    for (const side of [-1, 1]) {
      const turn = lean + side * (.900 - t * .300);
      const gap = i % 13 === 6 && side > 0 ? .550 : 1;
      p.ball(long * gap / 2, .021, .010, ["#ffffff", "#e9d8f2", "#c9a9dc"][(i + (side > 0 ? 1 : 0)) % 3], at.x + Math.cos(turn) * long * gap / 2, at.y + Math.sin(turn) * long * gap / 2, side * .010 + i % 2 * .006, 0, 0, turn);
    }
  }

  p.done(root);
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
    const glass = kind === "tube";
    made[`cast-${kind}`] = strip(180, 190, 112, 22, [...steps.map((i) => () => glass ? underGlass(creature(kind, i)) : creature(kind, i)), () => {
      if (glass) {
        return underGlass(creature("glad", 1));
      }

      const flat = makeFlat(kind);
      flat.scale.setScalar(.950);
      return flat;
    }]);
  }

  // Pico with open and with shut eyes.
  made["cast-pico"] = strip(300, 340, 90, 40, ["open", "shut"].map((face) => () => guard(face)));
  made["cast-ghost"] = strip(120, 130, 104, 34, [() => {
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
  Object.entries(DEVICES).forEach(([name, { dots }]) => {
    made[`device-${name}`] = strip(...SIZE, dots, 8, [() => still(name)]);
  });
  made["block-ours"] = strip(64, 80, 60, 5, [() => block("#e0263f", "#ff5c70")]);
  made["block-other"] = strip(64, 80, 60, 5, [() => block("#2a78d2", "#5ba6f2")]);
  made["scale-stand"] = strip(260, 470, 100, 40, [stand]);
  made["scale-beam"] = strip(720, 120, 100, 50, [beam]);
  made["scale-pan"] = strip(400, 420, 100, 70, [pan]);
  made.feather = strip(200, 100, 100, 46, [feather]);
  return made;
});
