"use strict";

// The sounds are made by the browser, so there are no files to load. They play only for what the visitor does.
window.sound = (() => {
  // The creatures have the same voice, but each kind has its own height.
  const HEIGHT = { page: 1.350, globe: 1.200, app: 1.300, pico: 1.100, spy: 1, mask: .900, ad: .800, germ: .620 };
  // Seconds before the same sound may start again.
  const GAP = { ghost: .450 };
  const last = {};
  let air = null;
  let master;
  let out;
  let hiss;
  let rest;
  let muted = false;

  // A browser gives sound only after a click or a key. An unused sound card is given back after a moment.
  function wake() {
    if (!air) {
      air = new AudioContext();
      master = new DynamicsCompressorNode(air, { threshold: -14, ratio: 6 });
      master.connect(air.destination);
      out = new GainNode(air);
      out.connect(master);
      hiss = new AudioBuffer({ length: air.sampleRate, sampleRate: air.sampleRate });
      hiss.getChannelData(0).forEach((_, i, list) => {
        list[i] = Math.random() * 2 - 1;
      });
    }

    if (air.state === "suspended") {
      air.resume().catch(() => {});
    }

    clearTimeout(rest);
    rest = setTimeout(() => air.suspend().catch(() => {}), 5000);
  }

  // `points` are pairs: a time in seconds, and the value at that time.
  function follow(param, points, start) {
    param.setValueAtTime(points[0][1], start);
    points.slice(1).forEach(([time, value]) => param.linearRampToValueAtTime(value, start + time));
  }

  // One tone, or a hiss when there is no wave.
  function note(to, { wave, pitch, level, filter, shake, late = 0 }) {
    const start = air.currentTime + .010 + late;
    const end = start + level.at(-1)[0];
    const from = wave ? new OscillatorNode(air, { type: wave }) : new AudioBufferSourceNode(air, { buffer: hiss, loop: true });
    const gain = new GainNode(air, { gain: 0 });
    follow(gain.gain, level, start);

    if (wave) {
      follow(from.frequency, pitch, start);
    }

    if (shake) {
      const trill = new OscillatorNode(air, { frequency: shake.speed });
      trill.connect(new GainNode(air, { gain: shake.depth })).connect(from.frequency);
      trill.start(start);
      trill.stop(end);
    }

    if (filter) {
      const mouth = new BiquadFilterNode(air, { type: filter.type, Q: filter.sharp ?? 1 });
      follow(mouth.frequency, filter.at, start);
      from.connect(mouth).connect(gain);
    } else {
      from.connect(gain);
    }

    gain.connect(to);
    from.start(start);
    from.stop(end);
  }

  const SOUNDS = {
    // "Eep!"
    voice(to, kind) {
      const high = HEIGHT[kind] * (.940 + Math.random() * .120);
      const pitch = [[0, 500], [.070, 960], [.130, 900], [.250, 620]].map(([time, value]) => [time, value * high]);
      const shake = { speed: 27, depth: 34 * high };
      note(to, { wave: "triangle", pitch, shake, level: [[0, 0], [.018, .420], [.140, .340], [.260, 0]] });
      note(to, { wave: "sawtooth", pitch, shake, level: [[0, 0], [.018, .300], [.140, .240], [.250, 0]], filter: { type: "bandpass", sharp: 3, at: [[0, 900 * high], [.090, 2300 * high], [.250, 1100 * high]] } });
    },
    // The bellows of the toy hammer: "pi" when it hits, "ko" when the air comes back.
    hammer(to) {
      note(to, { wave: "sine", pitch: [[0, 210], [.090, 70]], level: [[0, 0], [.004, .600], [.110, 0]] });
      note(to, { wave: "square", pitch: [[0, 1450], [.020, 2050], [.070, 1950]], level: [[0, 0], [.008, .300], [.060, .260], [.080, 0]], filter: { type: "bandpass", sharp: 2.500, at: [[0, 2000]] } });
      note(to, { late: .100, wave: "square", pitch: [[0, 1500], [.030, 1330], [.120, 1120]], level: [[0, 0], [.012, .340], [.090, .260], [.130, 0]], filter: { type: "bandpass", sharp: 2.500, at: [[0, 1350]] } });
      note(to, { level: [[0, 0], [.006, .160], [.080, .030], [.110, .100], [.220, 0]], filter: { type: "bandpass", sharp: 1.500, at: [[0, 3200]] } });
    },
    // Something soft becomes flat.
    squash(to) {
      note(to, { wave: "sine", pitch: [[0, 460], [.090, 170], [.140, 230], [.260, 70]], level: [[0, 0], [.008, .620], [.090, .400], [.130, .460], [.270, 0]] });
      note(to, { level: [[0, 0], [.006, .620], [.050, .180], [.080, .420], [.120, .100], [.150, .240], [.240, 0]], filter: { type: "lowpass", sharp: 5, at: [[0, 2200], [.070, 500], [.100, 1100], [.240, 240]] } });
    },
    // "Whoooo", and the same once more from far away.
    ghost(to) {
      const high = .920 + Math.random() * .220;
      const pitch = [[0, 400], [.350, 690], [.700, 640], [1.300, 390]].map(([time, value]) => [time, value * high]);

      for (const [late, loud] of [[0, .480], [.230, .140]]) {
        const level = [[0, 0], [.140, .220], [.400, .420], [.800, .320], [1.350, 0]].map(([time, value]) => [time, value * loud]);
        note(to, { late, wave: "sine", pitch, level, shake: { speed: 5.600, depth: 17 } });
        note(to, { late, wave: "triangle", pitch, level, shake: { speed: 5.600, depth: 17 }, filter: { type: "lowpass", sharp: 4, at: [[0, 480], [.350, 900], [1.300, 440]] } });
        note(to, { late, level: [[0, 0], [.080, .220 * loud], [.400, .070 * loud], [1.200, 0]], filter: { type: "bandpass", sharp: 4, at: [[0, 520], [.350, 1100], [1.200, 500]] } });
      }
    },
    // The hammer jumps off the glass, and touches it again.
    tink(to) {
      for (const [late, loud] of [[0, 1], [.130, .400], [.215, .160]]) {
        for (const [pitch, level, time] of [[2350, .420, .620], [3890, .240, .420], [6420, .160, .260], [9100, .080, .120]]) {
          note(to, { late, wave: "sine", pitch: [[0, pitch]], level: [[0, 0], [.002, level * loud], [time * .250, level * loud * .350], [time, 0]] });
        }
      }
    },
    // A button of a game controller goes down and comes up again.
    press(to) {
      for (const [late, pitch, loud] of [[0, 260, 1], [.075, 390, .600]]) {
        note(to, { late, wave: "sine", pitch: [[0, pitch], [.040, pitch * .550]], level: [[0, 0], [.002, .700 * loud], [.050, 0]] });
        note(to, { late, level: [[0, 0], [.001, .600 * loud], [.016, 0]], filter: { type: "bandpass", sharp: 1.200, at: [[0, 2600 + pitch * 3]] } });
      }
    },
  };

  // `loud` goes from 0 to 1.
  function play(name, loud = 1, kind = "pico") {
    const now = performance.now() / 1000;

    if (muted || now - (last[name] ?? -9) < (GAP[name] ?? .060)) {
      return;
    }

    last[name] = now;

    // Sound is an extra. A browser that refuses it must not stop the scene.
    try {
      wake();
      const bus = new GainNode(air, { gain: loud * .700 });
      bus.connect(out);
      SOUNDS[name](bus, kind);
    } catch (error) {
      console.warn("No sound:", error);
    }
  }

  // A touch counts only when the finger goes up, which can be after the sound was asked for.
  ["pointerup", "click", "keyup"].forEach((name) => addEventListener(name, ({ target }) => {
    if (air?.state === "suspended" && !muted && target.closest?.(".scene, .trouble, .lineup")) {
      wake();
    }
  }, true));

  const button = document.getElementById("mute");
  button.addEventListener("click", () => {
    muted = !muted;

    // Also what already plays or waits becomes silent, for good.
    if (muted && air) {
      out.disconnect();
      out = new GainNode(air);
      out.connect(master);
    }

    button.classList.toggle("off", muted);
    button.title = muted ? "Turn the sounds on" : "Turn the sounds off";
    button.setAttribute("aria-label", button.title);
  });
  // The scene presses "Poke Pico" too, when somebody touches Pico. That is not a press of the button.
  document.querySelectorAll(".trouble button").forEach((one) => one.addEventListener("click", ({ isTrusted }) => {
    if (isTrusted) {
      play("press");
    }
  }));

  document.documentElement.classList.add("sounds");
  return play;
})();
