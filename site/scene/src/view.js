import * as T from "three";

const cover = "varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

// Finds the edges, draws them as thin dark lines, and lights the folds.
const inkShader = `
varying vec2 at;
uniform sampler2D color, depth, normal;
uniform vec2 size;
uniform float near, far, fine;

float away(vec2 move) {
  float z = texture2D(depth, at + move / size).x;
  return near * far / (far - (far - near) * z);
}

vec3 facing(vec2 move) {
  return texture2D(normal, at + move / size).xyz * 2.0 - 1.0;
}

void main() {
  vec4 base = texture2D(color, at);
  float own = away(vec2(0.0));
  float gap = 0.0;
  float fold = 0.0;
  vec3 side = facing(vec2(0.0));
  vec2 moves[4];
  moves[0] = vec2(fine, 0.0);
  moves[1] = vec2(-fine, 0.0);
  moves[2] = vec2(0.0, fine);
  moves[3] = vec2(0.0, -fine);

  for (int i = 0; i < 4; i++) {
    float other = away(moves[i]);
    gap = max(gap, other - own);
    fold += abs(other - own) < 0.12 ? step(0.25, 1.0 - dot(side, facing(moves[i]))) * step(0.0, dot(side - facing(moves[i]), vec3(1.0))) : 0.0;
  }

  float close = 1.0 - smoothstep(18.6, 27.0, own);
  float line = smoothstep(0.16, 0.24, gap) * (0.12 + 0.70 * close);
  vec3 lit = base.a > 0.0 ? base.rgb / base.a : base.rgb;
  lit *= 1.0 + 0.30 * min(fold, 1.0) * close;
  lit = mix(lit, vec3(0.022, 0.005, 0.022), own < far * 0.98 ? line : 0.0);
  vec3 seen = mix(lit * 12.92, 1.055 * pow(max(lit, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, lit));
  float alpha = clamp(base.a, 0.0, 1.0);
  // Light without a surface behind it is added to the page.
  gl_FragColor = alpha > 0.0 ? vec4(seen * alpha, alpha) : vec4(clamp(base.rgb * 0.8, 0.0, 1.0), 0.0);
}`;

// Shrinks the picture to the size of the game pixels, which smooths the edges, and limits the colors a little.
const shrinkShader = `
varying vec2 at;
uniform sampler2D color;
uniform vec2 size;

void main() {
  vec4 base = texture2D(color, at);
  vec3 seen = base.a > 0.0 ? base.rgb / base.a : base.rgb;
  vec2 cell = floor(mod(at * size, 2.0));
  float grain = (cell.x + cell.y * 2.0 - cell.x * cell.y * 4.0 + 0.5) / 4.0 - 0.25;
  seen = clamp(floor(seen * 36.0 + 0.5 + grain) / 36.0, 0.0, 1.0);
  gl_FragColor = vec4(base.a > 0.0 ? seen * base.a : seen, base.a);
}`;

// Enlarges the small picture and keeps the pixels sharp at any screen size.
const growShader = `
varying vec2 at;
uniform sampler2D color;
uniform vec2 size, screen;

void main() {
  vec2 spot = at * size;
  vec2 grow = max(screen / size, vec2(1.0));
  vec2 middle = fract(spot) - 0.5;
  vec2 flat_ = 0.5 - 0.5 / grow;
  gl_FragColor = texture2D(color, (floor(spot) + (middle - clamp(middle, -flat_, flat_)) * grow + 0.5) / size);
}`;

export function makeView(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(0, 0);
  const sharp = { minFilter: T.NearestFilter, magFilter: T.NearestFilter };
  const first = new T.WebGLRenderTarget(1, 1, { ...sharp, type: T.HalfFloatType, depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType) });
  const folds = new T.WebGLRenderTarget(1, 1, sharp);
  const inked = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const small = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const camera = new T.PerspectiveCamera(20, 1, 6, 48);
  const flat = new T.Camera();
  const facing = new T.MeshNormalMaterial();
  const size = new T.Vector2();
  const large = new T.Vector2();
  const fine = { value: 2 };
  const screen = new T.Vector2();
  const pass = (fragmentShader, uniforms) => {
    const scene = new T.Scene();
    const mesh = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: cover, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: T.NoBlending }));
    mesh.frustumCulled = false;
    scene.add(mesh);
    return scene;
  };
  const ink = pass(inkShader, { color: { value: first.texture }, depth: { value: first.depthTexture }, normal: { value: folds.texture }, size: { value: large }, fine, near: { value: camera.near }, far: { value: camera.far } });
  const shrink = pass(shrinkShader, { color: { value: inked.texture }, size: { value: size } });
  const grow = pass(growShader, { color: { value: small.texture }, size: { value: size }, screen: { value: screen } });

  return {
    camera,
    // Width and height are in CSS pixels, and so is one drawn pixel.
    resize(width, height, pixel) {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(width, height, false);
      renderer.getDrawingBufferSize(screen);
      size.set(Math.ceil(width / pixel), Math.ceil(height / pixel));
      large.copy(size).multiplyScalar(fine.value);
      [first, folds, inked].forEach((target) => target.setSize(large.x, large.y));
      small.setSize(size.x, size.y);
    },
    // How many drawn dots, for the graphics card, are in one CSS pixel.
    dots: () => large.x / (screen.x / renderer.getPixelRatio()) / renderer.getPixelRatio(),
    // For slow graphics cards: a quarter of the work, with rougher edges.
    ease() {
      const eased = fine.value > 1;
      fine.value = 1;
      return eased;
    },
    draw(scene) {
      camera.layers.set(0);
      camera.layers.enable(1);
      renderer.shadowMap.needsUpdate = true;
      renderer.setRenderTarget(first);
      renderer.render(scene, camera);
      camera.layers.set(0);
      const fog = scene.fog;
      scene.fog = null;
      scene.overrideMaterial = facing;
      renderer.setRenderTarget(folds);
      renderer.render(scene, camera);
      scene.overrideMaterial = null;
      scene.fog = fog;
      renderer.setRenderTarget(inked);
      renderer.render(ink, flat);
      renderer.setRenderTarget(small);
      renderer.render(shrink, flat);
      renderer.setRenderTarget(null);
      renderer.render(grow, flat);
    },
    info: renderer.info,
  };
}
