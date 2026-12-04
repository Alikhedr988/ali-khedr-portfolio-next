/**
 * One requestAnimationFrame loop for every mouse-driven effect on the site:
 * the custom cursor, the hero parallax and the card tilt.
 *
 * - Listeners are passive and only store the pointer position; nothing renders on mousemove.
 * - The loop writes CSS variables and `transform` straight to the elements (no React state).
 * - It runs only while something is still moving, and stops when the pointer is idle
 *   or the tab is hidden.
 * - It never starts on touch screens or with prefers-reduced-motion.
 */

/** Fine pointer with hover (a mouse or trackpad) and no request to reduce motion. */
export function pointerEffectsAllowed() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// Fraction of the remaining distance covered per 60 fps frame
const RING_LERP = 0.3;
const TILT_LERP = 0.15;
const REST = 0.02;

type Layer = { el: HTMLElement; depth: number; ease: number; x: number; y: number };

/** Frame-rate independent lerp factor, so 60 Hz and 144 Hz screens feel the same. */
const k = (lerp: number, dt: number) => 1 - Math.pow(1 - lerp, dt * 60);

export function startPointerEngine(fx: HTMLElement): () => void {
  let px = -200;
  let py = -200;
  let rx = -200;
  let ry = -200;
  let seen = false;
  let raf = 0;
  let last = 0;

  let card: HTMLElement | null = null;
  const tilting = new Map<HTMLElement, { x: number; y: number; tx: number; ty: number }>();

  let hero: HTMLElement | null = null;
  let layers: Layer[] = [];
  let heroTilt: HTMLElement | null = null;
  const heroState = { tx: 0, ty: 0, rotX: 0, rotY: 0 };
  // The hero is only on the home page, so find it again after a client-side navigation
  const bindHero = () => {
    const found = document.querySelector<HTMLElement>("[data-hero]");
    if (found === hero) return;
    hero = found;
    layers = found
      ? Array.from(found.querySelectorAll<HTMLElement>("[data-depth]")).map((el) => ({
          el,
          depth: +(el.dataset.depth ?? 0),
          ease: +(el.dataset.ease ?? TILT_LERP),
          x: 0,
          y: 0,
        }))
      : [];
    heroTilt = found?.querySelector<HTMLElement>("[data-hero-tilt]") ?? null;
  };

  const schedule = () => {
    if (!raf && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };

  function tick(now: number) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    let moving = false;

    bindHero();
    // ── Reads first: one rect for the hovered card and one for the hero ──
    const cardRect = card?.getBoundingClientRect();
    const heroRect = hero?.getBoundingClientRect();

    // ── Cursor: the dot is the pointer itself, the ring catches up ──
    const kr = k(RING_LERP, dt);
    rx += (px - rx) * kr;
    ry += (py - ry) * kr;
    if (Math.abs(px - rx) > REST || Math.abs(py - ry) > REST) moving = true;
    else {
      rx = px;
      ry = py;
    }
    fx.style.setProperty("--mx", `${px}`);
    fx.style.setProperty("--my", `${py}`);
    fx.style.setProperty("--rx", `${rx}`);
    fx.style.setProperty("--ry", `${ry}`);

    // ── Card light: where the pointer is inside the hovered card ──
    if (card && cardRect) {
      card.style.setProperty("--lx", `${(px - cardRect.left).toFixed(1)}px`);
      card.style.setProperty("--ly", `${(py - cardRect.top).toFixed(1)}px`);
    }

    // ── Card tilt ──
    if (card && cardRect && card.dataset.tilt !== undefined) {
      const max = +(card.dataset.tilt || 13);
      const nx = (px - cardRect.left) / cardRect.width;
      const ny = (py - cardRect.top) / cardRect.height;
      const s = tilting.get(card) ?? { x: 0, y: 0, tx: 0, ty: 0 };
      s.tx = (0.5 - ny) * max;
      s.ty = (nx - 0.5) * max;
      tilting.set(card, s);
    }
    const kt = k(TILT_LERP, dt);
    for (const [el, s] of Array.from(tilting)) {
      if (el !== card) {
        s.tx = 0;
        s.ty = 0;
      }
      s.x += (s.tx - s.x) * kt;
      s.y += (s.ty - s.y) * kt;
      const settled = Math.abs(s.x - s.tx) < REST && Math.abs(s.y - s.ty) < REST;
      if (settled && el !== card) {
        el.style.transform = "";
        tilting.delete(el);
      } else {
        el.style.transform = `perspective(1100px) rotateX(${s.x.toFixed(2)}deg) rotateY(${s.y.toFixed(2)}deg)`;
        if (!settled) moving = true;
      }
    }

    // ── Hero parallax: layers follow the pointer while it is over the hero ──
    if (hero && heroRect) {
      const inside = py >= heroRect.top && py <= heroRect.bottom && px >= heroRect.left && px <= heroRect.right;
      if (inside) {
        heroState.tx = ((px - heroRect.left) / heroRect.width - 0.5) * 2;
        heroState.ty = ((py - heroRect.top) / heroRect.height - 0.5) * 2;
      }
      for (const l of layers) {
        const f = k(l.ease, dt);
        const gx = heroState.tx * l.depth;
        const gy = heroState.ty * l.depth;
        l.x += (gx - l.x) * f;
        l.y += (gy - l.y) * f;
        if (Math.abs(gx - l.x) > REST || Math.abs(gy - l.y) > REST) moving = true;
        l.el.style.transform = `translate3d(${l.x.toFixed(2)}px, ${l.y.toFixed(2)}px, 0)`;
      }
      if (heroTilt) {
        const f = k(TILT_LERP, dt);
        const gx = -heroState.ty * 9;
        const gy = heroState.tx * 13;
        heroState.rotX += (gx - heroState.rotX) * f;
        heroState.rotY += (gy - heroState.rotY) * f;
        if (Math.abs(gx - heroState.rotX) > REST || Math.abs(gy - heroState.rotY) > REST) moving = true;
        heroTilt.style.transform = `perspective(1400px) rotateX(${heroState.rotX.toFixed(2)}deg) rotateY(${heroState.rotY.toFixed(2)}deg)`;
      }
    }

    // Stop as soon as everything has settled; the next pointer move starts the loop again
    if (moving) raf = requestAnimationFrame(tick);
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    px = e.clientX;
    py = e.clientY;
    if (!seen) {
      seen = true;
      rx = px;
      ry = py;
      fx.dataset.visible = "true";
    }
    const t = e.target instanceof Element ? e.target : null;
    // Mouse moves inside an iframe never reach this page, so hide the cursor over one
    fx.dataset.visible = t instanceof HTMLIFrameElement ? "false" : "true";
    card = (t?.closest("[data-fx]") as HTMLElement | null) ?? null;
    schedule();
  };
  const onLeave = () => {
    fx.dataset.visible = "false";
    card = null;
    schedule();
  };
  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (seen) schedule();
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", onLeave, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  document.documentElement.dataset.fx = "on";

  return () => {
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("mouseleave", onLeave);
    document.removeEventListener("visibilitychange", onVisibility);
    cancelAnimationFrame(raf);
    delete document.documentElement.dataset.fx;
    tilting.forEach((_, el) => {
      el.style.transform = "";
    });
  };
}
