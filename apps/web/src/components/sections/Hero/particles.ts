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
 * @returns A cleanup function that stops the loop and removes the canvases.
 */
export function startParticles(aura: HTMLElement): (() => void) | undefined {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  interface Particle {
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
  const P: Particle[] = [];
  let W = 0;
  let H = 0;
  let D = 1;
  let bx = 0;
  let by = 0;
  let R0 = 0;
  let mx = -9999;
  let my = -9999;
  let t0 = performance.now();
  let last = t0;
  let raf = 0;
  /** What the still picture was last drawn for. */
  let drawnFor = '';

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
  }

  layout();
  const count = W < 820 ? 1100 : 2100;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * 6.2832;
    const u = (a / 6.2832 + 200 / 360) % 1;
    P.push({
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
      !still && mx > -999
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
    if (!still && e > 0.5 && t > nextAway) {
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

    const op: GlobalCompositeOperation = dark ? 'lighter' : 'source-over';
    for (const x of [xb, xf]) {
      x.setTransform(D, 0, 0, D, 0, 0);
      x.clearRect(0, 0, W, H);
      x.globalCompositeOperation = op;
    }

    for (const q of P) {
      const tx0 = cx + Math.cos(q.a) * q.r * R;
      const ty0 = cy + Math.sin(q.a) * q.r * R;
      const bw = (mob ? W * 0.3 : W * 0.23) * (1 + 0.55 * hvs);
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
      let depth = e > 0.5 ? hz : q.f ? 1 : -1;
      if (!still && q.away > t) {
        tx = q.ax + Math.sin(t * 3 + q.ph) * 3;
        ty = q.ay + Math.cos(t * 2.6 + q.ph) * 3;
        depth = 1;
      }

      if (still) {
        q.x = tx;
        q.y = ty;
      } else {
        const go = t > q.d * 0.9;
        const ex = Math.cos(t * 0.5 + q.ph) * 3.5;
        const ey = Math.sin(t * 0.43 + q.ph * 1.3) * 3.5;
        if (go) {
          const k2 = Math.min(1, (t - q.d * 0.9) / 1.6);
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
        if (md < 140 && md > 0.01) {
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
        if (e > 0.4 && q.k > 0.3 && q.away <= t) {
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
    removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerleave', onPointerLeave);
    removeEventListener('resize', layout);
    resize.disconnect();
    cb.remove();
    cf.remove();
  };
}
