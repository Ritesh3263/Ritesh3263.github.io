// Shared by the interactive site and the standalone HTML export.
export function installScrolling() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const signal = controller.signal;
  let frame = 0;
  let wheelGoal = null;
  let selected = null;
  let workArrival;
  function position(target) {
    if (target.id === "top") return 0;
    const bar = document.querySelector(".topbar");
    const inset = (bar?.offsetHeight || 0) + (innerHeight < 700 ? 12 : 20);
    return limit(scrollY + target.getBoundingClientRect().top - inset);
  }
  // Reflow only a deliberate section landing. Release it on manual scrolling.
  function resize() {
    stop();
    if (selected?.isConnected) move(position(selected));
  }
  function interrupt() {
    selected = null;
    stop();
  }

  function finishWorkArrival() {
    const notify = workArrival;
    workArrival = undefined;
    notify?.();
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    wheelGoal = null;
    finishWorkArrival();
  }
  function limit(y) {
    return Math.min(Math.max(0, document.documentElement.scrollHeight - innerHeight), Math.max(0, y));
  }
  function move(top) {
    window.scrollTo({ top, behavior: "instant" });
  }
  function travel(goal, target) {
    stop();
    const start = scrollY;
    const distance = goal - start;
    if (reduced.matches || Math.abs(distance) < 3) {
      move(goal);
      return;
    }
    if (target.id === "work") {
      target.dispatchEvent(new Event("work-scroll-start"));
      workArrival = () => target.dispatchEvent(new Event("work-scroll-end"));
    }
    const duration = Math.min(510, 215 + 4.6 * Math.sqrt(Math.abs(distance)));
    const began = performance.now();
    const step = (time) => {
      const t = Math.max(0, Math.min(1, (time - began) / duration));
      // A short acceleration and a longer, soft landing.
      const progress = 1 - (1 - t) ** 3 * (1 + 3 * t);
      move(start + distance * progress);
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        frame = 0;
        finishWorkArrival();
      }
    };
    frame = requestAnimationFrame(step);
  }
  function selectService(button) {
    const guide = button.closest("#services");
    if (!guide) return;
    const id = button.getAttribute("aria-controls");
    guide.querySelectorAll("[data-solution]").forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    guide
      .querySelectorAll(".solution")
      .forEach((panel) => panel.setAttribute("aria-hidden", String(panel.id !== id)));
  }
  function navigate(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.shiftKey ||
      event.ctrlKey ||
      event.altKey
    )
      return;
    const control = event.target.closest?.("button[data-solution]");
    if (control) {
      selectService(control);
      return;
    }
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || link.target || link.hasAttribute("download")) return;
    const hash = link.hash;
    const parts = hash.slice(1).split("::");
    if (parts.length > 1 && location.hash.slice(1).split("::")[0] !== parts[0]) return;
    const target = document.getElementById(parts.at(-1));
    if (!target) return; // The portable file also uses hashes to switch pages.
    if (location.hash !== hash) {
      try {
        history.pushState(null, "", hash);
      } catch {
        return;
      }
    }
    event.preventDefault();
    selected = target;
    const y = position(target);
    if (!target.hasAttribute("tabindex")) {
      target.tabIndex = -1;
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
    travel(y, target);
  }
  // Soften detented mouse wheels only. Leave precision scrolling, touch,
  // keyboard commands, zoom and nested dialogs to the browser.
  function wheel(event) {
    selected = null;
    if (document.documentElement?.classList?.contains("lenis")) {
      stop();
      return;
    }
    const delta = event.deltaY;
    const notch =
      event.deltaMode === 1 ||
      (event.deltaMode === 0 && Math.abs(delta) >= 100 && (delta % 100 === 0 || delta % 120 === 0));
    if (
      !notch ||
      reduced.matches ||
      !event.cancelable ||
      event.defaultPrevented ||
      event.deltaX ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      event.target.closest?.("dialog,textarea,select,[contenteditable]")
    ) {
      stop();
      return;
    }
    const amount = event.deltaMode === 1 ? delta * 32 : delta;
    const pending = wheelGoal === null ? 0 : wheelGoal - scrollY;
    const goal = limit(scrollY + (pending * amount > 0 ? pending : 0) + amount);
    if (goal === scrollY) {
      stop();
      return;
    }
    event.preventDefault();
    if (wheelGoal === null) stop();
    wheelGoal = goal;
    if (frame) return;
    let previous = performance.now() - 10;
    function tick(time) {
      wheelGoal = limit(wheelGoal);
      const diff = wheelGoal - scrollY;
      const dt = Math.max(4, Math.min(50, time - previous));
      previous = time;
      if (Math.abs(diff) < 2.5) {
        move(wheelGoal);
        stop();
        return;
      }
      move(scrollY + Math.sign(diff) * Math.max(1, Math.abs(diff) * (1 - Math.exp(-dt / 42))));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  document.addEventListener("click", navigate, { signal });
  window.addEventListener("resize", resize, { signal, passive: true });
  for (const type of ["keydown", "pointerdown", "touchstart", "popstate", "hashchange"]) {
    window.addEventListener(type, interrupt, { signal, passive: true });
  }
  if (matchMedia("(any-pointer:fine)").matches)
    window.addEventListener("wheel", wheel, { passive: false, signal });
  reduced.addEventListener("change", stop, { signal });
  return () => {
    stop();
    controller.abort();
  };
}
