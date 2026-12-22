"use strict";

// Tab groups: click, or the arrow keys.
function openTab(tab) {
  tab.parentElement.querySelectorAll("[role=tab]").forEach((other) => {
    const on = other === tab;
    other.setAttribute("aria-selected", String(on));
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.getAttribute("aria-controls")).hidden = !on;
  });
}

document.querySelectorAll("[role=tablist]").forEach((list) => {
  const tabs = [...list.querySelectorAll("[role=tab]")];

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => openTab(tab));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

      if (step) {
        const next = tabs[(i + step + tabs.length) % tabs.length];
        openTab(next);
        next.focus();
      }
    });
  });
});

// A link to #p-docker opens that tab, also when it comes from another page.
function openLinked(hash) {
  const panel = /^#p-\w+$/.test(hash) && document.querySelector(hash);

  if (panel) {
    openTab(document.getElementById(panel.getAttribute("aria-labelledby")));
    panel.closest("section").scrollIntoView();
  }
}

document.querySelectorAll('a[href^="#p-"]').forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  openLinked(link.hash);
}));
openLinked(location.hash);

document.querySelectorAll(".copy").forEach((button) => button.addEventListener("click", async () => {
  const code = button.previousElementSibling;

  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = "Copied";
  } catch (error) {
    getSelection().selectAllChildren(code);
    button.textContent = "Selected";
  }

  setTimeout(() => { button.textContent = "Copy"; }, 2000);
}));

// The memory squares fill up once, when they come into view.
const boards = document.querySelector(".boards");
const seen = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    boards.classList.add("seen");
    seen.disconnect();
  }
}, { threshold: 0.4 });

seen.observe(boards);
