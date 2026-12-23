import * as T from "three";
import { KINDS, POSES, TINT, makeCreature, makeFlat, makeGhost, makePico } from "./actors.js";
import { DISPLAY, picture } from "./kit.js";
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
  p.box(.170, .036, .020, .010, DARK, 0, .290, .104).box(.480, .300, .080, .040, "#ffc93f", .110, .870, 0, 0, 0, -.120);
  extra.panels.push([.330, .170, picture(128, 66, (pen, w, h) => {
    pen.fillStyle = "#ffc93f";
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = DARK;
    pen.font = `56px ${DISPLAY}`;
    pen.textAlign = "center";
    pen.fillText("AD", w / 2, 54);
  }), .110, .865, .044]);
  return { y: .450, z: .100, apart: .180 };
};
Object.assign(TINT, { app: "#2f6fc4", tube: "#2a0f2b" });

// A row of frames. `dots` is the number of pixels in one unit of the 3D world.
function strip(width, height, dots, ground, frames) {
  const own = document.createElement("canvas");
  const view = makeView(own);
  const { camera } = view;
  camera.fov = T.MathUtils.radToDeg(2 * Math.atan(height / (2 * dots * DISTANCE)));
  camera.aspect = width / height;
  camera.position.set(0, Math.sin(TILT) * DISTANCE, Math.cos(TILT) * DISTANCE);
  camera.rotation.set(-TILT, 0, 0);
  camera.setViewOffset(width, height, 0, ground - height / 2, width, height);
  view.resize(width, height, 1);
  const sheet = document.createElement("canvas");
  sheet.width = width * frames.length;
  sheet.height = height;
  const pen = sheet.getContext("2d");
  frames.forEach((frame, i) => {
    const scene = new T.Scene();
    const sun = new T.DirectionalLight("#fff0d8", 1.950);
    sun.position.set(5, 9, 11);
    scene.add(new T.HemisphereLight("#fff1f4", "#e9a0b4", 1.450), sun, frame());
    view.draw(scene);
    pen.drawImage(own, i * width, 0);
  });
  return sheet.toDataURL("image/webp", .860);
}

const STEPS = 8;
const rest = { right: .750, held: 2.350, left: .620, wideR: .620, wideL: .300, lean: 0, turn: .420, swing: 0, bob: 0, tilt: .420, squash: 0, visor: 1 };

function guard(pose, face, mouth, dir = 1) {
  const pico = makePico();
  Object.entries(pico.looks).forEach(([name, mesh]) => {
    mesh.visible = name === face || name === mouth;
  });
  pico.pose({ ...rest, ...pose }, dir, 20);
  pico.root.position.x = -.100;
  return pico.root;
}

const walk = (i) => {
  const stride = i / STEPS * PI * 2;
  return { swing: Math.sin(stride) * .720, bob: Math.abs(Math.cos(stride)) * .070, left: .600 - Math.sin(stride) * .300, lean: .080, turn: .800, right: .450, held: 3.050, wideR: .750 };
};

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

  // Pico: standing, blinking, walking, and then the hammer up and down.
  made["cast-pico"] = strip(300, 340, 90, 40, [() => guard({}, "open", "smile"), () => guard({}, "shut", "smile"), ...steps.map((i) => () => guard(walk(i), "open", "smile")),
    () => guard({ ...POSES.wind, turn: 1.050 }, "open", "shout"), () => guard({ ...POSES.hit, turn: 1.220 }, "shut", "shout")]);
  made["cast-ghost"] = strip(100, 120, 118, 14, [() => {
    const { root, show } = makeGhost("mask");
    show(10, .950);
    return root;
  }]);
  return made;
});
