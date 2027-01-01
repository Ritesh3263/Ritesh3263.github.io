// Optional, self-contained review file. Use out/ for production.
import { existsSync, readFileSync as read, readdirSync as ls, writeFileSync as save } from "node:fs";
import { extname } from "node:path";
import { installScrolling } from "../components/scroll.mjs";
import { observeSelectedWork } from "../components/work-reveal.mjs";
const pages = {},
  assets = {};
const load = (path) => read("out/" + path, "utf8");
const mime = {
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};
function embed(name) {
  const value = "data:" + mime[extname(name)] + ";base64," + read("out/" + name).toString("base64");
  return value;
}
for (const file of [
  ...ls("out/images").map((f) => "images/" + f),
  "parcel.svg",
  "Ritesh-Kubde-Resume.pdf",
])
  assets["/" + file] = embed(file);
const css = [...load("index.html").matchAll(/rel="stylesheet" href="([^"]+)"/g)]
  .map(([, path]) => load(path))
  .join("\n")
  .replaceAll(/\/fonts\/[\w-]+\.woff2/g, (f) => embed(f));
const routeAliases = { "work/chatdeck/": "work/chatmile/" };
const studies = ls("out/work", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => "work/" + entry.name + "/")
  .filter((path) => !Object.hasOwn(routeAliases, path) && existsSync("out/" + path + "index.html"));
for (const path of ["", "work/", ...studies]) {
  const source = load(path + "index.html");
  pages[path] = source
    .split("<body>")[1]
    .split("</body>")[0]
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/href="#(main|contact|top)"/g, (full, id) =>
      path ? 'href="#' + path + "::" + id + '"' : full,
    )
    .replaceAll('href="/work/', 'href="#work/')
    .replaceAll('href="/#', 'href="#')
    .replaceAll('href="/"', 'href="#"');
}
const payload = JSON.stringify({ pages, assets, routeAliases }).replaceAll("<", "\\u003c");
function run({ pages, assets, routeAliases }, observeWork) {
  const pdf = "/Ritesh-Kubde-Resume.pdf";
  const bytes = Uint8Array.from(atob(assets[pdf].split(",")[1]), (c) => c.charCodeAt(0));
  assets[pdf] = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  let current, watcher, stopObservingWork;
  function mount() {
    const [requestedRoute, subtarget] = location.hash.slice(1).split("::");
    const fragment = Object.hasOwn(routeAliases, requestedRoute) ? routeAliases[requestedRoute] : requestedRoute;
    const route = Object.hasOwn(pages, fragment) ? fragment : "";
    if (route !== current) {
      watcher?.disconnect();
      stopObservingWork?.();
      current = route;
      let markup = pages[route];
      for (const [name, data] of Object.entries(assets)) markup = markup.replaceAll(name, data);
      document.body.innerHTML = markup;
      stopObservingWork = observeWork();
      document.querySelectorAll("a[download]").forEach((el) => (el.download = pdf.slice(1)));
      const hero = document.querySelector(".hero"),
        bar = document.querySelector(".floating");
      if (hero) {
        watcher = new IntersectionObserver(
          ([entry]) => {
            bar.classList.toggle("shown", !entry.isIntersecting);
            bar.inert = entry.isIntersecting;
          },
          { rootMargin: "-82px 0px 0px" },
        );
        watcher.observe(hero);
      }
      for (const dialog of document.querySelectorAll("dialog")) {
        const toggle = dialog.previousElementSibling;
        toggle.onclick = () => {
          dialog.showModal();
          toggle.setAttribute("aria-expanded", "true");
        };
        dialog.onclose = () => toggle.setAttribute("aria-expanded", "false");
        dialog.onclick = (e) => {
          if (e.target.closest("button,a")) dialog.close();
        };
      }
      document.querySelector(".copy").onclick = async () => {
        const label = document.querySelector(".copy span");
        try {
          await navigator.clipboard.writeText(document.querySelector(".email").innerText.trim());
          label.innerText = "Copied";
        } catch {
          label.innerText = "Select the address to copy";
        }
        setTimeout(() => (label.innerText = "Copy email"), 3200);
      };
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (route && subtarget) document.getElementById(subtarget)?.scrollIntoView();
    if (!route && fragment) document.getElementById(fragment)?.scrollIntoView();
  }
  window.onhashchange = mount;
  window.onpointermove = (e) => {
    if (matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches)
      document
        .querySelector(".hero")
        ?.style.setProperty("--drift", (e.clientX / innerWidth - 0.5) * 13 + "px");
  };
  mount();
}
save(
  process.argv[2] || "Portfolio.html",
  '<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ritesh Kubde — Portfolio preview</title><link rel="icon" href="' +
    embed("rk.svg") +
    '"><style>' +
    css +
    "</style></head><body><script>(" +
    run.toString() +
    ")(" +
    payload +
    ",(" +
    observeSelectedWork.toString() +
    "));(" +
    installScrolling.toString() +
    ")()</script></body></html>",
);
