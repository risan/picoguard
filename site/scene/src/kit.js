import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const noise = `
varying vec3 spotAt;
varying vec2 vFeel;

float speck(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

float cloudy(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(speck(i), speck(i + vec3(1, 0, 0)), f.x), mix(speck(i + vec3(0, 1, 0)), speck(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(speck(i + vec3(0, 0, 1)), speck(i + vec3(1, 0, 1)), f.x), mix(speck(i + vec3(0, 1, 1)), speck(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}`;

// Makes plain colors look like a toy: a soft light at the rim, a studio light in shiny parts, and fine
// spots in rough ones. `feel` holds how shiny and how rough each part is.
function toy(material, map = false) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${map ? "" : "attribute vec2 feel;"}\nvarying vec3 spotAt;\nvarying vec2 vFeel;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\nspotAt = position;\nvFeel = ${map ? "vec2(0.0)" : "feel"};`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${noise}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        if (vFeel.y > 0.0) {
          float spots = cloudy(spotAt * 9.0) * 0.5 + cloudy(spotAt * 34.0) * 0.3 + cloudy(spotAt * 90.0) * 0.2;
          diffuseColor.rgb *= 1.0 + (spots - 0.5) * vFeel.y;
        }`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(0.78, 0.24, vFeel.x);")
      .replace("#include <opaque_fragment>", `
        float edge = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0);
        vec3 mirror = reflect(-geometryViewDir, normal);
        float studio = smoothstep(0.35, 0.80, mirror.y) * (0.55 + 0.45 * smoothstep(-0.5, 0.5, mirror.x));
        outgoingLight += diffuseColor.rgb * edge * vec3(0.42, 0.40, 0.50);
        outgoingLight += vec3(1.0, 0.98, 0.94) * studio * vFeel.x * 0.42;
        #include <opaque_fragment>`);
  };
  return material;
}

// One material for every plain part: the colors are stored in the shapes.
export const paint = toy(new T.MeshStandardMaterial({ vertexColors: true }));

export function group(parent, x = 0, y = 0, z = 0) {
  const made = new T.Group();
  made.position.set(x, y, z);
  parent?.add(made);
  return made;
}

// A curve is made of straight lines. This many lines make a full circle in which the error is at most a quarter of
// a dot, on a sharp screen where one unit of the 3D world is 200 dots. More lines would cost time and show nothing.
function sides(radius, least, most) {
  const step = 2 * Math.acos(1 - Math.min(1, .250 / (Math.abs(radius) * 200)));
  return Math.min(most, Math.max(least, Math.ceil(Math.PI / step) * 2));
}

// Gives a shape an index, so that triangles share their corners.
function weld(shape) {
  if (shape.index) {
    return shape;
  }

  const { position, normal } = shape.attributes;
  const seen = new Map();
  const [spots, sideways, index] = [[], [], []];

  for (let i = 0; i < position.count; i++) {
    const own = [position.getX(i), position.getY(i), position.getZ(i)];
    const way = [normal.getX(i), normal.getY(i), normal.getZ(i)];
    const key = [...own, ...way].map((v) => Math.round(v * 1e5)).join();

    if (!seen.has(key)) {
      seen.set(key, seen.size);
      spots.push(...own);
      sideways.push(...way);
    }

    index.push(seen.get(key));
  }

  const made = new T.BufferGeometry();
  made.setAttribute("position", new T.Float32BufferAttribute(spots, 3));
  made.setAttribute("normal", new T.Float32BufferAttribute(sideways, 3));
  made.setIndex(index);
  return made;
}

// The same ball, stone or tile is used many times, so each basic shape is made only once.
const basics = new Map();

function basic(name, make) {
  if (!basics.has(name)) {
    basics.set(name, weld(make()));
  }

  return basics.get(name);
}

