// Everything that moves is switched on here. The styles are in styles/motion.css.
// Without this file the site is complete and still: motion is only ever added on top.

// Fade in once, as they are scrolled to.
const ONCE = [
  ".sec-head", ".statement:not(.lit)", ".facts > div", ".skills > div", ".xp",
  ".card", ".list a", ".photo", ".awards > div", ".tiles h3", ".pair h3", ".posts a", ".points > div", ".flow li",
  ".bars > div", ".tools > div", "tbody tr", ".size", ".stages figure", ".form", ".detail h2",
].join(",");
// Loop, but only while on screen.
const SCENE = "[data-scene]";

const root = document.documentElement;
const KEY = "motion";

export const isStill = () => root.classList.contains("still");

const reveal = new IntersectionObserver(
  (entries) => {
    let i = 0;
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (isIntersecting) {
        target.style.setProperty("--i", Math.min(i++, 8));
        target.dataset.m = "go";
      } else if (boundingClientRect.bottom < 0) {
        delete target.dataset.m; // already scrolled past, for example after going back
      } else if (target.isConnected) continue;
      reveal.unobserve(target);
    }
  },
  { rootMargin: "0px 0px -6% 0px" }
);

const play = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) target.dataset.live = isIntersecting ? "on" : "off";
}, { rootMargin: "160px 0px" });

const each = (node, selector, fn) => {
  if (node.nodeType !== 1) return;
  if (node.matches(selector)) fn(node);
  node.querySelectorAll(selector).forEach(fn);
};

const prepare = (node) => {
  each(node, SCENE, (el) => play.observe(el));
  if (isStill()) return;
  each(node, ONCE, (el) => {
    if (el.dataset.m) return;
    el.dataset.m = "wait";
    reveal.observe(el);
  });
};

export const setStill = (still) => {
  root.classList.toggle("still", still);
  if (still) document.querySelectorAll("[data-m]").forEach((el) => { reveal.unobserve(el); delete el.dataset.m; });
  try { localStorage.setItem(KEY, still ? "off" : "on"); } catch { /* private browsing */ }
};

// Browsers ignore clicks while one page is animating into the next. Finish the animation and pass the click on.
const clickThrough = ({ target, clientX, clientY }) => {
  if (target !== root) return;
  const moving = document.getAnimations().filter((a) => a.effect?.pseudoElement?.startsWith("::view-transition"));
  if (!moving.length) return;
  moving.forEach((a) => a.finish());
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.elementFromPoint(clientX, clientY)?.closest("a, button, input, textarea")?.click();
  }));
};

export const startMotion = () => {
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* private browsing */ }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.toggle("still", saved ? saved === "off" : reduced);
  document.addEventListener("click", clickThrough);
  new MutationObserver((changes) => changes.forEach((c) => c.addedNodes.forEach(prepare)))
    .observe(document.body, { childList: true, subtree: true });
};
