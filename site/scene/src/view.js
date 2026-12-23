import * as T from "three";

// The picture before the last step has 8 bits for each color, like the screen, in place of 16. Half of the light is
// stored, so that bright parts still have room. Every material of three.js has the step for fog.
T.ShaderChunk.fog_fragment += "\ngl_FragColor.rgb *= 0.5;";
// A lamp costs nothing where its light does not reach.
T.ShaderChunk.lights_fragment_begin = T.ShaderChunk.lights_fragment_begin.replace("RE_Direct( directLight", "if ( directLight.visible ) RE_Direct( directLight");

const cover = "varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

const place = `
uniform sampler2D depth;
uniform mat4 back;

// Where a dot of the picture is, seen from the camera.
vec3 spot(vec2 at) {
  vec4 own = back * vec4(vec3(at, texture2D(depth, at).x) * 2.0 - 1.0, 1.0);
  return own.xyz / own.w;
}`;

// How much of the sky a dot sees: corners and gaps get less light.
const shadeShader = `
varying vec2 at;
uniform vec2 size;
uniform float reach;
${place}

void main() {
  vec3 own = spot(at);

  if (own.z < -40.0) {
    gl_FragColor = vec4(1.0);
    return;
  }

  vec3 side = normalize(cross(dFdx(own), dFdy(own)));
  vec2 cell = mod(floor(at * size), 4.0);
  float turn = fract((cell.x + cell.y * 4.0) * 0.381966) * 6.2832;
  float closed = 0.0;

  for (int i = 0; i < 12; i++) {
    float far = (float(i) + 0.5) / 12.0;
    float way = turn + float(i) * 2.399963;
    vec2 move = vec2(cos(way), sin(way)) * sqrt(far) * reach / -own.z / size;
    vec3 gap = spot(at + move) - own;
    float long2 = dot(gap, gap);
    closed += max(0.0, dot(gap, side) - 0.012) / (long2 + 0.010) * max(0.0, 1.0 - long2 / 0.36);
  }

  gl_FragColor = vec4(vec3(max(0.0, 1.0 - closed * 0.032)), 1.0);
}`;

const lastShader = `
varying vec2 at;
uniform sampler2D color, shade;
uniform vec2 size;
uniform float shaded;
${place}

void main() {
  vec4 base = texture2D(color, at);
  base.rgb *= 2.0;
  vec3 lit = base.a > 0.0 ? base.rgb / base.a : base.rgb;

  if (shaded > 0.5 && base.a > 0.0) {
    float own = spot(at).z;
    float sum = 0.0;
    float weight = 0.0001;

    for (int x = 0; x < 4; x++) {
      for (int y = 0; y < 4; y++) {
        vec2 near = at + (vec2(float(x), float(y)) - 1.5) / size;
        float same = max(0.001, 1.0 - abs(spot(near).z - own) * 6.0);
        sum += texture2D(shade, near).x * same;
        weight += same;
      }
    }

    // The shade is a warm purple, not gray.
    lit *= mix(vec3(0.34, 0.17, 0.30), vec3(1.0), sum / weight);
  }

  float gray = dot(lit, vec3(0.3, 0.59, 0.11));
  lit = max(vec3(0.0), mix(vec3(gray), lit, 1.12));
  // Very bright parts keep their color.
  lit = min(lit, vec3(0.8)) + (1.0 - exp(-max(lit - 0.8, vec3(0.0)) * 3.0)) * 0.2;
  vec3 seen = mix(lit * 12.92, 1.055 * pow(max(lit, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, lit));
  float alpha = clamp(base.a, 0.0, 1.0);
  // Light without a surface behind it is added to the page.
  gl_FragColor = alpha > 0.0 ? vec4(seen * alpha, alpha) : vec4(clamp(base.rgb * 0.8, 0.0, 1.0), 0.0);
}`;

export function makeView(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: false, depth: false });
  renderer.debug.checkShaderErrors = FILM;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(0, 0);
  const first = new T.WebGLRenderTarget(1, 1, { samples: 4, colorSpace: T.SRGBColorSpace, depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType) });
  const soft = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const camera = new T.PerspectiveCamera(20, 1, 6, 48);
  const flat = new T.Camera();
  const size = new T.Vector2();
  const half = new T.Vector2();
  const reach = { value: 1 };
  const shaded = { value: 1 };
  const pass = (fragmentShader, uniforms) => {
    const scene = new T.Scene();
    const mesh = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: cover, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: T.NoBlending }));
    mesh.frustumCulled = false;
    scene.add(mesh);
    return scene;
  };
  const common = { depth: { value: first.depthTexture }, back: { value: camera.projectionMatrixInverse }, size: { value: half } };
  const shade = pass(shadeShader, { ...common, reach });
  const last = pass(lastShader, { ...common, color: { value: first.texture }, shade: { value: soft.texture }, shaded });
  // The most dots that one picture may have: sharp on a normal screen, and bearable on a very large one.
  const MOST = 4.2e6;
  let level = 0;

  return {
    camera,
    // Width and height are in CSS pixels, and `unit` is how many of them are in one unit of the 3D world.
    resize(width, height, unit, sharp = Math.min(devicePixelRatio, 2)) {
      const most = Math.min(sharp, Math.sqrt(MOST / width / height));
      const dots = level > 1 ? Math.max(Math.min(1, most), most * .6) : most;
      renderer.setPixelRatio(dots);
      renderer.setSize(width, height, false);
      renderer.getDrawingBufferSize(size);
      half.copy(size).multiplyScalar(.5).ceil();
      first.setSize(size.x, size.y);
      soft.setSize(half.x, half.y);
      reach.value = .420 * unit * dots / 2 * 17;
      return dots;
    },
    // For slow graphics cards: first without the soft shade, and then with fewer dots. The edges always stay smooth.
    ease() {
      level++;
      shaded.value = 0;

      if (level > 1) {
        first.samples = 2;
        first.dispose();
      }

      return level < 2;
    },
    draw(scene) {
      camera.layers.enable(1);
      renderer.shadowMap.needsUpdate = true;
      renderer.setRenderTarget(first);
      renderer.render(scene, camera);

      if (shaded.value) {
        renderer.setRenderTarget(soft);
        renderer.render(shade, flat);
      }

      renderer.setRenderTarget(null);
      renderer.render(last, flat);
    },
  };
}

const LEAN = .235;
const AWAY = 17;

// For a picture of one thing: `dots` CSS pixels are one unit, and the ground is `ground` pixels above the lower edge.
export function aimView({ camera }, width, height, dots, ground) {
  camera.fov = T.MathUtils.radToDeg(2 * Math.atan(height / (2 * dots * AWAY)));
  camera.aspect = width / height;
  camera.position.set(0, Math.sin(LEAN) * AWAY, Math.cos(LEAN) * AWAY);
  camera.rotation.set(-LEAN, 0, 0);
  camera.setViewOffset(width, height, 0, ground - height / 2, width, height);
}

// The light for such a picture. `high` is the height of what is in it.
export function studio(shadow = 2048, high = 3) {
  const sun = new T.DirectionalLight("#fff0d4", 2.300);
  sun.position.set(5, 9, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(shadow, shadow);
  Object.assign(sun.shadow.camera, { left: -high * .700, right: high * .700, top: high, bottom: -1, near: 2, far: 24 });
  sun.shadow.normalBias = .020;
  sun.shadow.radius = 3;
  const rim = new T.DirectionalLight("#9fcfff", .900);
  rim.position.set(-6, 5, -6);
  return [new T.HemisphereLight("#f4f6ff", "#e0b8a8", 1.600), sun, rim];
}
