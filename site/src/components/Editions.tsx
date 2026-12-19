"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { editions } from "@/data/editions";
import { brand, editionsCopy } from "@/data/copy";
import { useReducedMotion } from "@/lib/useReducedMotion";

const EditionStage = dynamic(() => import("./EditionStage"), { ssr: false });

type Stage = "idle" | "ready" | "failed";

export default function Editions() {
  const [sel, setSel] = useState(0);
  const [stage, setStage] = useState<Stage>("idle");
  const [mount, setMount] = useState(false);
  const reduced = useReducedMotion();
  const radios = useRef<(HTMLButtonElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // mount WebGL only when the section approaches the viewport (keeps the film's main thread free)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          import("./EditionStage").then((m) => (m.webglAvailable() ? setMount(true) : setStage("failed")));
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choose = useCallback((i: number, focus = false) => {
    const next = (i + editions.length) % editions.length;
    setSel(next);
    if (focus) radios.current[next]?.focus();
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const k = e.key;
    let next: number | null = null;
    if (k === "ArrowRight" || k === "ArrowDown") next = i + 1;
    else if (k === "ArrowLeft" || k === "ArrowUp") next = i - 1;
    else if (k === "Home") next = 0;
    else if (k === "End") next = editions.length - 1;
    if (next === null) return;
    e.preventDefault();
    choose(next, true);
  };

  const onTouchStart = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    touch.current = { x: e.clientX, y: e.clientY };
  };
  const onTouchEnd = (e: React.PointerEvent) => {
    const t = touch.current;
    touch.current = null;
    if (!t) return;
    const dx = e.clientX - t.x;
    const dy = e.clientY - t.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) choose(sel + (dx < 0 ? 1 : -1));
  };

  const cur = editions[sel];
  const webgl = stage !== "failed";

  return (
    <section ref={sectionRef} id="editions" className="editions" aria-labelledby="t-editions" style={{ "--accent": cur.accent } as React.CSSProperties} data-stage={stage}>
      <div className="editions__inner">
        <div className="editions__panel">
          <p className="eyebrow">{editionsCopy.eyebrow}</p>
          <h2 id="t-editions" className="title">{editionsCopy.title}</h2>
          <p className="lede">{editionsCopy.body}</p>

          <div role="radiogroup" aria-label="Xtreme edition" className="picker">
            {editions.map((ed, i) => (
              <button
                key={ed.id}
                ref={(el) => void (radios.current[i] = el)}
                type="button"
                role="radio"
                aria-checked={i === sel}
                tabIndex={i === sel ? 0 : -1}
                className="picker__item"
                style={{ "--c": ed.accent } as React.CSSProperties}
                onClick={() => choose(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="picker__dot" aria-hidden="true" />
                <span className="picker__name">{ed.name}</span>
              </button>
            ))}
          </div>

          <div className="now" aria-live="polite" aria-atomic="true">
            <p className="now__name" key={cur.id}>{cur.name}</p>
            <p className="now__meta">{brand.pack} · {brand.name}</p>
          </div>
        </div>

        <div ref={wrap} className="editions__stage" onPointerDown={onTouchStart} onPointerUp={onTouchEnd} onPointerCancel={() => (touch.current = null)}>
          {/* Lineup of the supplied pack shots: the no-WebGL / no-JS / loading state, and the poster behind the 3D scene. */}
          <ul className="lineup" aria-hidden={stage === "ready"} data-selected={sel}>
            {editions.map((ed, i) => (
              <li key={ed.id} className={i === sel ? "lineup__item is-on" : "lineup__item"}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ed.still} alt={stage === "ready" ? "" : `${ed.name}, ${brand.pack}`} loading="lazy" decoding="async" width={320} height={780} />
              </li>
            ))}
          </ul>
          {mount && webgl && (
            <div className="editions__gl" aria-hidden="true">
              <EditionStage selected={sel} onSelect={(i) => choose(i)} onReady={() => setStage("ready")} onFail={() => setStage("failed")} reduced={reduced} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
