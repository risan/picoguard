Promise.allSettled(["Dela", "DM Mono"].map((name) => document.fonts.load(`40px "${name}"`))).then(() => import("./main.js"));
