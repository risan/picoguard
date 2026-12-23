import * as T from "three";
import data from "./trees.bin";

// Autumn maples. The shapes come from the game Waybound, which grows them with ProcThreeTree. Every tree has real
// wood, and its leaves are cards: each card shows a picture of a whole twig, and two cards cross at every twig.
// `trees.bin` has four parts: a near and a far model of two trees. Each part has three lengths, and then its numbers.

export const AUTUMN = ["#ffc93a", "#ffab2e", "#f98a24", "#ef6420", "#dc3f1e", "#b92a1f"];
const BARK = "#6d4530";
const PICTURES = 4;
const wind = { value: 0 };

function read() {
  const parts = [];

  for (let at = 0; at < data.length;) {
    const [spots, index, twigs] = new Int32Array(data.buffer, data.byteOffset + at, 3);
    at += 12;
    const take = (amount) => {
      const own = new Int16Array(data.buffer, data.byteOffset + at, amount);
      at += amount * 2;
      return own;
    };
    const part = { wood: take(spots), index: take(index), foot: take(twigs * 3), tip: take(twigs * 3), side: take(twigs * 3) };
    part.light = data.subarray(at, at + twigs);
    part.picture = data.subarray(at + twigs, at + twigs * 2);
    // Every part starts at a multiple of four.
    at = Math.ceil((at + twigs * 2) / 4) * 4;
    part.high = part.foot.reduce((most, y, i) => i % 3 === 1 ? Math.max(most, y) : most, 0);
    parts.push(part);
  }

  return parts;
}

function wood({ wood: spots, index, high }) {
  const shape = new T.BufferGeometry();
  shape.setAttribute("position", new T.Float32BufferAttribute(Float32Array.from(spots, (v) => v / high), 3));
  shape.setIndex([...index]);
  shape.computeVertexNormals();
  // A little thicker than real wood, like everything here.
  const { position, normal } = shape.attributes;

  for (let i = 0; i < position.array.length; i++) {
    position.array[i] += normal.array[i] * .0045;
  }

  return shape;
}

// The cards of a crown, without colors. `every` leaves out twigs, and `grow` makes the others larger.
function cards({ foot, tip, side, picture, light, high }, every = 1, grow = 1) {
  const amount = Math.floor(light.length / every);
  const [spots, normals, uvs, roots, index] = [[], [], [], [], []];
  const at = (list, i) => new T.Vector3().fromArray(list, i * every * 3).divideScalar(high);
  const middle = new T.Vector3();
  const twigs = [];

  for (let i = 0; i < amount; i++) {
    middle.addScaledVector(at(foot, i), 1 / amount);
  }

  for (let i = 0; i < amount; i++) {
    const root = at(foot, i);
    const along = at(tip, i).multiplyScalar(grow);
    const across = at(side, i).multiplyScalar(grow);
    const turned = along.clone().cross(across).setLength(across.length() * .800);
    twigs.push({ at: root, light: light[i * every] / 255 });

    [across, turned].forEach((way, card) => {
      const tile = (picture[i * every] + card) % PICTURES;
      const first = spots.length / 3;

      for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) {
        const spot = root.clone().addScaledVector(way, x).addScaledVector(along, y);
        spots.push(...spot);
        // The whole crown takes the light like one round thing. Single cards would look like paper.
        normals.push(...spot.clone().sub(middle).normalize().add(new T.Vector3(0, .650, 0)).normalize());
        uvs.push((tile + .500 + x * .498) / PICTURES, y);
        roots.push(...root);
      }

      index.push(first, first + 1, first + 2, first, first + 2, first + 3);
    });
  }

  const shape = new T.BufferGeometry();
  Object.entries({ position: [spots, 3], normal: [normals, 3], uv: [uvs, 2], root: [roots, 3] }).forEach(([name, [list, size]]) => shape.setAttribute(name, new T.Float32BufferAttribute(list, size)));
  shape.setIndex(index);
  return { shape, twigs, middle };
}

// A gust bends the whole tree, most at its top, and every twig trembles a little on its own.
const windy = (shader, leaves) => {
  shader.uniforms.wind = wind;
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", `#include <common>\nuniform float wind;\n${leaves ? "attribute vec3 root;" : ""}`)
    .replace("#include <begin_vertex>", `#include <begin_vertex>
      vec3 hangs = ${leaves ? "root" : "position"};
      vec4 stands = modelMatrix * ${leaves === "many" ? "instanceMatrix *" : ""} vec4(0.0, 0.0, 0.0, 1.0);
      float gust = 0.6 + 0.4 * sin(wind * 0.009 - stands.x * 0.22);
      transformed.x += (sin(wind * 0.026 - stands.x * 0.5) + 0.5) * gust * hangs.y * hangs.y * 0.020;
      ${leaves ? `float own = wind * 0.085 + dot(hangs, vec3(23.0, 31.0, 17.0)) + stands.x;
      transformed += vec3(sin(own), 0.6 * sin(own * 1.3 + 1.0), cos(own * 0.9)) * 0.0045 * (0.4 + gust) * uv.y;` : ""}`);
};

