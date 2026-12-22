/**
 * Hero particle field (design: the `.aura` canvas script in
 * Portfolio_final.html), ported as-is in behavior.
 *
 * Two full-viewport canvases sit behind (z 0) and in front of (z 15) the
 * page. Particles orbit the aura element as a glowing orb, drift to the
 * right edge as the visitor scrolls, push away from the pointer, bounce off
 * elements marked `data-particles-avoid`, and now and then gather on an
 * element marked `data-particles-perch`. They rest while an open case study
 * covers them. With reduced motion the orb is a still picture that scrolls
 * away with the hero, redrawn only when something about it changes.
 *
 * With `words` (design: the FlightStory hero's atoms), `anchor` is a
 * heading and the particles start as its `[data-atom]` words instead of
 * an orb: more of them, mostly in the text color, with the extras leaving
 * as the field forms. The heading gets `data-atoms` while its words are
 * made of particles (style the real words faint then), and `data-slow`,
 * with the extras dropped, if the device can't keep up. A `particles:word`
 * event on a word element ({@link ParticleWordEvent}) moves that word's
 * particles into new text before it changes. Under reduced motion nothing
 * is drawn in this mode and the words stay as they are.
 *
 * With `aside` (the FlightStory page), the scrolled field keeps to the
 * space right of the content column (`--layout-max-width` and
 * `--layout-gutter`) and stays behind the page: it doesn't widen toward
 * the pointer, gather on perches or bounce off avoided elements, so it
 * never sits on or moves across what's being read.
 *
 * @returns A cleanup function that stops the loop and removes the canvases.
 */
