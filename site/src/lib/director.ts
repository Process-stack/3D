import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { P_FILM_END } from "@/data/story";

/**
 * The single authoritative scroll value.
 * p in [0, P_FILM_END]  -> the pinned film (scenes 1-5)
 * p in (P_FILM_END, 1]  -> the editions section (scene 6)
 * Everything (frame index, camera, copy, lights in the film; focus in the showcase) is derived from p.
 */
type Listener = (p: number) => void;

let p = 0;
const listeners = new Set<Listener>();
let trigger: ScrollTrigger | null = null;

export function getProgress() {
  return p;
}

export function subscribe(fn: Listener) {
  listeners.add(fn);
  fn(p);
  return () => {
    listeners.delete(fn);
  };
}

/** The pinned stage is 100svh; use it (not innerHeight) so mobile URL-bar resizing cannot shift progress. */
function stageHeight(film: HTMLElement) {
  const stage = film.querySelector<HTMLElement>(".film__stage");
  return stage ? stage.offsetHeight : window.innerHeight;
}

function compute(film: HTMLElement, editions: HTMLElement | null) {
  const vh = stageHeight(film);
  const y = window.scrollY;
  const filmTop = film.offsetTop;
  const filmRange = Math.max(1, film.offsetHeight - vh);
  const f = Math.min(1, Math.max(0, (y - filmTop) / filmRange));
  if (!editions || y < filmTop + film.offsetHeight - vh) return f * P_FILM_END;
  const eRange = Math.max(1, editions.offsetHeight);
  const e = Math.min(1, Math.max(0, (y + vh - editions.offsetTop) / (eRange + vh * 0.5)));
  return P_FILM_END + (1 - P_FILM_END) * e;
}

export function startDirector(film: HTMLElement, editions: HTMLElement | null) {
  gsap.registerPlugin(ScrollTrigger);
  trigger?.kill();
  const update = () => {
    const next = compute(film, editions);
    if (Math.abs(next - p) < 1e-5) return;
    p = next;
    listeners.forEach((l) => l(p));
  };
  trigger = ScrollTrigger.create({
    trigger: document.documentElement,
    start: 0,
    end: "max",
    onUpdate: update,
    onRefresh: update,
  });
  update();
  return () => {
    trigger?.kill();
    trigger = null;
  };
}

/** Scroll so that the film reaches progress `target` (scenes use this for the rail and the nav). */
export function scrollToFilmProgress(film: HTMLElement, target: number) {
  const vh = stageHeight(film);
  const y = film.offsetTop + (target / P_FILM_END) * (film.offsetHeight - vh);
  const reduce = document.documentElement.dataset.motion === "static";
  window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
}