function leafMaterial(map, many) {
  // The edge of a leaf covers only a part of a dot, and what is behind it fills the rest.
  const material = new T.MeshLambertMaterial({ map, vertexColors: true, side: T.DoubleSide, alphaTest: .400, alphaToCoverage: true, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor });
  material.onBeforeCompile = (shader) => {
    windy(shader, many ? "many" : "one");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <map_fragment>", `#include <map_fragment>
        // Small copies of the picture lose some of their leaves. This gives them back.
        vec2 dots = vMapUv * vec2(textureSize(map, 0));
        diffuseColor.a *= 1.0 + 0.125 * log2(max(max(dot(dFdx(dots), dFdx(dots)), dot(dFdy(dots), dFdy(dots))), 1.0));`)
      // Both sides of a card take the light of the crown.
      .replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;")
      // The sun shines through the leaves that are turned away from it.
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.62, 0.35) * 0.30;`);
  };
  return material;
}

const luck = (i, k) => {
  const far = Math.sin(i * 127.1 + k * 311.7) * 43758.545;
  return far - Math.floor(far);
};

// Twigs that hang near each other have nearly the same color. Those at the top and outside turn first.
function colors(twigs, middle, warm, seed) {
  const list = [];
  const color = new T.Color();
  const next = new T.Color();

  twigs.forEach(({ at, light }, i) => {
    const patch = Math.sin(at.x * 11 + seed) + Math.sin(at.y * 13 + seed * 2) + Math.sin(at.z * 12 + seed * 3);
    const place = Math.min(4.990, Math.max(0, warm + patch * .600 + (luck(i, seed) - .500) * 1.600 - (at.y - middle.y) * 2.600));
    color.set(AUTUMN[Math.floor(place)]).lerp(next.set(AUTUMN[Math.floor(place) + 1]), place % 1).multiplyScalar(.480 + .720 * light);

    for (let k = 0; k < 8; k++) {
      list.push(color.r, color.g, color.b);
    }
  });

  return new T.Float32BufferAttribute(list, 3);
}

// `near` are the trees behind the path: [x, z, height, warm]. `far` are the small ones on the hills: [x, y, z, height, warm].
export function maples(parent, near, far) {
  const [nearA, farA, nearB, farB] = read();
  const map = new T.TextureLoader().load("/leaves.webp");
  map.colorSpace = T.SRGBColorSpace;
  map.flipY = false;
  map.anisotropy = 8;
  const bark = new T.MeshLambertMaterial({ color: BARK });
  bark.onBeforeCompile = (shader) => windy(shader);
  const own = leafMaterial(map, false);
  const trees = [nearA, nearB].map((part) => ({ trunk: wood(part), crown: cards(part) }));

  near.forEach(([x, z, high, warm], i) => {
    const { trunk, crown } = trees[i % 2];
    // Only the colors are its own.
    const shape = new T.BufferGeometry();
    Object.entries(crown.shape.attributes).forEach(([name, list]) => shape.setAttribute(name, list));
    shape.setIndex(crown.shape.index);
    shape.setAttribute("color", colors(crown.twigs, crown.middle, warm, i + 1));
    [new T.Mesh(trunk, bark), new T.Mesh(shape, own)].forEach((mesh, leaves) => {
      mesh.position.set(x, -.050, z);
      mesh.scale.setScalar(high);
      mesh.rotation.y = i * 2.100;
      mesh.castShadow = !leaves;
      mesh.receiveShadow = true;
      parent.add(mesh);
    });
  });

  const many = leafMaterial(map, true);
  const place = new T.Object3D();
  const tint = new T.Color();

  [farA, farB].forEach((part, kind) => {
    const some = far.filter((_, i) => i % 2 === kind);
    const { shape, twigs, middle } = cards(part, 3, 1.550);
    // Yellow, so that every tree can get its own warmer tint.
    shape.setAttribute("color", colors(twigs, middle, .200, kind));
    const crowns = new T.InstancedMesh(shape, many, some.length);
    const trunks = new T.InstancedMesh(wood(part), new T.MeshLambertMaterial({ color: BARK }), some.length);
    some.forEach(([x, y, z, high, warm], i) => {
      place.position.set(x, y, z);
      place.rotation.y = i * 1.700;
      place.scale.setScalar(high);
      place.updateMatrix();
      crowns.setMatrixAt(i, place.matrix);
      trunks.setMatrixAt(i, place.matrix);
      crowns.setColorAt(i, tint.setRGB(1, 1 - warm * .150, 1 - warm * .120));
    });
    crowns.frustumCulled = trunks.frustumCulled = false;
    parent.add(crowns, trunks);
  });

  return (clock) => {
    wind.value = clock;
  };
}

// One flat maple leaf, for the ground and the air.
export function mapleLeaf(size) {
  const half = [[0, 1], [.140, .680], [.340, .760], [.300, .420], [.560, .560], [.640, .400], [.940, .420], [.720, .140], [.820, .020], [.420, -.260], [.460, -.400], [.040, -.340], [.030, -.800]];
  return new T.ShapeGeometry(new T.Shape([...half, ...half.slice(1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => new T.Vector2(x * size, y * size))));
}