export function startParticles(
  anchor: HTMLElement,
  { words = false, aside = false }: { words?: boolean; aside?: boolean } = {}
): (() => void) | undefined {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (words && still) return undefined;
  const aura = anchor;

  function canvas(z: number) {
    const c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = `position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:${z}`;
    document.body.append(c);
    return c;
  }

  const cb = canvas(0);
  const cf = canvas(15);
  const xb = cb.getContext('2d');
  const xf = cf.getContext('2d');
  if (!xb || !xf) {
    cb.remove();
    cf.remove();
    return undefined;
  }

  // Brand gradient stops, pre-rendered into small dot and large glow sprites.
  const STOPS = [
    [124, 92, 255],
    [255, 95, 162],
    [255, 179, 71],
    [61, 224, 255],
    [124, 92, 255],
  ];
  const B = 48;
  const sprS: HTMLCanvasElement[] = [];
  const sprG: HTMLCanvasElement[] = [];

  function color(t: number) {
    const x = t * 4;
    const i = Math.min(3, Math.floor(x));
    const f = x - i;
    const a = STOPS[i];
    const b = STOPS[i + 1];
    return a.map((v, n) => Math.round(v + (b[n] - v) * f));
  }

  function sprite(size: number, alpha: number, rgb: number[]) {
    const s = document.createElement('canvas');
    s.width = s.height = size;
    const x = s.getContext('2d');
    if (x) {
      const h = size / 2;
      const g = x.createRadialGradient(h, h, 0, h, h, h);
      g.addColorStop(0, `rgba(${rgb},${alpha})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      x.fillStyle = g;
      x.fillRect(0, 0, size, size);
    }
    return s;
  }

  for (let k = 0; k < B; k++) {
    const rgb = color(k / B);
    sprS.push(sprite(8, 1, rgb));
    sprG.push(sprite(64, 0.5, rgb));
  }

  /** A solid dot in the current text color, for particles in words. */
  let ink = document.createElement('canvas');
  let inkColor = '';
  function updateInk() {
    const c = getComputedStyle(document.documentElement)
      .getPropertyValue('--color-text')
      .trim();
    if (c === inkColor) return;
    inkColor = c;
    ink = document.createElement('canvas');
    ink.width = ink.height = 16;
    const x = ink.getContext('2d');
    if (!x) return;
    x.fillStyle = c;
    x.beginPath();
    x.arc(8, 8, 7.5, 0, 6.283);
    x.fill();
  }

  interface Particle {
    /** Words mode: leaves as the field forms. */
    extra: boolean;
    /** Words mode: drawn in a brand color while part of a word. */
    hue: boolean;
    /** Words mode: place in a word (page coordinates) and dot size there. */
    wx: number;
    wy: number;
    sz: number;
    u: number;
    st: number;
    k: number;
    away: number;
    ax: number;
    ay: number;
    a: number;
    r: number;
    b: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    d: number;
    ph: number;
    s: number;
    g: boolean;
    f: boolean;
    z: number;
  }
  interface Rect {
    l: number;
    r: number;
    t: number;
    b: number;
    el: Element;
  }

  let nextAway = 0;
  let ss = scrollY;
  let hvs = 0;
  let rects: Rect[] = [];
  let rectsAt = 0;
  let P: Particle[] = [];
  let W = 0;
  let H = 0;
  let D = 1;
  let bx = 0;
  let by = 0;
  let R0 = 0;
  /** Aside: the width right of the content column, in px. */
  let side = 0;
  let mx = -9999;
  let my = -9999;
  let t0 = performance.now();
  let last = t0;
  let raf = 0;
  /** What the still picture was last drawn for. */
  let drawnFor = '';
  let sLast = scrollY;
  /** Words mode: whether the device fell behind, and its frame time. */
  let slow = false;
  let frameAvg = 16;
  let prevFrame = 0;
  /** Words mode: each word element's first particle and count. */
  let ranges = new Map<Element, [number, number]>();

  /** `n` evenly spread points inside `text` set where `el` is. */
  function fillWord(text: string, el: Element, n: number) {
    const cs = getComputedStyle(anchor);
    const r = el.getBoundingClientRect();
    const c = document.createElement('canvas');
    const x = c.getContext('2d', { willReadFrequently: true });
    if (!x) return { p: [] as number[][], s: 2 };
    const font = `800 ${cs.fontSize} ${cs.fontFamily}`;
    x.font = font;
    const m = x.measureText(text);
    const w = Math.ceil(m.width) + 4;
    const h = Math.ceil(r.height);
    c.width = w;
    c.height = h;
    x.font = font;
    const a = m.fontBoundingBoxAscent;
    x.fillText(text, 0, (h - (a + m.fontBoundingBoxDescent)) / 2 + a);
    const data = x.getImageData(0, 0, w, h).data;
    const inked = (px: number, py: number) => {
      px |= 0;
      py |= 0;
      return (
        px >= 0 &&
        py >= 0 &&
        px < w &&
        py < h &&
        data[(py * w + px) * 4 + 3] > 120
      );
    };
    let area = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 120) area++;
    if (!area) return { p: [], s: 2 };
    const step = Math.sqrt(area / n);
    const pts: number[][] = [];
    for (let py = step / 2, row = 0; py < h; py += step * 0.92, row++)
      for (let px = (row % 2) * (step / 2); px < w; px += step)
        if (inked(px, py)) pts.push([px, py]);
    for (let i = pts.length - 1; i > 0; i--) {
      const k = (Math.random() * (i + 1)) | 0;
      [pts[i], pts[k]] = [pts[k], pts[i]];
    }
    const base = pts.length;
    while (pts.length < n && base) pts.push(pts[(Math.random() * base) | 0]);
    pts.length = Math.min(n, pts.length);
    return {
      p: pts.map(([px, py]) => [px + r.left + scrollX, py + r.top + scrollY]),
      s: step * 0.6,
    };
  }

  function place(el: Element, text: string) {
    const range = ranges.get(el);
    if (!range) return;
    const f = fillWord(text, el, range[1]);
    f.p.forEach(([px, py], i) => {
      const q = P[range[0] + i];
      if (q) {
        q.wx = px;
        q.wy = py;
        q.sz = f.s;
      }
    });
  }

  /** Shares the particles between the words by length, then places them. */
  function setType() {
    const els = Array.from(anchor.querySelectorAll('[data-atom]'));
    const len = (el: Element) => el.textContent?.length ?? 0;
    const total = els.reduce((sum, el) => sum + len(el), 0) || 1;
    let from = 0;
    ranges = new Map(
      els.map((el, i) => {
        const n =
          i === els.length - 1
            ? P.length - from
            : Math.round((P.length * len(el)) / total);
        const range: [number, number] = [from, n];
        from += n;
        return [el, range];
      })
    );
    els.forEach((el) => place(el, el.textContent ?? ''));
  }

  const ease = (x: number) => x * x * (3 - 2 * x);

  function layout() {
    drawnFor = ''; // resizing a canvas clears it
    D = Math.min(devicePixelRatio || 1, 1.6);
    W = innerWidth;
    H = innerHeight;
    for (const c of [cb, cf]) {
      c.width = Math.round(W * D);
      c.height = Math.round(H * D);
    }
    const ar = aura.getBoundingClientRect();
    bx = ar.left + ar.width / 2;
    by = ar.top + scrollY + ar.height / 2;
    R0 = ar.width * 0.4;
    // Where the content column ends: centered, at most its max width,
    // with the gutter inside (components/layout/Section).
    const root = getComputedStyle(document.documentElement);
    const rem = parseFloat(root.fontSize) || 16;
    const px = (name: string) => {
      const value = root.getPropertyValue(name).trim();
      return parseFloat(value) * (value.endsWith('rem') ? rem : 1) || 0;
    };
    const column = Math.min(W, px('--layout-max-width') || W);
    side = W - ((W + column) / 2 - px('--layout-gutter'));
    if (words && P.length) setType();
  }

  layout();
  const phone = W < 820;
  // Words mode on a phone: fewer, since the headline is small and phones
  // are slower (1,600 still fill its letters; 700 stay for the field).
  const keep = words && phone ? 700 : phone ? 1100 : 2100;
  const count = words ? (phone ? 1600 : 5600) : keep;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * 6.2832;
    const u = (a / 6.2832 + 200 / 360) % 1;
    P.push({
      extra: i >= keep,
      hue: Math.random() < 0.07,
      wx: 0,
      wy: 0,
      sz: 2,
      u: Math.random(),
      st: i % 2,
      k: Math.random(),
      away: 0,
      ax: 0,
      ay: 0,
      a,
      r: Math.pow(Math.random(), 0.62),
      b: Math.floor(u * B) % B,
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      d: Math.random() * 1.5,
      ph: Math.random() * 6.28,
      s: 0.9 + Math.random() * 1.5,
      g: i % 4 === 0,
      f: Math.random() < 0.42,
      z: 0.6 + Math.random() * 0.8,
    });
  }

  if (words) {
    // Shuffled, so the particles that stay for the field come from every word.
    for (let i = P.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [P[i], P[j]] = [P[j], P[i]];
    }
    setType();
    void document.fonts?.ready.then(layout);
  }

  function onWord(event: Event) {
    const { detail } = event as ParticleWordEvent;
    if (event.target instanceof Element) place(event.target, detail);
  }
  anchor.addEventListener('particles:word', onWord);

  function visibleRects(selector: string) {
    return Array.from(document.querySelectorAll(selector))
      .map((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < H
          ? { l: r.left, r: r.right, t: r.top, b: r.bottom, el }
          : null;
      })
      .filter((r): r is Rect => r !== null);
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    if (document.hidden || !xb || !xf) return;
    // Covered by a case study, once it has finished opening.
    if (document.querySelector('[aria-modal="true"]:not([data-animating])')) {
      last = now;
      return;
    }
    const dark = document.documentElement.dataset.theme === 'dark';
    if (still) {
      const picture = [scrollY, W, H, bx, by, dark].join();
      if (picture === drawnFor) return;
      drawnFor = picture;
    }
    const dt = Math.min(2, (now - last) / 16.67);
    last = now;
    const t = still ? 0 : (now - t0) / 1000;

    const sy = scrollY;
    ss += (sy - ss) * Math.min(1, 0.045 * dt);
    const e = still ? 0 : ease(Math.max(0, Math.min(1, ss / (H * 0.6))));
    const mob = W < 820;
    const hxp = mob ? W * 0.9 : W * 0.86;
    const hvt =
      !still && !aside && mx > -999
        ? Math.max(0, 1 - Math.abs(mx - hxp) / (mob ? 120 : 300))
        : 0;
    hvs += (hvt - hvs) * 0.08 * dt;
    const cx = bx;
    const cy = by - sy;
    const R = R0;

    if (!rectsAt || now - rectsAt > 200) {
      rectsAt = now;
      rects = visibleRects('[data-particles-avoid]');
    }
    if (e > 0.4) {
      for (const rc of rects) {
        const rr = rc.el.getBoundingClientRect();
        rc.l = rr.left;
        rc.r = rr.right;
        rc.t = rr.top;
        rc.b = rr.bottom;
      }
    }

    // Occasionally send a few particles to perch on a visible element.
    if (!still && !aside && e > 0.5 && t > nextAway) {
      nextAway = t + 2.2 + Math.random() * 2.5;
      const els = Array.from(
        document.querySelectorAll('[data-particles-perch]')
      ).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.top > 90 && r.bottom < H - 20 && r.left < W * 0.75;
      });
      if (els.length) {
        const r = els[(Math.random() * els.length) | 0].getBoundingClientRect();
        for (let m = 0; m < 16; m++) {
          const q = P[(Math.random() * P.length) | 0];
          q.away = t + 1.6 + Math.random() * 0.8;
          q.ax = r.left + Math.random() * r.width;
          q.ay = r.top + (Math.random() < 0.5 ? 0 : r.height);
        }
      }
    }

    if (words) {
      // A device that can't keep up keeps only the field's particles.
      if (prevFrame && now - prevFrame < 400)
        frameAvg += (now - prevFrame - frameAvg) * 0.02;
      prevFrame = now;
      // Below about 35 frames a second, judged from 2.5s in.
      if (!slow && t > 2.5 && frameAvg > 28) {
        slow = true;
        P = P.filter((q) => !q.extra);
        anchor.toggleAttribute('data-slow', true);
      }
      anchor.toggleAttribute('data-atoms', !slow && sy < H * 0.12 && t > 1.5);
      updateInk();
    }
    const dsy = sy - sLast;
    sLast = sy;

    const op: GlobalCompositeOperation =
      dark && (!words || e > 0.5) ? 'lighter' : 'source-over';
    for (const x of [xb, xf]) {
      x.setTransform(D, 0, 0, D, 0, 0);
      x.clearRect(0, 0, W, H);
      x.globalCompositeOperation = op;
    }

    for (const q of P) {
      if (words && q.extra && e > 0.97) continue;
      if (words) q.y -= dsy * (1 - e);
      const tx0 = words ? q.wx : cx + Math.cos(q.a) * q.r * R;
      const ty0 = words ? q.wy - sy : cy + Math.sin(q.a) * q.r * R;
      // Aside: within the space past the content, short of its edge.
      const bw = aside
        ? Math.max(8, side - 6)
        : (mob ? W * 0.3 : W * 0.23) * (1 + 0.55 * hvs);
      const hz = q.f ? 1 : -1;
      const hxx =
        W +
        10 -
        Math.pow(q.k, 2.1) * bw +
        Math.sin(t * 0.3 * q.z + q.ph) * 4 * (1 + hvs * 2);
      const hyy =
        Math.pow(q.u, 0.85) * (H + 100) -
        50 +
        Math.sin(t * 0.22 * q.z + q.ph) * 26 * (1 + hvs);
      let tx = tx0 + (hxx - tx0) * e;
      let ty = ty0 + (hyy - ty0) * e;
      let depth = e > 0.5 ? hz : q.f || words ? 1 : -1;
      // Aside: behind the page as soon as the words start to loosen.
      if (aside && e > 0.1) depth = -1;
      if (!still && q.away > t) {
        tx = q.ax + Math.sin(t * 3 + q.ph) * 3;
        ty = q.ay + Math.cos(t * 2.6 + q.ph) * 3;
        depth = 1;
      }

      if (still) {
        q.x = tx;
        q.y = ty;
      } else {
        // Words mode heads for the words at once; the home field staggers
        // each particle's start over its first 1.35s.
        const wait = words ? 0 : q.d * 0.9;
        const go = t > wait;
        // Words hold still enough to read, then loosen into the field.
        const jitter = words ? 0.9 + 2.6 * e : 3.5;
        const ex = Math.cos(t * (words ? 1.1 : 0.5) + q.ph) * jitter;
        const ey = Math.sin(t * (words ? 0.9 : 0.43) + q.ph * 1.3) * jitter;
        if (go) {
          const k2 = Math.min(1, (t - wait) / (words ? 0.5 : 1.6));
          const ks = 0.05 * (1 - e) * k2;
          q.vx += (tx + ex - q.x) * ks * dt;
          q.vy += (ty + ey - q.y) * ks * dt;
          if (e > 0) {
            const ls = Math.min(1, 0.11 * e * k2 * dt);
            q.x += (tx + ex - q.x) * ls;
            q.y += (ty + ey - q.y) * ls;
          }
          const d0x = q.x - cx;
          const d0y = q.y - cy;
          q.vx += -d0y * 0.0009 * (1 - k2) * dt;
          q.vy += d0x * 0.0009 * (1 - k2) * dt;
        }

        // Push away from the pointer with a slight swirl.
        const mdx = q.x - mx;
        const mdy = q.y - my;
        const md = Math.sqrt(mdx * mdx + mdy * mdy);
        // Aside: only while they're still the headline, not in the field.
        if (md < 140 && md > 0.01 && !(aside && e > 0.1)) {
          const f = Math.pow(1 - md / 140, 2) * (1.4 + hvs * 1.2);
          q.vx += (mdx / md) * f * dt + (-mdy / md) * f * 0.4 * dt;
          q.vy += (mdy / md) * f * dt + (mdx / md) * f * 0.4 * dt;
        }

        const damp = Math.pow(0.9 - 0.08 * e, dt);
        q.vx *= damp;
        q.vy *= damp;
        q.x += q.vx * dt;
        q.y += q.vy * dt;

        // Bounce off the nearest edge of an avoided element.
        if (!aside && e > 0.4 && q.k > 0.3 && q.away <= t) {
          for (const c of rects) {
            if (q.x > c.l && q.x < c.r && q.y > c.t && q.y < c.b) {
              const dl = q.x - c.l;
              const dr = c.r - q.x;
              const dtp = q.y - c.t;
              const db = c.b - q.y;
              const mn = Math.min(dl, dr, dtp, db);
              const nudge = (q.st ? 1 : -1) * 0.6;
              if (mn === dl) {
                q.x = c.l - 1;
                q.vx = -Math.abs(q.vx) * 0.3;
                q.vy += nudge;
              } else if (mn === dr) {
                q.x = c.r + 1;
                q.vx = Math.abs(q.vx) * 0.3;
                q.vy += nudge;
              } else if (mn === dtp) {
                q.y = c.t - 1;
                q.vy = -Math.abs(q.vy) * 0.3;
                q.vx += nudge;
              } else {
                q.y = c.b + 1;
                q.vy = Math.abs(q.vy) * 0.3;
                q.vx += nudge;
              }
              break;
            }
          }
        }
      }

      const o = still ? 1 : Math.min(1, 0.25 + t * 0.5);
      const x = depth > 0 ? xf : xb;
      const al = depth > 0 ? 0.55 : 0.85;
      const sz = q.s * (depth > 0 ? 1.25 : 1) * (1 + 0.35 * hvs * e);
      if (words) {
        // In a word: an ink (or brand-colored) dot sized to fill the letter.
        const inWord = Math.max(0, 1 - e * 1.7);
        if (inWord > 0) {
          const z = q.sz * (q.hue ? 1.7 : 1);
          x.globalAlpha = inWord * o;
          x.drawImage(q.hue ? sprS[q.b] : ink, q.x - z, q.y - z, z * 2, z * 2);
        }
        // In the field: a brand-colored dot; the extras fade out.
        if (e > 0 && !(q.extra && e > 0.9)) {
          x.globalAlpha = al * o * Math.min(1, e * 1.5) * (q.extra ? 1 - e : 1);
          x.drawImage(
            sprS[q.b],
            q.x - sz * 1.2,
            q.y - sz * 1.2,
            sz * 2.4,
            sz * 2.4
          );
        }
        continue;
      }
      x.globalAlpha = al * o;
      x.drawImage(
        sprS[q.b],
        q.x - sz * 1.2,
        q.y - sz * 1.2,
        sz * 2.4,
        sz * 2.4
      );
      if (q.g && e < 0.3) {
        x.globalAlpha = (depth > 0 ? 0.1 : 0.16) * o * (1 - e * 3);
        x.drawImage(sprG[q.b], q.x - 18, q.y - 18, 36, 36);
      }
    }

    for (const x of [xb, xf]) {
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
    }
  }

  function onPointerMove(event: PointerEvent) {
    mx = event.clientX;
    my = event.clientY;
  }
  function onPointerLeave() {
    mx = my = -9999;
  }

  addEventListener('pointermove', onPointerMove);
  document.addEventListener('pointerleave', onPointerLeave);
  addEventListener('resize', layout);
  const resize = new ResizeObserver(layout);
  if (aura.parentElement) resize.observe(aura.parentElement);

  if (still) {
    last = performance.now();
    frame(last + 1);
  } else {
    raf = requestAnimationFrame((n) => {
      last = t0 = n;
      frame(n);
    });
  }

  return () => {
    cancelAnimationFrame(raf);
    anchor.removeEventListener('particles:word', onWord);
    anchor.removeAttribute('data-atoms');
    removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerleave', onPointerLeave);
    removeEventListener('resize', layout);
    resize.disconnect();
    cb.remove();
    cf.remove();
  };
}

/**
 * Sent on a `[data-atom]` word to move its particles into new text (the
 * detail) before the word itself changes.
 */
export type ParticleWordEvent = CustomEvent<string>;
