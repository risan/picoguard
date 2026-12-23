import * as T from "three";
import { group, sculpt } from "./kit.js";
import { makeComputer, makePhone, makeTv } from "./stage.js";
import { aimView, makeView, studio } from "./view.js";

// The television, the computer and the phone in the section "How it stops an ad". They turn a little, and their
// screens play like those in the scene. pictures.js also draws one still picture of each.
const PI = Math.PI;
const TURN = -.340;
export const SIZE = [132, 88];

export const DEVICES = {
  tv: { dots: 43, still: 1500, make(root) {
    const { channel } = makeTv(root, 0, .930);
    sculpt().feel(.300).box(1.100, .050, .420, .020, "#2b2733", 0, .025, 0).box(.160, .260, .070, .010, "#2b2733", 0, .150, -.030).done(root);
    return channel;
  } },
  pc: { dots: 56, still: 300, make(root) {
    const { pages } = makeComputer(root, -.340, 0, 0);
    const p = sculpt().feel(.500).box(.380, .860, .600, .030, "#2b2140", .660, .430, -.050).box(.310, .780, .012, 0, "#0d0a16", .660, .430, .254);
    ["#ff5fb0", "#8f7bff", "#3fd0ff"].forEach((color, i) => p.ring(.092, .020, PI * 2, color, .660, .680 - i * .250, .266).ball(.070, .070, .010, color, .660, .680 - i * .250, .262).ball(.028, .028, .020, "#0a0712", .660, .680 - i * .250, .270));
    p.done(root);
    return pages;
  } },
  phone: { dots: 128, still: 60, make(root) {
    const { phone, app } = makePhone(root, 0, .290);
    phone.rotation.x = -.060;
    return app;
  } },
};

function build({ make }, order) {
  const root = group();
  const screen = make(root);
  return { root, screen, pose(clock) {
    root.rotation.set(Math.sin(clock * .017 + order) * .050, TURN + Math.sin(clock * .021 + order * 1.700) * .210, 0);
    root.position.y = Math.sin(clock * .034 + order * 2) * .012;
  } };
}

export function still(name) {
  const { root, screen } = build(DEVICES[name], 0);
  root.rotation.y = TURN;
  screen.show(DEVICES[name].still);
  return root;
}

export function runDevices() {
  const part = document.getElementById("calls");
  const [width, height] = SIZE;
  const sharp = 2;
  const sheet = document.createElement("canvas");
  let view = null;
  let all = [];

  function begin() {
    view = makeView(sheet);
    view.resize(width, height, 60, sharp);
    all = Object.entries(DEVICES).map(([name, device], order) => {
      const model = build(device, order);
      const world = new T.Scene();
      world.add(...studio(512), model.root);
      const picture = part.querySelector(`[data-device="${name}"] .who img`);
      const canvas = document.createElement("canvas");
      canvas.width = width * sharp;
      canvas.height = height * sharp;
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", picture.alt);
      return { ...model, ...device, world, picture, canvas, pen: canvas.getContext("2d") };
    });
  }

  const page = document.documentElement.classList;
  let visible = false;
  let frame = 0;
  let clock = 0;
  let last = 0;

  // One device in each frame is enough for a calm movement, and costs little.
  function draw({ root, screen, pose, dots, world, picture, canvas, pen }) {
    pose(clock);
    screen.show(clock);
    aimView(view, width, height, dots, 8);
    view.draw(world);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(sheet, 0, 0);

    if (picture.isConnected) {
      picture.replaceWith(canvas);
    }
  }

  let next = 0;

  function loop(now) {
    // The first frame can be a little older than the moment in which it was asked for.
    clock += Math.min(6, Math.max(0, now - last) * .060);
    last = now;
    draw(all[next++ % all.length]);
    frame = requestAnimationFrame(loop);
  }

  function update() {
    const run = visible && !document.hidden && !page.contains("halt");

    if (run && !frame) {
      if (!view) {
        begin();
      }

      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting;
    update();
  }).observe(part);
  new MutationObserver(update).observe(document.documentElement, { attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", update);
}
