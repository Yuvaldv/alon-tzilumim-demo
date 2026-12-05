/* Roll-up banner pulls out of its cassette as you scroll, with a little overshoot at the top. */
(() => {
  const roll = document.querySelector(".rollup");
  if (!roll) return;
  const easeOutBack = (x) => { const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  window.HERO = {
    update(p) {
      const x = Math.min(1, Math.max(0, (p - 0.03) / 0.6));
      roll.style.setProperty("--u", (x === 0 ? 0 : Math.min(1.02, easeOutBack(x))).toFixed(4));
    },
  };
})();
