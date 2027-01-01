// Used by the homepage and the standalone preview.
export function observeSelectedWork() {
  const work = document.getElementById("work");
  if (!work || typeof IntersectionObserver === "undefined") return;

  const items = Array.from(work.querySelectorAll("[data-work-reveal]"));
  const intro = items.slice(0, 2);
  let arriving = false;

  const stackMedia = matchMedia(
    "(pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  const stackEvents = new AbortController();
  const lead = work.querySelector(".workLead");
  const firstCard = lead?.querySelector(".project");
  const topBar = document.querySelector(".topbar");
  const cards = Array.from(work.querySelectorAll(".project"));

  function fitStack() {
    // Measure the regular layout so a previous stack height cannot affect the fit.
    work.removeAttribute("data-work-stack");
    if (!stackMedia.matches || !firstCard || cards.length < 2) return;
    if (cards.some((card) => getComputedStyle(card).display !== "grid")) return;

    const top = (topBar?.offsetHeight ?? 0) + 18;
    const cardHeight = Math.max(...cards.map((card) => card.offsetHeight));
    if (cardHeight + top + 18 > window.innerHeight) return;

    const introHeight = firstCard.getBoundingClientRect().top - lead.getBoundingClientRect().top;
    work.style.setProperty("--work-stack-top", top + "px");
    work.style.setProperty("--work-stack-intro", introHeight + "px");
    work.style.setProperty("--work-stack-height", cardHeight + "px");
    work.style.setProperty("--work-stack-gap", getComputedStyle(work).rowGap);
    work.setAttribute("data-work-stack", "");
  }

  const { signal } = stackEvents;
  window.addEventListener("resize", fitStack, { passive: true, signal });
  stackMedia.addEventListener("change", fitStack, { signal });
  document.fonts?.ready.then(() => {
    if (!signal.aborted) fitStack();
  });
  fitStack();

  // Wait until enough of the card is visible to see the animation.
  const visibleFraction = 0.08;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < visibleFraction) continue;
        if (arriving && intro.includes(entry.target)) continue;
        entry.target.setAttribute("data-work-revealed", "");
        observer.unobserve(entry.target);
      }
    },
    { threshold: visibleFraction },
  );

  // Keep the opening reveal in view when a section link scrolls here.
  function startArrival() {
    arriving = true;
    work.setAttribute("data-work-arriving", "");
    for (const item of intro) {
      observer.unobserve(item);
      item.removeAttribute("data-work-revealed");
    }
  }

  function endArrival() {
    arriving = false;
    work.removeAttribute("data-work-arriving");
    intro.forEach((item) => observer.observe(item));
  }

  work.addEventListener("work-scroll-start", startArrival);
  work.addEventListener("work-scroll-end", endArrival);
  for (const item of items) {
    if (!item.hasAttribute("data-work-revealed")) observer.observe(item);
  }

  return () => {
    stackEvents.abort();
    work.removeAttribute("data-work-stack");
    observer.disconnect();
    work.removeAttribute("data-work-arriving");
    work.removeEventListener("work-scroll-start", startArrival);
    work.removeEventListener("work-scroll-end", endArrival);
  };
}
