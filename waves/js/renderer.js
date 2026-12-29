/* ==========================================================================
   HKDSE Wave Simulation Lab — High-DPI Canvas Renderer
   Renders Transverse, Longitudinal (Air Particles / Slinky + aligned s-x),
   Standing Waves (String + Open/Closed Air Pipes + y1/y2 superposition),
   3-Wave Synchronized Comparison, and Analytical y-t / s-t Oscilloscope.
   ========================================================================== */
(function (global) {
  "use strict";

  const P = global.WAVE_PHYSICS;

  function getPalette(isDark) {
    if (isDark) {
      return {
        bg: "#0f172a",
        chamberBg: "#131e33",
        grid: "rgba(148, 163, 184, 0.13)",
        axis: "#64748b",
        axisText: "#94a3b8",
        ink: "#f1f5f9",
        muted: "#94a3b8",
        transCurve: "#60a5fa",
        transGlow: "rgba(96, 165, 250, 0.28)",
        longCurve: "#2dd4bf",
        longGlow: "rgba(45, 212, 191, 0.28)",
        standCurve: "#a78bfa",
        standGlow: "rgba(167, 139, 250, 0.3)",
        wave1: "#38bdf8",
        wave2: "#fb7185",
        ghost: "rgba(148, 163, 184, 0.65)",
        envelopeFill: "rgba(167, 139, 250, 0.10)",
        envelopeStroke: "rgba(167, 139, 250, 0.42)",
        pressure: "#fb923c",
        p1: "#fbbf24",
        p1Ring: "rgba(251, 191, 36, 0.28)",
        p2: "#f472b6",
        p2Ring: "rgba(244, 114, 182, 0.28)",
        vel: "#34d399",
        acc: "#fb923c",
        node: "#f87171",
        antinode: "#34d399",
        bead: "#93c5fd",
        beadStroke: "#1e3a8a",
        longDot: "#5eead4",
        slinkyBack: "rgba(45, 212, 191, 0.32)",
        slinkyFront: "#2dd4bf",
        ruler: "#38bdf8",
        pillBg: "rgba(15, 23, 42, 0.88)",
        pillBorder: "rgba(148, 163, 184, 0.35)",
        wall: "#94a3b8",
        compBg: "rgba(248, 113, 113, 0.20)",
        compText: "#fca5a5",
        rareBg: "rgba(56, 189, 248, 0.18)",
        rareText: "#7dd3fc"
      };
    }
    return {
      bg: "#ffffff",
      chamberBg: "#f8fafc",
      grid: "rgba(100, 116, 139, 0.14)",
      axis: "#475569",
      axisText: "#64748b",
      ink: "#0f172a",
      muted: "#64748b",
      transCurve: "#2563eb",
      transGlow: "rgba(37, 99, 235, 0.16)",
      longCurve: "#0d9488",
      longGlow: "rgba(13, 148, 136, 0.16)",
      standCurve: "#7c3aed",
      standGlow: "rgba(124, 58, 237, 0.18)",
      wave1: "#0284c7",
      wave2: "#e11d48",
      ghost: "rgba(100, 116, 139, 0.65)",
      envelopeFill: "rgba(124, 58, 237, 0.08)",
      envelopeStroke: "rgba(124, 58, 237, 0.38)",
      pressure: "#ea580c",
      p1: "#d97706",
      p1Ring: "rgba(245, 158, 11, 0.24)",
      p2: "#db2777",
      p2Ring: "rgba(236, 72, 153, 0.24)",
      vel: "#059669",
      acc: "#ea580c",
      node: "#dc2626",
      antinode: "#059669",
      bead: "#3b82f6",
      beadStroke: "#1d4ed8",
      longDot: "#0f766e",
      slinkyBack: "rgba(13, 148, 136, 0.28)",
      slinkyFront: "#0d9488",
      ruler: "#0284c7",
      pillBg: "rgba(255, 255, 255, 0.92)",
      pillBorder: "rgba(148, 163, 184, 0.45)",
      wall: "#475569",
      compBg: "rgba(220, 38, 38, 0.14)",
      compText: "#b91c1c",
      rareBg: "rgba(2, 132, 199, 0.14)",
      rareText: "#0369a1"
    };
  }

  function lbl(lang, zh, en) {
    if (lang === "en") return en;
    if (lang === "both") return zh + " " + en;
    return zh;
  }

  function setupCanvas(canvas, cssHeight) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const rect = canvas.getBoundingClientRect();
    const cssWidth = Math.max(320, Math.round(rect.width || canvas.parentElement.clientWidth || 720));
    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      canvas.style.height = cssHeight + "px";
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W: cssWidth, H: cssHeight };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lineWidth, headLen) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const angle = Math.atan2(dy, dx);
    const hl = Math.min(headLen || 8, len * 0.55);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth || 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(angle - Math.PI / 6), y2 - hl * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - hl * Math.cos(angle + Math.PI / 6), y2 - hl * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawDoubleRuler(ctx, x1, y1, x2, y2, color, text, pal, textOffset) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const angle = Math.atan2(y2 - y1, x2 - x1);
    const hl = 6.5;
    // End arrows
    [
      { x: x1, y: y1, a: angle + Math.PI },
      { x: x2, y: y2, a: angle }
    ].forEach((pt) => {
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x - hl * Math.cos(pt.a - 0.45), pt.y - hl * Math.sin(pt.a - 0.45));
      ctx.lineTo(pt.x - hl * Math.cos(pt.a + 0.45), pt.y - hl * Math.sin(pt.a + 0.45));
      ctx.closePath();
      ctx.fill();
    });

    if (text) {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 + (textOffset || 0);
      drawPill(ctx, mx, my, text, pal.pillBg, color, color, 11);
    }
    ctx.restore();
  }

  function drawPill(ctx, cx, cy, text, bg, border, textColor, fontSize) {
    ctx.save();
    ctx.font = "700 " + (fontSize || 11) + "px 'PingFang TC','Noto Sans TC',-apple-system,sans-serif";
    const m = ctx.measureText(text);
    const padX = 7;
    const h = (fontSize || 11) + 8;
    const w = m.width + padX * 2;
    const x = cx - w / 2;
    const y = cy - h / 2;
    const r = h / 2;

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();

    ctx.fillStyle = bg;
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  function drawGridAxes(ctx, box, domainMax, yMax, yLabel, xLabel, pal, stepX) {
    const { left, right, top, bottom } = box;
    const midY = (top + bottom) / 2;
    const plotW = right - left;
    const plotH = bottom - top;
    const xToPx = (x) => left + (x / domainMax) * plotW;
    const yToPx = (y) => midY - (y / yMax) * (plotH / 2);

    ctx.save();
    // Vertical grid lines
    const dxStep = stepX || (domainMax <= 4 ? 0.5 : 1.0);
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    ctx.font = "600 10.5px 'JetBrains Mono',monospace";
    ctx.fillStyle = pal.axisText;

    for (let x = 0; x <= domainMax + 1e-6; x += dxStep) {
      const px = xToPx(x);
      ctx.beginPath();
      ctx.moveTo(px, top);
      ctx.lineTo(px, bottom);
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const label = Number.isInteger(x) ? String(x) : x.toFixed(1);
      ctx.fillText(label, px, bottom + 5);
    }

    // Horizontal grid lines
    const yTick = yMax <= 3.5 ? 1 : 2;
    for (let y = -Math.floor(yMax); y <= Math.floor(yMax); y += yTick) {
      if (y === 0) continue;
      const py = yToPx(y);
      if (py < top + 2 || py > bottom - 2) continue;
      ctx.beginPath();
      ctx.moveTo(left, py);
      ctx.lineTo(right, py);
      ctx.stroke();

      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText((y > 0 ? "+" : "") + y, left - 7, py);
    }

    // Main axes
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.4;
    // x-axis (equilibrium line)
    ctx.beginPath();
    ctx.moveTo(left, midY);
    ctx.lineTo(right + 4, midY);
    ctx.stroke();
    // y-axis
    ctx.beginPath();
    ctx.moveTo(left, top - 4);
    ctx.lineTo(left, bottom);
    ctx.stroke();

    // Zero label
    ctx.fillStyle = pal.axisText;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("0", left - 7, midY);

    // Axis titles
    ctx.font = "700 11px 'PingFang TC','Noto Sans TC',sans-serif";
    ctx.fillStyle = pal.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(yLabel, left + 6, top - 6);

    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText(xLabel, right, bottom + 19);

    ctx.restore();
    return { xToPx, yToPx, midY, plotW, plotH };
  }

  /**
   * Draw Standing Wave Energy Gauge (Ek vs Ep)
   */
  function drawEnergyGauge(ctx, x, y, w, ekFrac, epFrac, pal, lang) {
    ctx.save();
    const h = 38;
    ctx.fillStyle = pal.pillBg;
    ctx.strokeStyle = pal.pillBorder;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, 8) : ctx.rect(x, y, w, h);
    ctx.fill();
    ctx.stroke();

    ctx.font = "700 10px 'PingFang TC','Noto Sans TC',sans-serif";
    ctx.fillStyle = pal.muted;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(lbl(lang, "能量轉換 Ek ↔ Ep", "Energy Ek ↔ Ep"), x + 8, y + 5);

    const barX = x + 8;
    const barY = y + 20;
    const barW = w - 16;
    const barH = 10;
    const ekW = Math.max(0, barW * ekFrac);

    ctx.fillStyle = pal.vel;
    ctx.fillRect(barX, barY, ekW, barH);
    ctx.fillStyle = pal.standCurve;
    ctx.fillRect(barX + ekW, barY, barW - ekW, barH);

    ctx.font = "700 9.5px 'JetBrains Mono',monospace";
    ctx.fillStyle = pal.vel;
    ctx.textAlign = "right";
    ctx.fillText("Ek " + Math.round(ekFrac * 100) + "%", x + w - 8, y + 5);

    ctx.restore();
  }

  /**
   * 1. RENDER TRANSVERSE TRAVELLING WAVE
   */
  function renderTransverse(canvas, state, isDark) {
    const pal = getPalette(isDark);
    const { ctx, W, H } = setupCanvas(canvas, 380);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    const domainMax = 8.0;
    const yMax = 5.6;
    const box = { left: 52, right: W - 26, top: 44, bottom: H - 40 };
    const { xToPx, yToPx, midY, plotW } = drawGridAxes(
      ctx,
      box,
      domainMax,
      yMax,
      lbl(state.lang, "位移 y (cm)", "Displacement y (cm)"),
      lbl(state.lang, "距離 x (m)", "Distance x (m)"),
      pal,
      1.0
    );

    const d = P.getTravellingDerived(state);
    const t = state.t;

    // Direction propagation indicator at top center
    if (state.showLabels) {
      const dirText = state.direction > 0
        ? lbl(state.lang, "波向右傳播 v = " + d.v.toFixed(2) + " m/s  →", "Wave travels RIGHT v = " + d.v.toFixed(2) + " m/s  →")
        : lbl(state.lang, "←  波向左傳播 v = " + d.v.toFixed(2) + " m/s", "←  Wave travels LEFT v = " + d.v.toFixed(2) + " m/s");
      drawPill(ctx, (box.left + box.right) / 2, 18, dirText, pal.pillBg, pal.transCurve, pal.transCurve, 11.5);
    }

    // Subtle vertical SHM guide rails for discrete beads
    const numBeads = 40;
    ctx.save();
    ctx.strokeStyle = isDark ? "rgba(148,163,184,0.09)" : "rgba(100,116,139,0.10)";
    ctx.lineWidth = 1;
    const topEnvY = yToPx(state.amplitude);
    const botEnvY = yToPx(-state.amplitude);
    for (let i = 0; i <= numBeads; i++) {
      const x = (i / numBeads) * domainMax;
      const px = xToPx(x);
      ctx.beginPath();
      ctx.moveTo(px, topEnvY);
      ctx.lineTo(px, botEnvY);
      ctx.stroke();
    }
    ctx.restore();

    // Shift-method next-instant ghost curve (t + 0.065*T)
    if (state.showShift) {
      const dtGhost = 0.065 * d.T;
      ctx.save();
      ctx.strokeStyle = pal.ghost;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const x = (i / 260) * domainMax;
        const ev = P.evalTravelling(state, x, t + dtGhost);
        const px = xToPx(x);
        const py = yToPx(ev.disp);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Tiny motion arrows on every 4th bead showing shift direction
      for (let i = 2; i < numBeads; i += 4) {
        const x = (i / numBeads) * domainMax;
        const now = P.evalTravelling(state, x, t);
        const next = P.evalTravelling(state, x, t + dtGhost);
        const px = xToPx(x);
        const py1 = yToPx(now.disp);
        const py2 = yToPx(next.disp);
        if (Math.abs(py2 - py1) > 4) {
          drawArrow(ctx, px, py1, px, py2, pal.vel, 1.8, 6);
        }
      }

      drawPill(
        ctx,
        box.right - 95,
        box.top + 14,
        lbl(state.lang, "虛線：下一瞬間波形", "Dashed: Next Instant"),
        pal.pillBg,
        pal.ghost,
        pal.muted,
        10.5
      );
      ctx.restore();
    }

    // Glow + smooth main wave curve
    ctx.save();
    ctx.strokeStyle = pal.transGlow;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const x = (i / 300) * domainMax;
      const ev = P.evalTravelling(state, x, t);
      const px = xToPx(x);
      const py = yToPx(ev.disp);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.strokeStyle = pal.transCurve;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();

    // Discrete beads on the string
    for (let i = 0; i <= numBeads; i++) {
      const x = (i / numBeads) * domainMax;
      const ev = P.evalTravelling(state, x, t);
      const px = xToPx(x);
      const py = yToPx(ev.disp);
      ctx.beginPath();
      ctx.arc(px, py, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = pal.bead;
      ctx.fill();
      ctx.strokeStyle = pal.beadStroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Labels: Wavelength λ, Amplitude A, Crest & Trough
    if (state.showLabels) {
      const crests = P.findPhasePositions(state, t, Math.PI / 2, domainMax);
      const troughs = P.findPhasePositions(state, t, 1.5 * Math.PI, domainMax);

      // Wavelength ruler between two consecutive visible crests
      let drewLambda = false;
      for (let i = 0; i < crests.length - 1; i++) {
        if (crests[i] >= 0.3 && crests[i + 1] <= domainMax - 0.3) {
          const x1 = xToPx(crests[i]);
          const x2 = xToPx(crests[i + 1]);
          const yR = Math.max(box.top + 14, yToPx(state.amplitude) - 22);
          ctx.save();
          ctx.strokeStyle = pal.ruler;
          ctx.setLineDash([3, 3]);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x1, yToPx(state.amplitude));
          ctx.lineTo(x1, yR - 4);
          ctx.moveTo(x2, yToPx(state.amplitude));
          ctx.lineTo(x2, yR - 4);
          ctx.stroke();
          ctx.restore();
          drawDoubleRuler(ctx, x1, yR, x2, yR, pal.ruler, "λ = " + state.wavelength.toFixed(2) + " m", pal, 0);
          drewLambda = true;
          break;
        }
      }

      // Amplitude bar at a visible crest (avoid colliding with P1/P2)
      const isFarFromTracked = (xPos) =>
        Math.abs(xPos - state.p1x) > 0.65 && (!state.showP2 || Math.abs(xPos - state.p2x) > 0.65);

      const cForA = crests.find((c) => c > 0.5 && c < domainMax - 0.5 && isFarFromTracked(c))
        || crests.find((c) => c > 0.5 && c < domainMax - 0.5);
      if (cForA !== undefined) {
        const ax = xToPx(cForA);
        const ayTop = yToPx(state.amplitude);
        drawDoubleRuler(ctx, ax, midY, ax, ayTop, pal.acc, "A", pal, 0);
        if (!drewLambda && isFarFromTracked(cForA)) {
          drawPill(ctx, ax, ayTop - 16, lbl(state.lang, "波峰", "Crest"), pal.pillBg, pal.transCurve, pal.transCurve, 10);
        }
      }

      // Label one trough far enough from P1/P2 so badges never overlap
      const tForL = troughs.find((tr) => tr > 0.7 && tr < domainMax - 0.7 && isFarFromTracked(tr));
      if (tForL !== undefined) {
        const tx = xToPx(tForL);
        const ty = yToPx(-state.amplitude);
        drawPill(ctx, tx, Math.min(box.bottom - 10, ty + 16), state.lang === "en" ? "Trough" : (state.lang === "both" ? "波谷 Trough" : "波谷"), pal.pillBg, pal.borderStrong || pal.axis, pal.muted, 10);
      }
    }

    // Tracked particles P1 and optional P2
    const p1Screen = drawTrackedTransverseParticle(ctx, state, state.p1x, "P₁", pal.p1, pal.p1Ring, xToPx, yToPx, midY, d, pal, box);
    let p2Screen = null;
    if (state.showP2) {
      p2Screen = drawTrackedTransverseParticle(ctx, state, state.p2x, "P₂", pal.p2, pal.p2Ring, xToPx, yToPx, midY, d, pal, box);

      // Phase separation connector along bottom of plot
      const x1 = xToPx(state.p1x);
      const x2 = xToPx(state.p2x);
      if (Math.abs(x2 - x1) > 12) {
        const pd = P.travellingPhaseDiff(state, state.p1x, state.p2x);
        const yB = box.bottom - 14;
        const txt = "Δx = " + pd.ratio.toFixed(2) + "λ (" + Math.round(pd.deg) + "°)";
        drawDoubleRuler(ctx, Math.min(x1, x2), yB, Math.max(x1, x2), yB, pal.p2, txt, pal, 0);
      }
    }

    return {
      domainMax,
      left: box.left,
      right: box.right,
      pxToX: (px) => Math.max(0, Math.min(domainMax, ((px - box.left) / plotW) * domainMax)),
      p1Screen,
      p2Screen
    };
  }

  function drawTrackedTransverseParticle(ctx, state, pxDomain, label, color, ringColor, xToPx, yToPx, midY, derived, pal, box) {
    const ev = P.evalTravelling(state, pxDomain, state.t);
    const px = xToPx(pxDomain);
    const py = yToPx(ev.disp);

    ctx.save();
    // Vertical dashed track
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.45;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(px, box.top);
    ctx.lineTo(px, box.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Velocity vector
    if (state.showVelocity) {
      const vMax = Math.max(0.01, derived.A * derived.omega);
      const vLen = (ev.vel / vMax) * 58;
      if (Math.abs(vLen) > 3) {
        drawArrow(ctx, px, py, px, py - vLen, pal.vel, 2.8, 8);
        ctx.font = "800 10.5px 'JetBrains Mono',monospace";
        ctx.fillStyle = pal.vel;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("v", px + 8, py - vLen * 0.65);
      }
    }

    // Acceleration vector
    if (state.showAccel) {
      const aMax = Math.max(0.01, derived.A * derived.omega * derived.omega);
      const aLen = (ev.acc / aMax) * 44;
      if (Math.abs(aLen) > 3) {
        drawArrow(ctx, px - 6, py, px - 6, py - aLen, pal.acc, 2.2, 7);
        ctx.font = "800 10px 'JetBrains Mono',monospace";
        ctx.fillStyle = pal.acc;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText("a", px - 12, py - aLen * 0.65);
      }
    }

    // Equilibrium anchor dot
    ctx.beginPath();
    ctx.arc(px, midY, 3, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    // Glowing halo + bead
    ctx.beginPath();
    ctx.arc(px, py, 13, 0, Math.PI * 2);
    ctx.fillStyle = ringColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Label pill
    const tagY = py < midY ? py - 22 : py + 22;
    drawPill(ctx, px, Math.max(box.top + 12, Math.min(box.bottom - 12, tagY)), label, color, "#ffffff", "#ffffff", 10.5);
    ctx.restore();

    return { x: px, y: py };
  }

  /**
   * 2. RENDER LONGITUDINAL TRAVELLING WAVE (Particles/Slinky + Aligned s-x Graph)
   */
  function renderLongitudinal(canvas, state, isDark) {
    const pal = getPalette(isDark);
    const { ctx, W, H } = setupCanvas(canvas, 470);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    const domainMax = 8.0;
    const left = 52;
    const right = W - 26;
    const plotW = right - left;
    const xToPx = (x) => left + (x / domainMax) * plotW;

    const chamberTop = 44;
    const chamberBot = 196;
    const chamberMid = (chamberTop + chamberBot) / 2;
    const graphBox = { left, right, top: 242, bottom: H - 38 };

    const d = P.getTravellingDerived(state);
    const t = state.t;

    // Direction badge at top
    if (state.showLabels) {
      const dirText = state.direction > 0
        ? lbl(state.lang, "縱波向右傳播 v = " + d.v.toFixed(2) + " m/s  →（質點左右振動 ∥）", "Longitudinal Wave RIGHT v = " + d.v.toFixed(2) + " m/s  → (Vibration ∥)")
        : lbl(state.lang, "←  縱波向左傳播 v = " + d.v.toFixed(2) + " m/s（質點左右振動 ∥）", "←  Longitudinal Wave LEFT v = " + d.v.toFixed(2) + " m/s (Vibration ∥)");
      drawPill(ctx, (left + right) / 2, 17, dirText, pal.pillBg, pal.longCurve, pal.longCurve, 11);
    }

    // Chamber backdrop + pressure heatmap
    ctx.save();
    ctx.fillStyle = pal.chamberBg;
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.4;
    ctx.fillRect(left, chamberTop, plotW, chamberBot - chamberTop);

    // Density / pressure shading strips
    const cols = 120;
    const stripW = plotW / cols + 0.6;
    for (let i = 0; i < cols; i++) {
      const x = ((i + 0.5) / cols) * domainMax;
      const ev = P.evalTravelling(state, x, t);
      const pNorm = ev.pressureNorm; // +1 at C, -1 at R
      if (pNorm > 0) {
        ctx.fillStyle = isDark
          ? "rgba(248, 113, 113, " + (0.24 * pNorm).toFixed(3) + ")"
          : "rgba(239, 68, 68, " + (0.16 * pNorm).toFixed(3) + ")";
      } else {
        ctx.fillStyle = isDark
          ? "rgba(56, 189, 248, " + (0.20 * -pNorm).toFixed(3) + ")"
          : "rgba(14, 165, 233, " + (0.14 * -pNorm).toFixed(3) + ")";
      }
      ctx.fillRect(left + (i / cols) * plotW, chamberTop, stripW, chamberBot - chamberTop);
    }
    ctx.strokeRect(left, chamberTop, plotW, chamberBot - chamberTop);

    // Find exact C and R positions
    const compXs = P.findPhasePositions(state, t, Math.PI, domainMax);
    const rareXs = P.findPhasePositions(state, t, 0, domainMax);

    // Vertical dashed alignment guides linking C & R down to s-x zero-crossings!
    if (state.showLabels) {
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      compXs.forEach((cx) => {
        const px = xToPx(cx);
        ctx.strokeStyle = pal.node;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.moveTo(px, chamberTop);
        ctx.lineTo(px, graphBox.bottom);
        ctx.stroke();
      });
      rareXs.forEach((rx) => {
        const px = xToPx(rx);
        ctx.strokeStyle = pal.ruler;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.moveTo(px, chamberTop);
        ctx.lineTo(px, graphBox.bottom);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    // Clip medium inside chamber
    ctx.save();
    ctx.beginPath();
    ctx.rect(left + 1, chamberTop + 1, plotW - 2, chamberBot - chamberTop - 2);
    ctx.clip();

    if (state.longStyle === "slinky") {
      // Slinky Helical Spring Rendering
      const loops = 76;
      const coilRx = 10;
      const coilRy = 42;
      for (let i = 0; i < loops; i++) {
        const x0 = (i / (loops - 1)) * domainMax;
        const shift = P.longitudinalVisualShift(state, x0, t);
        const cx = xToPx(x0 + shift);
        const ev = P.evalTravelling(state, x0, t);

        // Back half of coil
        ctx.strokeStyle = pal.slinkyBack;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(cx, chamberMid, coilRx, coilRy, 0, Math.PI / 2, Math.PI * 1.5);
        ctx.stroke();

        // Front half of coil
        ctx.strokeStyle = ev.pressureNorm > 0.35 ? pal.node : pal.slinkyFront;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, chamberMid, coilRx, coilRy, 0, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
      }
    } else {
      // Air Particles Multi-Row Dot Matrix
      const numCols = 44;
      const rows = 5;
      const rowStep = (chamberBot - chamberTop - 36) / (rows - 1);

      // Subtle equilibrium ticks along chamber floor
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let c = 0; c <= numCols; c++) {
        const x0 = (c / numCols) * domainMax;
        const px0 = xToPx(x0);
        ctx.beginPath();
        ctx.moveTo(px0, chamberBot - 7);
        ctx.lineTo(px0, chamberBot);
        ctx.stroke();
      }

      for (let c = 0; c <= numCols; c++) {
        const x0 = (c / numCols) * domainMax;
        const shift = P.longitudinalVisualShift(state, x0, t);
        const px = xToPx(x0 + shift);
        const ev = P.evalTravelling(state, x0, t);

        for (let r = 0; r < rows; r++) {
          const py = chamberTop + 18 + r * rowStep;
          const jitter = ((c * 17 + r * 31) % 5 - 2) * 1.6;
          ctx.beginPath();
          ctx.arc(px, py + jitter, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = ev.pressureNorm > 0.45 ? pal.node : (ev.pressureNorm < -0.45 ? pal.ruler : pal.longDot);
          ctx.globalAlpha = 0.88;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    // Tracked particle P1 (and optional P2) inside chamber
    const p1Shift = P.longitudinalVisualShift(state, state.p1x, t);
    const p1EqPx = xToPx(state.p1x);
    const p1ActPx = xToPx(state.p1x + p1Shift);
    const p1Ev = P.evalTravelling(state, state.p1x, t);

    drawLongitudinalTracked(ctx, p1EqPx, p1ActPx, chamberMid, chamberTop, chamberBot, "P₁", pal.p1, pal.p1Ring, p1Ev, d, state, pal);

    let p2ActPx = null;
    if (state.showP2) {
      const p2Shift = P.longitudinalVisualShift(state, state.p2x, t);
      const p2EqPx = xToPx(state.p2x);
      p2ActPx = xToPx(state.p2x + p2Shift);
      const p2Ev = P.evalTravelling(state, state.p2x, t);
      drawLongitudinalTracked(ctx, p2EqPx, p2ActPx, chamberMid + 26, chamberTop, chamberBot, "P₂", pal.p2, pal.p2Ring, p2Ev, d, state, pal);
    }

    ctx.restore(); // end chamber clip

    // C and R badges between chamber and s-x graph
    if (state.showLabels) {
      const badgeY = chamberBot + 16;
      compXs.forEach((cx) => {
        if (cx > 0.25 && cx < domainMax - 0.25) {
          drawPill(ctx, xToPx(cx), badgeY, lbl(state.lang, "→ C 密部 ←", "→ C Comp ←"), pal.compBg, pal.node, pal.compText, 10);
        }
      });
      rareXs.forEach((rx) => {
        if (rx > 0.25 && rx < domainMax - 0.25) {
          drawPill(ctx, xToPx(rx), badgeY, lbl(state.lang, "← R 疏部 →", "← R Rare →"), pal.rareBg, pal.ruler, pal.rareText, 10);
        }
      });

      // Wavelength ruler between two Compressions on top of chamber
      for (let i = 0; i < compXs.length - 1; i++) {
        if (compXs[i] >= 0.3 && compXs[i + 1] <= domainMax - 0.3) {
          drawDoubleRuler(ctx, xToPx(compXs[i]), chamberTop + 14, xToPx(compXs[i + 1]), chamberTop + 14, pal.ruler, "λ (C–C) = " + state.wavelength.toFixed(2) + " m", pal, 0);
          break;
        }
      }
    }
    ctx.restore();

    // --- Lower Band: Aligned s-x Displacement-Distance Graph ---
    const yMax = 5.6;
    const { yToPx, midY } = drawGridAxes(
      ctx,
      graphBox,
      domainMax,
      yMax,
      lbl(state.lang, "縱向位移 s (cm)［向右為正 +s］", "Longitudinal Disp. s (cm) [+ right]"),
      lbl(state.lang, "平衡位置 x₀ (m)", "Equilibrium Position x₀ (m)"),
      pal,
      1.0
    );

    // Optional Pressure Variation Δp curve (90° out of phase with s)
    if (state.showPressure) {
      ctx.save();
      ctx.strokeStyle = pal.pressure;
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const x = (i / 260) * domainMax;
        const ev = P.evalTravelling(state, x, t);
        const px = xToPx(x);
        const py = yToPx(ev.pressureNorm * state.amplitude);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      drawPill(
        ctx,
        graphBox.right - 92,
        graphBox.top + 14,
        lbl(state.lang, "虛線：壓強變化 Δp", "Dashed: Pressure Δp"),
        pal.pillBg,
        pal.pressure,
        pal.pressure,
        10
      );
      ctx.restore();
    }

    // Optional Next-Instant Shift curve on s-x graph
    if (state.showShift) {
      const dtGhost = 0.065 * d.T;
      ctx.save();
      ctx.strokeStyle = pal.ghost;
      ctx.lineWidth = 1.9;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const x = (i / 260) * domainMax;
        const ev = P.evalTravelling(state, x, t + dtGhost);
        const px = xToPx(x);
        const py = yToPx(ev.disp);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Main s-x curve
    ctx.save();
    ctx.strokeStyle = pal.longGlow;
    ctx.lineWidth = 7;
    ctx.beginPath();
    for (let i = 0; i <= 280; i++) {
      const x = (i / 280) * domainMax;
      const ev = P.evalTravelling(state, x, t);
      const px = xToPx(x);
      const py = yToPx(ev.disp);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.strokeStyle = pal.longCurve;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    // Mark C & R zero crossings directly on s-x axis
    if (state.showLabels) {
      compXs.forEach((cx) => {
        const px = xToPx(cx);
        ctx.beginPath();
        ctx.arc(px, midY, 5, 0, Math.PI * 2);
        ctx.fillStyle = pal.node;
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
      rareXs.forEach((rx) => {
        const px = xToPx(rx);
        ctx.beginPath();
        ctx.arc(px, midY, 5, 0, Math.PI * 2);
        ctx.fillStyle = pal.ruler;
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
    }

    // Plot P1 and P2 dots on s-x graph
    const p1Gy = yToPx(p1Ev.disp);
    drawGraphDot(ctx, p1EqPx, p1Gy, "P₁", pal.p1, pal.p1Ring, graphBox, midY);
    let p2Screen = null;
    if (state.showP2) {
      const p2EqPx = xToPx(state.p2x);
      const p2Ev = P.evalTravelling(state, state.p2x, t);
      const p2Gy = yToPx(p2Ev.disp);
      drawGraphDot(ctx, p2EqPx, p2Gy, "P₂", pal.p2, pal.p2Ring, graphBox, midY);
      p2Screen = { x: p2EqPx, y: p2Gy, altX: p2ActPx, altY: chamberMid + 26 };
    }

    return {
      domainMax,
      left,
      right,
      pxToX: (px) => Math.max(0, Math.min(domainMax, ((px - left) / plotW) * domainMax)),
      p1Screen: { x: p1EqPx, y: p1Gy, altX: p1ActPx, altY: chamberMid },
      p2Screen
    };
  }

  function drawLongitudinalTracked(ctx, eqPx, actPx, cy, top, bot, label, color, ringColor, ev, derived, state, pal) {
    ctx.save();
    // Equilibrium vertical dashed line
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.65;
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(eqPx, top);
    ctx.lineTo(eqPx, bot);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Horizontal displacement segment from equilibrium to actual position
    if (Math.abs(actPx - eqPx) > 2) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(eqPx, cy);
      ctx.lineTo(actPx, cy);
      ctx.stroke();
    }

    // Horizontal velocity arrow
    if (state.showVelocity) {
      const vMax = Math.max(0.01, derived.A * derived.omega);
      const vLen = (ev.vel / vMax) * 44;
      if (Math.abs(vLen) > 3) {
        drawArrow(ctx, actPx, cy - 16, actPx + vLen, cy - 16, pal.vel, 2.5, 7);
      }
    }

    // Halo & bead
    ctx.beginPath();
    ctx.arc(actPx, cy, 12, 0, Math.PI * 2);
    ctx.fillStyle = ringColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(actPx, cy, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    drawPill(ctx, actPx, cy + 20, label, color, "#ffffff", "#ffffff", 10);
    ctx.restore();
  }

  function drawGraphDot(ctx, px, py, label, color, ringColor, box, midY) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.4;
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px, box.top);
    ctx.lineTo(px, box.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.arc(px, py, 10, 0, Math.PI * 2);
    ctx.fillStyle = ringColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    const tagY = py < midY ? py - 18 : py + 18;
    drawPill(ctx, px, Math.max(box.top + 11, Math.min(box.bottom - 11, tagY)), label, color, "#ffffff", "#ffffff", 9.5);
    ctx.restore();
  }

  /**
   * 3. RENDER STANDING / STATIONARY WAVE (String N-N OR Air Column A-A / N-A)
   */
  function renderStanding(canvas, state, isDark) {
    const pal = getPalette(isDark);
    const d = P.getStandingDerived(state);
    const t = state.t;

    if (d.isLongitudinal) {
      return renderStandingPipe(canvas, state, d, pal, isDark);
    }

    // --- Fixed-Fixed Stretched String (Transverse Standing Wave) ---
    const { ctx, W, H } = setupCanvas(canvas, 405);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    const domainMax = d.L;
    const yMax = 5.6;
    const box = { left: 52, right: W - 26, top: 54, bottom: H - 40 };
    const { xToPx, yToPx, midY, plotW } = drawGridAxes(
      ctx,
      box,
      domainMax,
      yMax,
      lbl(state.lang, "位移 y (cm)", "Displacement y (cm)"),
      lbl(state.lang, "弦長位置 x (m)", "Position along String x (m)"),
      pal,
      domainMax <= 4 ? 0.5 : 1.0
    );

    // Header badge (keep clear of top-right energy gauge)
    if (state.showLabels && W >= 480) {
      const hTitle = lbl(
        state.lang,
        "第 " + d.harmonicNumber + " 諧波 (n = " + d.harmonicNumber + ") · 節點 " + d.nodes.length + " 個 · 腹點 " + d.antinodes.length + " 個",
        "Harmonic n = " + d.harmonicNumber + " · " + d.nodes.length + " Nodes · " + d.antinodes.length + " Antinodes"
      );
      const badgeCx = (box.left + (box.right - 172)) / 2;
      drawPill(ctx, Math.max(box.left + 125, badgeCx), 20, hTitle, pal.pillBg, pal.standCurve, pal.standCurve, 10.5);
    }

    // Energy Gauge in top-right
    const evSample = P.evalStanding(state, d.L / (2 * d.harmonicNumber), t);
    drawEnergyGauge(ctx, box.right - 164, 6, 162, evSample.ekFrac, evSample.epFrac, pal, state.lang);

    // Envelope shaded band
    if (state.showEnvelope) {
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const x = (i / 240) * domainMax;
        const env = Math.abs(2 * d.A0 * Math.sin(d.k * x));
        const px = xToPx(x);
        const py = yToPx(env);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = 240; i >= 0; i--) {
        const x = (i / 240) * domainMax;
        const env = -Math.abs(2 * d.A0 * Math.sin(d.k * x));
        ctx.lineTo(xToPx(x), yToPx(env));
      }
      ctx.closePath();
      ctx.fillStyle = pal.envelopeFill;
      ctx.fill();

      ctx.strokeStyle = pal.envelopeStroke;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      [1, -1].forEach((sgn) => {
        ctx.beginPath();
        for (let i = 0; i <= 240; i++) {
          const x = (i / 240) * domainMax;
          const py = yToPx(sgn * Math.abs(2 * d.A0 * Math.sin(d.k * x)));
          if (i === 0) ctx.moveTo(xToPx(x), py);
          else ctx.lineTo(xToPx(x), py);
        }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Multi-instant textbook snapshots (t = 0, T/8, T/4, 3T/8, T/2)
    if (state.showSnapshots) {
      const cosVals = [1, 0.707, 0, -0.707, -1];
      ctx.save();
      cosVals.forEach((cv) => {
        ctx.strokeStyle = isDark ? "rgba(167, 139, 250, 0.25)" : "rgba(124, 58, 237, 0.22)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i <= 200; i++) {
          const x = (i / 200) * domainMax;
          const py = yToPx(2 * d.A0 * Math.sin(d.k * x) * cv);
          if (i === 0) ctx.moveTo(xToPx(x), py);
          else ctx.lineTo(xToPx(x), py);
        }
        ctx.stroke();
      });
      ctx.restore();
    }

    // Superposition Decomposition: Incident wave y1 (→) & Reflected wave y2 (←)
    if (state.showComponents) {
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 2;

      // y1 rightward (blue)
      ctx.strokeStyle = pal.wave1;
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const x = (i / 260) * domainMax;
        const ev = P.evalStanding(state, x, t);
        const px = xToPx(x);
        const py = yToPx(ev.w1);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // y2 leftward (rose)
      ctx.strokeStyle = pal.wave2;
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const x = (i / 260) * domainMax;
        const ev = P.evalStanding(state, x, t);
        const px = xToPx(x);
        const py = yToPx(ev.w2);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Inline decomposition legend
      drawPill(ctx, box.left + 88, box.top + 14, lbl(state.lang, "── y₁ 入射波 (→)", "── y₁ Right (→)"), pal.pillBg, pal.wave1, pal.wave1, 10);
      drawPill(ctx, box.left + 216, box.top + 14, lbl(state.lang, "── y₂ 反射波 (←)", "── y₂ Left (←)"), pal.pillBg, pal.wave2, pal.wave2, 10);
      ctx.restore();
    }

    // Resultant Standing Wave Curve
    ctx.save();
    ctx.strokeStyle = pal.standGlow;
    ctx.lineWidth = 8.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i <= 280; i++) {
      const x = (i / 280) * domainMax;
      const ev = P.evalStanding(state, x, t);
      const px = xToPx(x);
      const py = yToPx(ev.disp);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.strokeStyle = pal.standCurve;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // Discrete beads + optional velocity arrows across string
    const numBeads = 42;
    const vMax = Math.max(0.01, 2 * d.A0 * d.omega);
    for (let i = 0; i <= numBeads; i++) {
      const x = (i / numBeads) * domainMax;
      const ev = P.evalStanding(state, x, t);
      const px = xToPx(x);
      const py = yToPx(ev.disp);

      if (state.showVelocity && i % 3 === 0) {
        const vLen = (ev.vel / vMax) * 48;
        if (Math.abs(vLen) > 4) {
          drawArrow(ctx, px, py, px, py - vLen, pal.vel, 1.7, 6);
        }
      }

      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = pal.standCurve;
      ctx.fill();
    }

    // Rigid clamps at both fixed ends
    ctx.save();
    ctx.fillStyle = pal.wall;
    ctx.fillRect(box.left - 6, midY - 22, 6, 44);
    ctx.fillRect(box.right, midY - 22, 6, 44);
    ctx.restore();

    // Nodes (N) & Antinodes (A) labels + λ/2 ruler
    if (state.showLabels) {
      d.nodes.forEach((nx) => {
        const px = xToPx(nx);
        ctx.save();
        ctx.fillStyle = pal.node;
        ctx.beginPath();
        ctx.moveTo(px, midY - 7);
        ctx.lineTo(px + 6, midY);
        ctx.lineTo(px, midY + 7);
        ctx.lineTo(px - 6, midY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        drawPill(ctx, px, midY + 19, "N", pal.pillBg, pal.node, pal.node, 10);
        ctx.restore();
      });

      d.antinodes.forEach((ax) => {
        const px = xToPx(ax);
        const topY = Math.max(box.top + 14, yToPx(d.maxAmp) - 14);
        drawPill(ctx, px, topY, "A", pal.pillBg, pal.antinode, pal.antinode, 10);
      });

      // N-N = λ/2 ruler on first loop
      if (d.nodes.length >= 2) {
        const x1 = xToPx(d.nodes[0]);
        const x2 = xToPx(d.nodes[1]);
        const yR = box.bottom - 14;
        drawDoubleRuler(ctx, x1, yR, x2, yR, pal.ruler, "N–N = λ/2 = " + (d.lambda / 2).toFixed(2) + " m", pal, 0);
      }
    }

    // Tracked particles P1 & P2
    const p1x = Math.max(0, Math.min(domainMax, state.p1x));
    const p1Screen = drawStandingTracked(ctx, state, p1x, "P₁", pal.p1, pal.p1Ring, xToPx, yToPx, midY, d, pal, box);
    let p2Screen = null;
    if (state.showP2) {
      const p2x = Math.max(0, Math.min(domainMax, state.p2x));
      p2Screen = drawStandingTracked(ctx, state, p2x, "P₂", pal.p2, pal.p2Ring, xToPx, yToPx, midY, d, pal, box);
    }

    return {
      domainMax,
      left: box.left,
      right: box.right,
      pxToX: (px) => Math.max(0, Math.min(domainMax, ((px - box.left) / plotW) * domainMax)),
      p1Screen,
      p2Screen
    };
  }

  function drawStandingTracked(ctx, state, pxDomain, label, color, ringColor, xToPx, yToPx, midY, derived, pal, box) {
    const ev = P.evalStanding(state, pxDomain, state.t);
    const px = xToPx(pxDomain);
    const py = yToPx(ev.disp);
    const vMax = Math.max(0.01, 2 * derived.A0 * derived.omega);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.45;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(px, box.top);
    ctx.lineTo(px, box.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    if (state.showVelocity) {
      const vLen = (ev.vel / vMax) * 58;
      if (Math.abs(vLen) > 3) {
        drawArrow(ctx, px, py, px, py - vLen, pal.vel, 2.8, 8);
      }
    }

    ctx.beginPath();
    ctx.arc(px, py, 13, 0, Math.PI * 2);
    ctx.fillStyle = ringColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    const tagY = py < midY ? py - 22 : py + 22;
    drawPill(ctx, px, Math.max(box.top + 12, Math.min(box.bottom - 12, tagY)), label, color, "#ffffff", "#ffffff", 10.5);
    ctx.restore();
    return { x: px, y: py };
  }

  /**
   * 3B. RENDER LONGITUDINAL STANDING WAVE (Open-Open / Closed-Open Air Column)
   */
  function renderStandingPipe(canvas, state, d, pal, isDark) {
    const { ctx, W, H } = setupCanvas(canvas, 470);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    const domainMax = d.L;
    const left = 52;
    const right = W - 26;
    const plotW = right - left;
    const xToPx = (x) => left + (x / domainMax) * plotW;

    const pipeTop = 52;
    const pipeBot = 186;
    const pipeMid = (pipeTop + pipeBot) / 2;
    const graphBox = { left, right, top: 236, bottom: H - 38 };
    const t = state.t;

    // Header badge (keep clear of top-right energy gauge)
    if (state.showLabels && W >= 480) {
      const pipeName = d.boundary === "closed-open"
        ? lbl(state.lang, "閉口–開口空氣柱 · 第 " + d.harmonicNumber + " 諧波 (僅奇數諧波)", "Closed–Open Pipe · Harmonic m = " + d.harmonicNumber + " (Odd Only)")
        : lbl(state.lang, "兩端開口空氣柱 · 第 " + d.harmonicNumber + " 諧波", "Open–Open Pipe · Harmonic n = " + d.harmonicNumber);
      const badgeCx = (left + (right - 172)) / 2;
      drawPill(ctx, Math.max(left + 135, badgeCx), 20, pipeName, pal.pillBg, pal.standCurve, pal.standCurve, 10.5);
    }

    const evEnergy = P.evalStanding(state, d.antinodes[0] || d.L / 2, t);
    drawEnergyGauge(ctx, right - 164, 6, 162, evEnergy.ekFrac, evEnergy.epFrac, pal, state.lang);

    // Pipe interior + pulsing pressure heatmap
    ctx.save();
    ctx.fillStyle = pal.chamberBg;
    ctx.fillRect(left, pipeTop, plotW, pipeBot - pipeTop);

    const cols = 100;
    const stripW = plotW / cols + 0.6;
    for (let i = 0; i < cols; i++) {
      const x = ((i + 0.5) / cols) * domainMax;
      const ev = P.evalStanding(state, x, t);
      const pNorm = ev.pressureNorm;
      if (pNorm > 0) {
        ctx.fillStyle = isDark
          ? "rgba(248, 113, 113, " + (0.26 * pNorm).toFixed(3) + ")"
          : "rgba(239, 68, 68, " + (0.18 * pNorm).toFixed(3) + ")";
      } else {
        ctx.fillStyle = isDark
          ? "rgba(56, 189, 248, " + (0.22 * -pNorm).toFixed(3) + ")"
          : "rgba(14, 165, 233, " + (0.16 * -pNorm).toFixed(3) + ")";
      }
      ctx.fillRect(left + (i / cols) * plotW, pipeTop, stripW, pipeBot - pipeTop);
    }

    // Pipe top/bottom walls (and solid closed cap on left if closed-open)
    ctx.strokeStyle = pal.wall;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(left, pipeTop);
    ctx.lineTo(right, pipeTop);
    ctx.moveTo(left, pipeBot);
    ctx.lineTo(right, pipeBot);
    ctx.stroke();

    if (d.boundary === "closed-open") {
      ctx.fillStyle = pal.wall;
      ctx.fillRect(left - 7, pipeTop - 2, 9, pipeBot - pipeTop + 4);
    }

    // Air particles oscillating horizontally inside pipe
    ctx.save();
    ctx.beginPath();
    ctx.rect(left + 1, pipeTop + 2, plotW - 2, pipeBot - pipeTop - 4);
    ctx.clip();

    const numCols = 40;
    const rows = 5;
    const rowStep = (pipeBot - pipeTop - 30) / (rows - 1);
    for (let c = 0; c <= numCols; c++) {
      const x0 = (c / numCols) * domainMax;
      const shift = P.standingLongitudinalShift(state, x0, t);
      const px = xToPx(x0 + shift);
      const ev = P.evalStanding(state, x0, t);
      for (let r = 0; r < rows; r++) {
        const py = pipeTop + 15 + r * rowStep;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = ev.pressureNorm > 0.4 ? pal.node : (ev.pressureNorm < -0.4 ? pal.ruler : pal.standCurve);
        ctx.globalAlpha = 0.85;
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Tracked P1 & P2 in pipe
    const p1x = Math.max(0, Math.min(domainMax, state.p1x));
    const p1Shift = P.standingLongitudinalShift(state, p1x, t);
    const p1EqPx = xToPx(p1x);
    const p1ActPx = xToPx(p1x + p1Shift);
    const p1Ev = P.evalStanding(state, p1x, t);

    drawStandingLongParticle(ctx, p1EqPx, p1ActPx, pipeMid, pipeTop, pipeBot, "P₁", pal.p1, pal.p1Ring, p1Ev, d, state, pal);

    let p2ActPx = null;
    if (state.showP2) {
      const p2x = Math.max(0, Math.min(domainMax, state.p2x));
      const p2Shift = P.standingLongitudinalShift(state, p2x, t);
      const p2EqPx = xToPx(p2x);
      p2ActPx = xToPx(p2x + p2Shift);
      const p2Ev = P.evalStanding(state, p2x, t);
      drawStandingLongParticle(ctx, p2EqPx, p2ActPx, pipeMid + 24, pipeTop, pipeBot, "P₂", pal.p2, pal.p2Ring, p2Ev, d, state, pal);
    }
    ctx.restore(); // end clip

    // Alignment dashed lines for Nodes & Antinodes
    if (state.showLabels) {
      const badgeY = pipeBot + 16;
      d.nodes.forEach((nx) => {
        const px = xToPx(nx);
        ctx.save();
        ctx.strokeStyle = pal.node;
        ctx.globalAlpha = 0.45;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(px, pipeTop);
        ctx.lineTo(px, graphBox.bottom);
        ctx.stroke();
        ctx.restore();
        drawPill(ctx, px, badgeY, lbl(state.lang, "N 位移節", "N Disp."), pal.compBg, pal.node, pal.compText, 9.5);
      });
      d.antinodes.forEach((ax) => {
        const px = xToPx(ax);
        ctx.save();
        ctx.strokeStyle = pal.antinode;
        ctx.globalAlpha = 0.45;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(px, pipeTop);
        ctx.lineTo(px, graphBox.bottom);
        ctx.stroke();
        ctx.restore();
        drawPill(ctx, px, badgeY, lbl(state.lang, "A 位移腹", "A Disp."), pal.pillBg, pal.antinode, pal.antinode, 9.5);
      });
    }
    ctx.restore();

    // --- Lower Aligned s-x Standing Wave Graph ---
    const yMax = 5.6;
    const { yToPx, midY } = drawGridAxes(
      ctx,
      graphBox,
      domainMax,
      yMax,
      lbl(state.lang, "縱向位移 s (cm)［向右為正 +s］", "Longitudinal Disp. s (cm) [+ right]"),
      lbl(state.lang, "管長位置 x (m)", "Position along Pipe x (m)"),
      pal,
      domainMax <= 4 ? 0.5 : 1.0
    );

    // Envelope
    if (state.showEnvelope) {
      ctx.save();
      ctx.strokeStyle = pal.envelopeStroke;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      [1, -1].forEach((sgn) => {
        ctx.beginPath();
        for (let i = 0; i <= 220; i++) {
          const x = (i / 220) * domainMax;
          const spatial = d.boundary === "open-open" ? Math.cos(d.k * x) : Math.sin(d.k * x);
          const py = yToPx(sgn * Math.abs(2 * d.A0 * spatial));
          if (i === 0) ctx.moveTo(xToPx(x), py);
          else ctx.lineTo(xToPx(x), py);
        }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Optional pressure wave overlay
    if (state.showPressure) {
      ctx.save();
      ctx.strokeStyle = pal.pressure;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const x = (i / 240) * domainMax;
        const ev = P.evalStanding(state, x, t);
        const py = yToPx(ev.pressureNorm * d.maxAmp);
        if (i === 0) ctx.moveTo(xToPx(x), py);
        else ctx.lineTo(xToPx(x), py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      drawPill(ctx, graphBox.right - 96, graphBox.top + 14, lbl(state.lang, "虛線：壓強變化 Δp", "Dashed: Pressure Δp"), pal.pillBg, pal.pressure, pal.pressure, 10);
      ctx.restore();
    }

    // Optional s1, s2 component decomposition
    if (state.showComponents) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = pal.wave1;
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const x = (i / 220) * domainMax;
        const ev = P.evalStanding(state, x, t);
        const py = yToPx(ev.w1);
        if (i === 0) ctx.moveTo(xToPx(x), py);
        else ctx.lineTo(xToPx(x), py);
      }
      ctx.stroke();

      ctx.strokeStyle = pal.wave2;
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const x = (i / 220) * domainMax;
        const ev = P.evalStanding(state, x, t);
        const py = yToPx(ev.w2);
        if (i === 0) ctx.moveTo(xToPx(x), py);
        else ctx.lineTo(xToPx(x), py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Main resultant s-x standing wave curve
    ctx.save();
    ctx.strokeStyle = pal.standGlow;
    ctx.lineWidth = 7;
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const x = (i / 260) * domainMax;
      const ev = P.evalStanding(state, x, t);
      const py = yToPx(ev.disp);
      if (i === 0) ctx.moveTo(xToPx(x), py);
      else ctx.lineTo(xToPx(x), py);
    }
    ctx.stroke();
    ctx.strokeStyle = pal.standCurve;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();

    const p1Gy = yToPx(p1Ev.disp);
    drawGraphDot(ctx, p1EqPx, p1Gy, "P₁", pal.p1, pal.p1Ring, graphBox, midY);
    let p2Screen = null;
    if (state.showP2) {
      const p2x = Math.max(0, Math.min(domainMax, state.p2x));
      const p2EqPx = xToPx(p2x);
      const p2Ev = P.evalStanding(state, p2x, t);
      const p2Gy = yToPx(p2Ev.disp);
      drawGraphDot(ctx, p2EqPx, p2Gy, "P₂", pal.p2, pal.p2Ring, graphBox, midY);
      p2Screen = { x: p2EqPx, y: p2Gy, altX: p2ActPx, altY: pipeMid + 24 };
    }

    return {
      domainMax,
      left,
      right,
      pxToX: (px) => Math.max(0, Math.min(domainMax, ((px - left) / plotW) * domainMax)),
      p1Screen: { x: p1EqPx, y: p1Gy, altX: p1ActPx, altY: pipeMid },
      p2Screen
    };
  }

  function drawStandingLongParticle(ctx, eqPx, actPx, cy, top, bot, label, color, ringColor, ev, derived, state, pal) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.55;
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(eqPx, top);
    ctx.lineTo(eqPx, bot);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    if (Math.abs(actPx - eqPx) > 2) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(eqPx, cy);
      ctx.lineTo(actPx, cy);
      ctx.stroke();
    }

    if (state.showVelocity) {
      const vMax = Math.max(0.01, 2 * derived.A0 * derived.omega);
      const vLen = (ev.vel / vMax) * 42;
      if (Math.abs(vLen) > 3) {
        drawArrow(ctx, actPx, cy - 15, actPx + vLen, cy - 15, pal.vel, 2.4, 7);
      }
    }

    ctx.beginPath();
    ctx.arc(actPx, cy, 11, 0, Math.PI * 2);
    ctx.fillStyle = ringColor;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(actPx, cy, 6, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    drawPill(ctx, actPx, cy + 18, label, color, "#ffffff", "#ffffff", 9.5);
    ctx.restore();
  }

  /**
   * 4. RENDER 3-WAVE SYNCHRONIZED COMPARISON VIEW
   */
  function renderCompare(canvas, state, isDark) {
    const pal = getPalette(isDark);
    const { ctx, W, H } = setupCanvas(canvas, 555);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    const domainMax = 8.0;
    const left = 52;
    const right = W - 26;
    const plotW = right - left;
    const xToPx = (x) => left + (x / domainMax) * plotW;

    const lambda = state.wavelength;
    const f = state.frequency;
    const A = Math.min(state.amplitude, 4.2);
    const t = state.t;
    const sharedParams = {
      amplitude: A,
      frequency: f,
      wavelength: lambda,
      direction: state.direction
    };

    // Shared vertical λ grid lines across all 3 bands
    ctx.save();
    ctx.strokeStyle = pal.grid;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    for (let x = 0; x <= domainMax + 1e-6; x += lambda / 2) {
      const px = xToPx(x);
      ctx.beginPath();
      ctx.moveTo(px, 34);
      ctx.lineTo(px, H - 24);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    const bandH = 148;
    const gap = 28;
    const y0_1 = 36;
    const y0_2 = y0_1 + bandH + gap;
    const y0_3 = y0_2 + bandH + gap;

    // --- Band 1: Transverse Wave ---
    drawCompareBandHeader(
      ctx, left, right, y0_1 - 12,
      state.lang === "en"
        ? "① Transverse Wave (Vibration ⊥ Velocity)"
        : (state.lang === "both" ? "① 橫波 Transverse（質點振動 ⊥ 波速）" : "① 橫波 Transverse（質點上下振動 ⊥ 波速）"),
      state.lang === "en"
        ? "Net Energy → · Uniform Amp"
        : (state.lang === "both" ? "能量向右 → · Net Energy" : "能量向右淨傳遞 → · 各點振幅相同"),
      pal.transCurve, pal
    );
    const mid1 = y0_1 + bandH / 2;
    ctx.save();
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(left, mid1);
    ctx.lineTo(right, mid1);
    ctx.stroke();

    ctx.strokeStyle = pal.transCurve;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const x = (i / 260) * domainMax;
      const ev = P.evalTravelling(sharedParams, x, t);
      const py = mid1 - (ev.disp / 5.2) * (bandH * 0.44);
      if (i === 0) ctx.moveTo(xToPx(x), py);
      else ctx.lineTo(xToPx(x), py);
    }
    ctx.stroke();

    for (let i = 0; i <= 32; i++) {
      const x = (i / 32) * domainMax;
      const ev = P.evalTravelling(sharedParams, x, t);
      const px = xToPx(x);
      const py = mid1 - (ev.disp / 5.2) * (bandH * 0.44);
      const isHighlight = i === 12;
      ctx.beginPath();
      ctx.arc(px, py, isHighlight ? 6.5 : 3.3, 0, Math.PI * 2);
      ctx.fillStyle = isHighlight ? pal.p1 : pal.bead;
      ctx.fill();
      if (isHighlight) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
    }
    ctx.restore();

    // --- Band 2: Longitudinal Wave ---
    drawCompareBandHeader(
      ctx, left, right, y0_2 - 12,
      state.lang === "en"
        ? "② Longitudinal Wave (Vibration ∥ Velocity)"
        : (state.lang === "both" ? "② 縱波 Longitudinal（質點振動 ∥ 波速）" : "② 縱波 Longitudinal（質點左右振動 ∥ 波速）"),
      state.lang === "en"
        ? "C & R Advance → · Net Energy"
        : (state.lang === "both" ? "C/R 前進 → · Net Energy" : "密部 C / 疏部 R 前進 → · 能量淨傳遞"),
      pal.longCurve, pal
    );
    const top2 = y0_2 + 16;
    const bot2 = y0_2 + bandH - 14;
    const mid2 = (top2 + bot2) / 2;
    ctx.save();
    ctx.fillStyle = pal.chamberBg;
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.2;
    ctx.fillRect(left, top2, plotW, bot2 - top2);

    const cols2 = 100;
    for (let i = 0; i < cols2; i++) {
      const x = ((i + 0.5) / cols2) * domainMax;
      const ev = P.evalTravelling(sharedParams, x, t);
      if (ev.pressureNorm > 0) {
        ctx.fillStyle = isDark
          ? "rgba(248, 113, 113, " + (0.24 * ev.pressureNorm).toFixed(3) + ")"
          : "rgba(239, 68, 68, " + (0.16 * ev.pressureNorm).toFixed(3) + ")";
      } else {
        ctx.fillStyle = isDark
          ? "rgba(56, 189, 248, " + (0.20 * -ev.pressureNorm).toFixed(3) + ")"
          : "rgba(14, 165, 233, " + (0.14 * -ev.pressureNorm).toFixed(3) + ")";
      }
      ctx.fillRect(left + (i / cols2) * plotW, top2, plotW / cols2 + 0.6, bot2 - top2);
    }
    ctx.strokeRect(left, top2, plotW, bot2 - top2);

    ctx.save();
    ctx.beginPath();
    ctx.rect(left + 1, top2 + 1, plotW - 2, bot2 - top2 - 2);
    ctx.clip();
    const numCols = 40;
    const rows = 4;
    const rStep = (bot2 - top2 - 26) / (rows - 1);
    for (let c = 0; c <= numCols; c++) {
      const x0 = (c / numCols) * domainMax;
      const shift = P.longitudinalVisualShift(sharedParams, x0, t);
      const px = xToPx(x0 + shift);
      const isHi = c === 15;
      for (let r = 0; r < rows; r++) {
        const py = top2 + 13 + r * rStep;
        const hiDot = isHi && r === 1;
        ctx.beginPath();
        ctx.arc(px, py, hiDot ? 6.5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = hiDot ? pal.p1 : pal.longDot;
        ctx.fill();
        if (hiDot) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
      }
    }
    ctx.restore();

    const compXs = P.findPhasePositions(sharedParams, t, Math.PI, domainMax);
    const rareXs = P.findPhasePositions(sharedParams, t, 0, domainMax);
    compXs.forEach((cx) => {
      if (cx > 0.3 && cx < domainMax - 0.3) drawPill(ctx, xToPx(cx), bot2 + 11, "C", pal.compBg, pal.node, pal.compText, 9.5);
    });
    rareXs.forEach((rx) => {
      if (rx > 0.3 && rx < domainMax - 0.3) drawPill(ctx, xToPx(rx), bot2 + 11, "R", pal.rareBg, pal.ruler, pal.rareText, 9.5);
    });
    ctx.restore();

    // --- Band 3: Standing Wave (same wavelength λ and frequency f!) ---
    drawCompareBandHeader(
      ctx, left, right, y0_3 - 12,
      state.lang === "en"
        ? "③ Standing Wave (Fixed Nodes N & Antinodes A)"
        : (state.lang === "both" ? "③ 駐波 Standing（節點 N / 腹點 A 固定）" : "③ 駐波 Standing（節點 N / 腹點 A 固定不移）"),
      state.lang === "en"
        ? "No Net Energy · Amp 0 → 2A₀"
        : (state.lang === "both" ? "無淨能量 · No Net Energy" : "無淨能量傳遞 · 振幅由 0 至 2A₀"),
      pal.standCurve, pal
    );
    const mid3 = y0_3 + bandH / 2;
    const k = P.TWO_PI / lambda;
    const omega = P.TWO_PI * f;
    const cosWt = Math.cos(omega * t);

    ctx.save();
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(left, mid3);
    ctx.lineTo(right, mid3);
    ctx.stroke();

    // Envelope
    ctx.strokeStyle = pal.envelopeStroke;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    [1, -1].forEach((sgn) => {
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const x = (i / 240) * domainMax;
        const py = mid3 - (sgn * Math.abs(A * Math.sin(k * x)) / 5.2) * (bandH * 0.46);
        if (i === 0) ctx.moveTo(xToPx(x), py);
        else ctx.lineTo(xToPx(x), py);
      }
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Standing wave curve
    ctx.strokeStyle = pal.standCurve;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const x = (i / 260) * domainMax;
      const py = mid3 - (A * Math.sin(k * x) * cosWt / 5.2) * (bandH * 0.46);
      if (i === 0) ctx.moveTo(xToPx(x), py);
      else ctx.lineTo(xToPx(x), py);
    }
    ctx.stroke();

    // Mark N and A
    for (let n = 0; n * (lambda / 2) <= domainMax + 1e-6; n++) {
      const nx = n * (lambda / 2);
      const px = xToPx(nx);
      ctx.fillStyle = pal.node;
      ctx.beginPath();
      ctx.arc(px, mid3, 4.5, 0, Math.PI * 2);
      ctx.fill();
      if (nx <= domainMax) {
        drawPill(ctx, px, mid3 + 18, "N", pal.pillBg, pal.node, pal.node, 9.5);
      }
      const ax = (n + 0.5) * (lambda / 2);
      if (ax < domainMax - 0.1) {
        drawPill(ctx, xToPx(ax), y0_3 + 14, "A", pal.pillBg, pal.antinode, pal.antinode, 9.5);
      }
    }

    // Two highlighted beads in adjacent loops to illustrate antiphase
    const xLoop1 = Math.min(domainMax - 0.2, lambda * 0.25);
    const xLoop2 = Math.min(domainMax - 0.2, lambda * 0.75);
    [
      { x: xLoop1, c: pal.p1 },
      { x: xLoop2, c: pal.p2 }
    ].forEach((pt) => {
      const py = mid3 - (A * Math.sin(k * pt.x) * cosWt / 5.2) * (bandH * 0.46);
      ctx.beginPath();
      ctx.arc(xToPx(pt.x), py, 6, 0, Math.PI * 2);
      ctx.fillStyle = pt.c;
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.stroke();
    });
    ctx.restore();

    // Bottom distance axis
    ctx.save();
    ctx.font = "600 10.5px 'JetBrains Mono',monospace";
    ctx.fillStyle = pal.axisText;
    ctx.textAlign = "center";
    for (let x = 0; x <= domainMax; x += 1) {
      ctx.fillText(x + " m", xToPx(x), H - 10);
    }
    ctx.restore();

    return { domainMax, left, right, pxToX: () => 0, p1Screen: null, p2Screen: null };
  }

  function drawCompareBandHeader(ctx, left, right, y, title, sub, color, pal) {
    ctx.save();
    ctx.font = "800 11.5px 'PingFang TC','Noto Sans TC',sans-serif";
    const titleW = ctx.measureText(title).width;
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(title, left, y);

    ctx.font = "600 10.5px 'PingFang TC','Noto Sans TC',sans-serif";
    const subW = ctx.measureText(sub).width;
    if (titleW + subW + 18 <= (right - left)) {
      ctx.fillStyle = pal.muted;
      ctx.textAlign = "right";
      ctx.fillText(sub, right, y);
    }
    ctx.restore();
  }

  /**
   * 5. ANALYTICAL SYNCHRONIZED y-t / s-t OSCILLOSCOPE
   */
  function renderOscilloscope(canvas, state, isDark) {
    const pal = getPalette(isDark);
    const { ctx, W, H } = setupCanvas(canvas, 175);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    const isStand = state.mode === "standing";
    const isLong = state.mode === "longitudinal" || (isStand && state.boundary !== "fixed-fixed");
    const derived = isStand ? P.getStandingDerived(state) : P.getTravellingDerived(state);
    const T = derived.T;
    const t = state.t;

    // Choose clean time window showing ~2.6 periods (clamped between 2.5s and 10s)
    const winSpan = Math.max(2.5, Math.min(10.0, T * 2.8));
    const anchorFrac = 0.72;
    const tStart = t > winSpan * anchorFrac ? t - winSpan * anchorFrac : 0;
    const tEnd = tStart + winSpan;

    const yMax = 5.6;
    const box = { left: 52, right: W - 26, top: 24, bottom: H - 30 };
    const plotW = box.right - box.left;
    const plotH = box.bottom - box.top;
    const midY = (box.top + box.bottom) / 2;
    const tToPx = (tau) => box.left + ((tau - tStart) / winSpan) * plotW;
    const yToPx = (val) => midY - (val / yMax) * (plotH / 2);

    // Grid & axes
    ctx.save();
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const tStep = winSpan <= 4 ? 0.5 : (winSpan <= 7 ? 1.0 : 2.0);
    const firstTick = Math.ceil(tStart / tStep) * tStep;
    ctx.font = "600 10px 'JetBrains Mono',monospace";
    ctx.fillStyle = pal.axisText;

    for (let tau = firstTick; tau <= tEnd + 1e-6; tau += tStep) {
      const px = tToPx(tau);
      ctx.beginPath();
      ctx.moveTo(px, box.top);
      ctx.lineTo(px, box.bottom);
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(tau.toFixed(1) + "s", px, box.bottom + 5);
    }

    [-4, -2, 2, 4].forEach((yv) => {
      const py = yToPx(yv);
      ctx.beginPath();
      ctx.moveTo(box.left, py);
      ctx.lineTo(box.right, py);
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText((yv > 0 ? "+" : "") + yv, box.left - 7, py);
    });

    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(box.left, midY);
    ctx.lineTo(box.right, midY);
    ctx.moveTo(box.left, box.top);
    ctx.lineTo(box.left, box.bottom);
    ctx.stroke();

    ctx.fillStyle = pal.axisText;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("0", box.left - 7, midY);

    ctx.font = "700 10.5px 'PingFang TC','Noto Sans TC',sans-serif";
    ctx.fillStyle = pal.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(
      isLong ? lbl(state.lang, "s (cm)", "s (cm)") : lbl(state.lang, "y (cm)", "y (cm)"),
      box.left + 6,
      box.top - 4
    );
    ctx.restore();

    // Helper to evaluate displacement at (xPos, tau)
    const evalAt = (xPos, tau) => {
      if (isStand) {
        const clamped = Math.max(0, Math.min(derived.L, xPos));
        return P.evalStanding(state, clamped, tau).disp;
      }
      return P.evalTravelling(state, xPos, tau).disp;
    };

    const drawTrace = (xPos, color, width) => {
      ctx.save();
      // Past solid trace (tStart -> t)
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      let started = false;
      const steps = 240;
      for (let i = 0; i <= steps; i++) {
        const tau = tStart + (i / steps) * winSpan;
        if (tau > t) break;
        const px = tToPx(tau);
        const py = yToPx(evalAt(xPos, tau));
        if (!started) { ctx.moveTo(px, py); started = true; }
        else ctx.lineTo(px, py);
      }
      // Always connect exactly to current t
      ctx.lineTo(tToPx(t), yToPx(evalAt(xPos, t)));
      ctx.stroke();

      // Future faint dashed preview (t -> tEnd)
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.32;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = width - 0.6;
      ctx.beginPath();
      ctx.moveTo(tToPx(t), yToPx(evalAt(xPos, t)));
      for (let i = 1; i <= 80; i++) {
        const tau = t + (i / 80) * (tEnd - t);
        ctx.lineTo(tToPx(tau), yToPx(evalAt(xPos, tau)));
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    if (state.showP2) {
      drawTrace(state.p2x, pal.p2, 2.2);
    }
    drawTrace(state.p1x, pal.p1, 2.6);

    // Current time vertical cursor
    const nowPx = tToPx(t);
    ctx.save();
    ctx.strokeStyle = pal.axis;
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(nowPx, box.top);
    ctx.lineTo(nowPx, box.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    // Current dots on cursor
    if (state.showP2) {
      const p2y = yToPx(evalAt(state.p2x, t));
      ctx.beginPath();
      ctx.arc(nowPx, p2y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.p2;
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
    const p1y = yToPx(evalAt(state.p1x, t));
    ctx.beginPath();
    ctx.arc(nowPx, p1y, 6, 0, Math.PI * 2);
    ctx.fillStyle = pal.p1;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Period T dimension ruler on top of scope
    if (T <= winSpan * 0.85) {
      const rStart = tStart + winSpan * 0.08;
      const rEnd = rStart + T;
      if (rEnd <= tEnd - winSpan * 0.05) {
        drawDoubleRuler(ctx, tToPx(rStart), box.top + 12, tToPx(rEnd), box.top + 12, pal.ruler, "T = " + T.toFixed(2) + " s", pal, 0);
      }
    }
    ctx.restore();
  }

  global.WAVE_RENDERER = {
    renderTransverse,
    renderLongitudinal,
    renderStanding,
    renderCompare,
    renderOscilloscope
  };
})(window);