// Collects colored shapes and joins them into one mesh, which is cheap to draw.
export function sculpt() {
  const parts = [];
  let feel = [.250, 0];

  function add(geometry, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const place = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
    parts.push({ shape: weld(geometry), color: new T.Color(color), feel, place });
    return tool;
  }

  function join() {
    const amount = parts.reduce((sum, { shape }) => sum + shape.attributes.position.count, 0);
    // Smaller numbers would save a little memory, but some drivers convert them again for every frame.
    const [spots, ways, colors, feels] = [3, 3, 3, 2].map((size) => new Float32Array(amount * size));
    const index = new (amount > 65535 ? Uint32Array : Uint16Array)(parts.reduce((sum, { shape }) => sum + shape.index.count, 0));
    const spot = new T.Vector3();
    const turn = new T.Matrix3();
    let at = 0;
    let next = 0;

    for (const { shape, color, feel: own, place } of parts) {
      const { position, normal } = shape.attributes;
      turn.getNormalMatrix(place);
      shape.index.array.forEach((corner) => {
        index[next++] = at + corner;
      });

      for (let i = 0; i < position.count; i++, at++) {
        spot.fromBufferAttribute(position, i).applyMatrix4(place).toArray(spots, at * 3);
        spot.fromBufferAttribute(normal, i).applyNormalMatrix(turn).toArray(ways, at * 3);
        color.toArray(colors, at * 3);
        feels.set(own, at * 2);
      }
    }

    const all = new T.BufferGeometry().setIndex(new T.BufferAttribute(index, 1));
    Object.entries({ position: [spots, 3], normal: [ways, 3], color: [colors, 3], feel: [feels, 2] }).forEach(([name, [list, size]]) => all.setAttribute(name, new T.BufferAttribute(list, size)));
    return all;
  }

  const tool = {
    add,
    // The next parts are this shiny and this rough, from 0 to 1.
    feel(gloss, grain = 0) {
      feel = [gloss, grain];
      return tool;
    },
    box(w, h, d, radius, color, ...at) {
      const steps = radius <= .022 ? 1 : radius <= .080 ? 2 : 3;
      return add(basic(`box ${[w, h, d, radius]}`, () => radius ? new RoundedBoxGeometry(w, h, d, steps, radius) : new T.BoxGeometry(w, h, d)), color, ...at);
    },
    ball(rx, ry, rz, color, x, y, z, ax = 0, ay = 0, az = 0) {
      const around = sides(Math.max(rx, ry, rz), 10, 28);
      return add(basic(`ball ${around}`, () => new T.SphereGeometry(1, around, Math.round(around * 18 / 28))), color, x, y, z, ax, ay, az, rx, ry, rz);
    },
    rod: (top, bottom, h, color, ...at) => add(basic(`rod ${[top, bottom, h]}`, () => new T.CylinderGeometry(top, bottom, h, sides(Math.max(top, bottom), 8, 26))), color, ...at),
    cone: (radius, h, corners, color, ...at) => add(basic(`cone ${[radius, h, corners]}`, () => new T.ConeGeometry(radius, h, corners)), color, ...at),
    ring(radius, thick, arc, color, ...at) {
      const around = Math.min(44, Math.ceil(sides(radius + thick, 12, 88) * arc / Math.PI / 2));
      return add(basic(`ring ${[radius, thick, arc]}`, () => new T.TorusGeometry(radius, thick, sides(thick, 6, 10), around, arc)), color, ...at);
    },
    spin: (points, color, ...at) => add(new T.LatheGeometry(points.map(([x, y]) => new T.Vector2(x, y)), sides(Math.max(...points.map(([x]) => x)), 12, 40)), color, ...at),
    cut: (shape, depth, color, ...at) => add(new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 20 }), color, ...at),
    done(parent, name = "") {
      const mesh = new T.Mesh(join(), paint);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.name = name;
      parent?.add(mesh);
      return mesh;
    },
  };
  return tool;
}

export function picture(w, h, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  // Kept in normal memory: a moving picture then goes to the graphics card much faster.
  draw(canvas.getContext("2d", { willReadFrequently: true }), w, h);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

// A flat picture. A bright one (a screen, a sign) ignores the light.
export function panel(parent, w, h, texture, { bright = false, x = 0, y = 0, z = 0, cutout = false, ry = 0, rx = 0 } = {}) {
  const options = { map: texture, alphaTest: cutout ? .5 : 0 };
  const mesh = new T.Mesh(new T.PlaneGeometry(w, h), bright ? new T.MeshBasicMaterial(options) : toy(new T.MeshStandardMaterial(options), true));
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, 0);
  mesh.receiveShadow = !bright;
  parent?.add(mesh);
  return mesh;
}

export function star(size, inner = .46) {
  const shape = new T.Shape();

  for (let i = 0; i < 10; i++) {
    const far = i % 2 ? size * inner : size;
    const turn = i * Math.PI / 5;
    shape[i ? "lineTo" : "moveTo"](Math.sin(turn) * far, Math.cos(turn) * far);
  }

  return shape;
}

export const DISPLAY = 'Dela, sans-serif';
