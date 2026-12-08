// About page: draws the coffee puddle to fit the content, replays the spill,
// and shows placeholders for images the team hasn't added yet.
(() => {
  const spill = document.querySelector("[data-spill]");
  if (!spill) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const surface = spill.querySelector(".spill-surface");
  const svg = spill.querySelector(".spill-pool");
  const pool = svg.querySelector(".pool");
  const body = svg.querySelector(".pool-body");
  const drops = svg.querySelectorAll(".drop");
  const sheen = svg.querySelector(".pool-sheen");
  const cup = spill.querySelector(".spill-cup");
  const SVG_NS = "http://www.w3.org/2000/svg";

  // ---------- missing images -> labelled dashed slot ("add assets/about/...") ----------
  spill.querySelectorAll(".img-slot img").forEach(img => {
    const markMissing = () => {
      img.closest(".img-slot").classList.add("is-missing");
      if (img.closest(".spill-cup")) drawPuddle(); // placeholder has a different size -> re-aim the spill
    };
    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    } else {
      img.addEventListener("error", markMissing, { once: true });
    }
  });

  // ---------- puddle shape ----------
  // Same seed = same puddle every visit (it shouldn't look different on each load).
  function seeded(seed) {
    return () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
  }

  // A point walking around a rounded rectangle, with its outward normal.
  function perimeter(w, h, inset, r) {
    const W = w - 2 * inset - 2 * r;
    const H = h - 2 * inset - 2 * r;
    const arc = Math.PI * r / 2;
    const parts = [
      [W, s => [inset + r + s, inset, 0, -1]],
      [arc, s => corner(w - inset - r, inset + r, -90, s)],
      [H, s => [w - inset, inset + r + s, 1, 0]],
      [arc, s => corner(w - inset - r, h - inset - r, 0, s)],
      [W, s => [w - inset - r - s, h - inset, 0, 1]],
      [arc, s => corner(inset + r, h - inset - r, 90, s)],
      [H, s => [inset, h - inset - r - s, -1, 0]],
      [arc, s => corner(inset + r, inset + r, 180, s)]
    ];
    function corner(cx, cy, startDeg, s) {
      const a = (startDeg * Math.PI) / 180 + s / r;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)];
    }
    const total = parts.reduce((sum, [len]) => sum + len, 0);
    return { total, at(s) {
      for (const [len, fn] of parts) {
        if (s <= len) return fn(s);
        s -= len;
      }
      return parts[0][1](0);
    } };
  }

  // Smooth closed curve through points (Catmull-Rom -> cubic Bezier).
  function smoothPath(pts) {
    const n = pts.length;
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + " Z";
  }

  function drawPuddle() {
    const w = surface.offsetWidth;
    const h = surface.offsetHeight;
    if (!w || !h) return;

    const wobble = Math.min(26, w * 0.045);           // how wavy the edge is (px)
    const edge = perimeter(w, h, wobble + 4, Math.min(90, w * 0.12));
    const count = Math.max(14, Math.round(edge.total / 150));
    const step = edge.total / count;

    const shape = seed => {
      const rand = seeded(seed);
      return Array.from({ length: count }, (_, i) => {
        const [x, y, nx, ny] = edge.at(i * step);
        const push = (rand() * 2 - 1) * wobble;
        return [x + nx * push, y + ny * push, nx, ny];
      });
    };

    const restA = shape(7);
    const restB = shape(23);
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    body.setAttribute("d", smoothPath(restA));

    // slow "slosh" between two nearby shapes so the puddle never feels frozen
    let slosh = body.querySelector("animate");
    if (!slosh) {
      slosh = document.createElementNS(SVG_NS, "animate");
      slosh.setAttribute("attributeName", "d");
      slosh.setAttribute("dur", "10s");
      slosh.setAttribute("repeatCount", "indefinite");
      slosh.setAttribute("calcMode", "spline");
      slosh.setAttribute("keySplines", ".45 0 .55 1; .45 0 .55 1");
      body.appendChild(slosh);
    }
    const a = smoothPath(restA);
    const b = smoothPath(restA.map((p, i) => [(p[0] + restB[i][0]) / 2, (p[1] + restB[i][1]) / 2]));
    slosh.setAttribute("values", `${a};${b};${a}`);

    // Where the coffee comes from: the centre of the mug body (layout position,
    // so the cup's own wobble animation doesn't throw it off).
    const isMissing = cup.classList.contains("is-missing");
    const ox = cup.offsetLeft + cup.offsetWidth * (isMissing ? 0.5 : 0.41) - surface.offsetLeft;
    const oy = cup.offsetTop + cup.offsetHeight * 0.5 - surface.offsetTop;
    pool.style.transformOrigin = `${ox}px ${oy}px`;

    // splash droplets land just outside the rim; --dx/--dy let CSS fling them out of the cup
    drops.forEach((drop, i) => {
      const [x, y, nx, ny] = restA[Math.floor(((i + 0.5) / drops.length) * count)];
      const dx = x + nx * (wobble + 14);
      const dy = y + ny * (wobble + 14);
      drop.setAttribute("cx", dx.toFixed(1));
      drop.setAttribute("cy", dy.toFixed(1));
      drop.style.setProperty("--dx", `${(ox - dx).toFixed(1)}px`);
      drop.style.setProperty("--dy", `${(oy - dy).toFixed(1)}px`);
    });

    // crema sheen near where the coffee lands
    const rx = Math.min(w * 0.32, 320);
    sheen.setAttribute("cx", (w * 0.28).toFixed(1));
    sheen.setAttribute("cy", (Math.min(h * 0.12, 260)).toFixed(1));
    sheen.setAttribute("rx", rx.toFixed(1));
    sheen.setAttribute("ry", (rx * 0.45).toFixed(1));
    sheen.setAttribute("transform", `rotate(-12 ${sheen.getAttribute("cx")} ${sheen.getAttribute("cy")})`);
  }

  drawPuddle();
  let lastSize = "";
  new ResizeObserver(() => {
    const size = `${surface.offsetWidth}x${surface.offsetHeight}`;
    if (size !== lastSize) {
      lastSize = size;
      drawPuddle();
    }
  }).observe(surface);

  // Freeze the slosh for people who asked for less motion.
  if (reduceMotion.matches && svg.pauseAnimations) {
    svg.pauseAnimations();
  }

  // ---------- "Spill it again" ----------
  const replay = spill.querySelector("[data-spill-replay]");
  if (replay) {
    replay.addEventListener("click", () => {
      spill.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      spill.classList.remove("is-pouring");
      void spill.offsetWidth; // restart CSS animations
      spill.classList.add("is-pouring");
    });
  }
})();
