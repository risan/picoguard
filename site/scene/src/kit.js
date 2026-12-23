import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const shades = new T.DataTexture(new Uint8Array([95, 125, 165, 210, 240, 255]), 6, 1, T.RedFormat);
shades.minFilter = shades.magFilter = T.NearestFilter;
shades.needsUpdate = true;

// One material for every plain part: the colors are stored in the shapes.
export const paint = new T.MeshToonMaterial({ vertexColors: true, gradientMap: shades });

export function group(parent, x = 0, y = 0, z = 0) {
  const made = new T.Group();
  made.position.set(x, y, z);
  parent?.add(made);
  return made;
}

// Collects colored shapes and joins them into one mesh, which is cheap to draw.
export function sculpt() {
  const shapes = [];
  const place = new T.Matrix4();

  function add(geometry, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const shape = geometry.index ? geometry.toNonIndexed() : geometry;
    shape.deleteAttribute("uv");
    place.compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
    shape.applyMatrix4(place);
    const { r, g, b } = new T.Color(color);
    const colors = new Float32Array(shape.attributes.position.count * 3);

    for (let i = 0; i < colors.length; i += 3) {
      colors.set([r, g, b], i);
    }

    shape.setAttribute("color", new T.BufferAttribute(colors, 3));
    shapes.push(shape);
    return tool;
  }

  const tool = {
    add,
    box: (w, h, d, radius, color, ...at) => add(radius ? new RoundedBoxGeometry(w, h, d, 2, radius) : new T.BoxGeometry(w, h, d), color, ...at),
    ball: (rx, ry, rz, color, x, y, z, ax = 0, ay = 0, az = 0) => add(new T.SphereGeometry(1, 18, 12), color, x, y, z, ax, ay, az, rx, ry, rz),
    rod: (top, bottom, h, color, ...at) => add(new T.CylinderGeometry(top, bottom, h, 14), color, ...at),
    cone: (radius, h, sides, color, ...at) => add(new T.ConeGeometry(radius, h, sides), color, ...at),
    ring: (radius, thick, arc, color, ...at) => add(new T.TorusGeometry(radius, thick, 6, 28, arc), color, ...at),
    spin: (points, color, ...at) => add(new T.LatheGeometry(points.map(([x, y]) => new T.Vector2(x, y)), 24), color, ...at),
    cut: (shape, depth, color, ...at) => add(new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 20 }), color, ...at),
    done(parent, name = "") {
      const mesh = new T.Mesh(mergeGeometries(shapes), paint);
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
  draw(canvas.getContext("2d"), w, h);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// A flat picture. A bright one (a screen, a sign) ignores the light.
export function panel(parent, w, h, texture, { bright = false, x = 0, y = 0, z = 0, cutout = false, ry = 0, rx = 0 } = {}) {
  const options = { map: texture, alphaTest: cutout ? .5 : 0 };
  const mesh = new T.Mesh(new T.PlaneGeometry(w, h), bright ? new T.MeshBasicMaterial(options) : new T.MeshToonMaterial({ ...options, gradientMap: shades }));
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
