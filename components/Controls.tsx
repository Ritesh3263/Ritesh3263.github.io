"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";
import { installScrolling } from "./scroll.mjs";
import { observeSelectedWork } from "./work-reveal.mjs";
import { navigation, person } from "@/data/content";

type NavigationProps = { home?: boolean; workIndex?: boolean };

function sectionHref(id: string, home: boolean) {
  return id === "work" ? "/work/" : (home ? "" : "/") + "#" + id;
}

export function MenuButton({ home = false, workIndex = false }: NavigationProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, set] = useState(false);
  return (
    <>
      <button
        type="button"
        className="menuBtn"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          set(true);
        }}
      >
        <Menu size={21} />
      </button>
      <dialog ref={dialog} aria-label="Site menu" onClose={() => set(false)}>
        <div className="flex items-center justify-between">
          <b>Ritesh Kubde</b>
          <button className="menuBtn" aria-label="Close menu" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <nav aria-label="Mobile">
          {navigation.map(([label, id]) => (
            <a
              key={id}
              onClick={() => dialog.current?.close()}
              href={sectionHref(id, home)}
              aria-current={workIndex && id === "work" ? "page" : undefined}
            >
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </nav>
        <a className="pill light" href={person.resume} download onClick={() => dialog.current?.close()}>
          Download résumé
        </a>
      </dialog>
    </>
  );
}

export function TopBar({ home = false, workIndex = false }: NavigationProps) {
  const [active, set] = useState(false);
  useEffect(installScrolling, []);
  useEffect(() => (home ? observeSelectedWork() : undefined), [home]);
  useEffect(() => {
    if (!home) return;
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const watch = new IntersectionObserver(([entry]) => set(!entry.isIntersecting), {
      rootMargin: "-82px 0px 0px",
    });
    watch.observe(hero);
    const media = matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)");
    const onMove = (event: PointerEvent) => {
      if (!media.matches) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 13;
      (hero as HTMLElement).style.setProperty("--drift", x + "px");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      watch.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [home]);
  const path = home ? "" : "/";
  return (
    <header
      className={"topbar " + (home ? "floating " : "") + (active || !home ? "shown" : "")}
      inert={home && !active}
    >
      <a href={home ? "#top" : "/"} className="brand">
        Ritesh Kubde<span>.</span>
      </a>
      <nav aria-label="Site">
        {navigation.slice(0, 3).map(([t, id]) => (
          <a
            key={id}
            href={sectionHref(id, home)}
            aria-current={workIndex && id === "work" ? "page" : undefined}
          >
            {t}
          </a>
        ))}
        <a className="mini" href={path + "#contact"}>
          Let’s talk <ArrowUpRight size={17} />
        </a>
      </nav>
      <MenuButton home={home} workIndex={workIndex} />
    </header>
  );
}
export function CopyEmail() {
  const [status, set] = useState("");
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => set(""), 3200);
      return () => clearTimeout(timer);
    }
  }, [status]);
  return (
    <button
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(person.email);
          set("Copied");
        } catch {
          set("Select the address to copy");
        }
      }}
    >
      <span aria-live="polite">{status || "Copy email"}</span>
      {status === "Copied" ? <Check size={17} /> : <Copy size={17} />}
    </button>
  );
}
