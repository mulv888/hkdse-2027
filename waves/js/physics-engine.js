/* ==========================================================================
   HKDSE Wave Physics Engine — Exact Analytical Kinematics & Wave Equations
   Supports:
   1. Transverse Travelling Wave: y(x, t) = A sin(kx - d·ωt)
   2. Longitudinal Travelling Wave: s(x0, t) = A sin(kx0 - d·ωt), Δp ∝ -∂s/∂x0
   3. Standing Waves:
      - Fixed-Fixed String (Transverse, N-N): y = 2A0 sin(kx) cos(ωt)
      - Open-Open Pipe (Longitudinal, A-A):   s = 2A0 cos(kx) cos(ωt)
      - Closed-Open Pipe (Longitudinal, N-A): s = 2A0 sin(kx) cos(ωt), odd m
   ========================================================================== */
(function (global) {
  "use strict";

  const TWO_PI = Math.PI * 2;

  /**
   * Compute derived wave quantities for Travelling Waves (Transverse & Longitudinal)
   */
  function getTravellingDerived(params) {
    const f = params.frequency;        // Hz
    const lambda = params.wavelength;  // m
    const A = params.amplitude;        // cm
    const dir = params.direction;      // +1 (right) or -1 (left)
    const v = f * lambda;              // m/s
    const T = 1 / f;                   // s
    const k = TWO_PI / lambda;         // rad/m
    const omega = TWO_PI * f;          // rad/s
    return { f, lambda, A, dir, v, T, k, omega };
  }

  /**
   * Evaluate travelling wave displacement (cm), velocity (cm/s), acceleration (cm/s^2),
   * spatial slope ds/dx (cm/m), and normalized pressure excess (-cos phase, in [-1, 1]).
   */
  function evalTravelling(params, x, t) {
    const d = getTravellingDerived(params);
    const phase = d.k * x - d.dir * d.omega * t;
    const sinP = Math.sin(phase);
    const cosP = Math.cos(phase);

    const disp = d.A * sinP;
    const vel = -d.dir * d.A * d.omega * cosP;
    const acc = -d.omega * d.omega * disp;
    const slope = d.A * d.k * cosP;
    const pressureNorm = -cosP; // +1 at Compression (C), -1 at Rarefaction (R)
    return { disp, vel, acc, slope, pressureNorm, phase };
  }

  /**
   * Find exact x positions of Crests/Troughs (or Compressions/Rarefactions) in [0, domainMax].
   * For longitudinal wave s = A sin(kx - d·ωt):
   *   Compression (C): -cos(phase) = +1 => phase = (2m + 1)π  (s = 0, negative slope)
   *   Rarefaction (R): -cos(phase) = -1 => phase = 2mπ        (s = 0, positive slope)
   * For transverse wave y = A sin(kx - d·ωt):
   *   Crest:  phase = 2mπ + π/2
   *   Trough: phase = 2mπ + 3π/2
   */
  function findPhasePositions(params, t, targetPhaseMod2Pi, domainMax) {
    const d = getTravellingDerived(params);
    // k*x - dir*omega*t = targetPhaseMod2Pi + 2π*m
    // x = (targetPhaseMod2Pi + dir*omega*t + 2π*m) / k
    const base = (targetPhaseMod2Pi + d.dir * d.omega * t) / d.k;
    const mMin = Math.floor((-base) / d.lambda) - 1;
    const mMax = Math.ceil((domainMax - base) / d.lambda) + 1;
    const xs = [];
    for (let m = mMin; m <= mMax; m++) {
      const x = base + m * d.lambda;
      if (x >= -1e-6 && x <= domainMax + 1e-6) {
        xs.push(Math.max(0, Math.min(domainMax, x)));
      }
    }
    return xs;
  }

  /**
   * Compute safe visual horizontal displacement (in domain meters) for longitudinal particles
   * so particles visibly compress/rarefy without ever crossing past neighbors.
   */
  function longitudinalVisualShift(params, x0, t) {
    const d = getTravellingDerived(params);
    // Max safe visual amplitude in meters: k * A_vis <= 0.66 => A_vis <= 0.66 / k
    const rawVis = 0.085 * d.A; // scales proportionally with amplitude A (1..5 cm -> 0.085..0.425 m)
    const maxSafe = 0.66 / d.k;
    const visAmp = Math.min(rawVis, maxSafe);
    const phase = d.k * x0 - d.dir * d.omega * t;
    return visAmp * Math.sin(phase);
  }

  /**
   * Phase comparison between two particles at x1 and x2 on a travelling wave.
   */
  function travellingPhaseDiff(params, x1, x2) {
    const dx = Math.abs(x2 - x1);
    const ratio = dx / params.wavelength; // Δx / λ
    const frac = ratio - Math.floor(ratio); // in [0, 1)
    let deg = frac * 360;
    if (deg > 180) deg = 360 - deg;
    // Normalize edge near 0 / 180
    let kind = "general";
    if (deg <= 5) {
      kind = "in-phase";
      deg = 0;
    } else if (Math.abs(180 - deg) <= 5) {
      kind = "antiphase";
      deg = 180;
    }
    return {
      dx,
      ratio,
      deg,
      radPi: deg / 180,
      kind
    };
  }

  /**
   * Compute derived quantities for Standing Waves.
   * boundary: "fixed-fixed" (string, N-N) | "open-open" (pipe, A-A) | "closed-open" (pipe, N-A)
   */
  function getStandingDerived(params) {
    const L = params.length;          // m
    const v = params.waveSpeed;       // m/s
    const A0 = params.compAmplitude;  // cm (single travelling wave amplitude; antinode = 2*A0)
    const boundary = params.boundary; // "fixed-fixed" | "open-open" | "closed-open"
    const modeIdx = params.harmonic;  // 1..6 for fixed-fixed, 1..5 for open-open, 1..4 (odd m=1,3,5,7) for closed-open

    let harmonicNumber, lambda, f, f1, k, nodes, antinodes, overtoneIndex;

    if (boundary === "closed-open") {
      harmonicNumber = 2 * modeIdx - 1; // 1, 3, 5, 7
      overtoneIndex = modeIdx - 1;
      lambda = (4 * L) / harmonicNumber;
      f1 = v / (4 * L);
      f = harmonicNumber * f1;
      k = (harmonicNumber * Math.PI) / (2 * L);
      nodes = [];
      antinodes = [];
      for (let j = 0; 2 * j <= harmonicNumber; j++) {
        nodes.push((2 * j * L) / harmonicNumber);
      }
      for (let j = 0; 2 * j + 1 <= harmonicNumber; j++) {
        antinodes.push(((2 * j + 1) * L) / harmonicNumber);
      }
    } else if (boundary === "open-open") {
      harmonicNumber = modeIdx; // 1, 2, 3, 4, 5
      overtoneIndex = modeIdx - 1;
      lambda = (2 * L) / harmonicNumber;
      f1 = v / (2 * L);
      f = harmonicNumber * f1;
      k = (harmonicNumber * Math.PI) / L;
      nodes = [];
      antinodes = [];
      for (let j = 0; j < harmonicNumber; j++) {
        nodes.push(((j + 0.5) * L) / harmonicNumber);
      }
      for (let j = 0; j <= harmonicNumber; j++) {
        antinodes.push((j * L) / harmonicNumber);
      }
    } else {
      // fixed-fixed string (N-N)
      harmonicNumber = modeIdx; // 1..6
      overtoneIndex = modeIdx - 1;
      lambda = (2 * L) / harmonicNumber;
      f1 = v / (2 * L);
      f = harmonicNumber * f1;
      k = (harmonicNumber * Math.PI) / L;
      nodes = [];
      antinodes = [];
      for (let j = 0; j <= harmonicNumber; j++) {
        nodes.push((j * L) / harmonicNumber);
      }
      for (let j = 0; j < harmonicNumber; j++) {
        antinodes.push(((j + 0.5) * L) / harmonicNumber);
      }
    }

    const T = 1 / f;
    const omega = TWO_PI * f;
    const maxAmp = 2 * A0;
    const isLongitudinal = boundary !== "fixed-fixed";

    return {
      L, v, A0, maxAmp, boundary, modeIdx, harmonicNumber, overtoneIndex,
      lambda, f, f1, T, k, omega, nodes, antinodes, isLongitudinal
    };
  }

  /**
   * Evaluate standing wave at position x and time t:
   * returns resultant disp, incident w1 (right), reflected w2 (left), velocity, acc,
   * spatial envelope factor S(x), pressureNorm (for pipes), and energy fractions (ekFrac, epFrac).
   */
  function evalStanding(params, x, t) {
    const d = getStandingDerived(params);
    const kx = d.k * x;
    const wt = d.omega * t;
    const cosWt = Math.cos(wt);
    const sinWt = Math.sin(wt);

    let spatial, w1, w2, pressureSpatial;
    if (d.boundary === "open-open") {
      spatial = Math.cos(kx);
      w1 = d.A0 * Math.cos(kx - wt);
      w2 = d.A0 * Math.cos(kx + wt);
      // Δp ∝ -∂s/∂x = +2A0 k sin(kx) cos(wt)
      pressureSpatial = Math.sin(kx);
    } else {
      // fixed-fixed or closed-open: displacement node at x = 0
      spatial = Math.sin(kx);
      w1 = d.A0 * Math.sin(kx - wt);
      w2 = d.A0 * Math.sin(kx + wt);
      // Δp ∝ -∂s/∂x = -2A0 k cos(kx) cos(wt)
      pressureSpatial = -Math.cos(kx);
    }

    const disp = 2 * d.A0 * spatial * cosWt; // equals w1 + w2 identically
    const vel = -2 * d.A0 * d.omega * spatial * sinWt;
    const acc = -d.omega * d.omega * disp;
    const envelope = Math.abs(2 * d.A0 * spatial);
    const pressureNorm = pressureSpatial * cosWt; // in [-1, 1]
    const epFrac = cosWt * cosWt;
    const ekFrac = sinWt * sinWt;

    return { disp, w1, w2, vel, acc, spatial, envelope, pressureNorm, epFrac, ekFrac };
  }

  /**
   * Safe visual horizontal shift (in meters) for longitudinal standing wave particles inside pipe.
   */
  function standingLongitudinalShift(params, x0, t) {
    const d = getStandingDerived(params);
    const rawVis = 0.065 * d.maxAmp;
    const maxSafe = 0.62 / d.k;
    const visAmp = Math.min(rawVis, maxSafe);
    const spatial = d.boundary === "open-open" ? Math.cos(d.k * x0) : Math.sin(d.k * x0);
    return visAmp * spatial * Math.cos(d.omega * t);
  }

  /**
   * Phase comparison between two particles at x1 and x2 on a standing wave.
   */
  function standingPhaseRelation(params, x1, x2) {
    const d = getStandingDerived(params);
    const s1 = d.boundary === "open-open" ? Math.cos(d.k * x1) : Math.sin(d.k * x1);
    const s2 = d.boundary === "open-open" ? Math.cos(d.k * x2) : Math.sin(d.k * x2);
    const amp1 = Math.abs(2 * d.A0 * s1);
    const amp2 = Math.abs(2 * d.A0 * s2);

    if (Math.abs(s1) < 0.05 || Math.abs(s2) < 0.05) {
      return { kind: "node", deg: null, amp1, amp2, dx: Math.abs(x2 - x1) };
    }
    if (s1 * s2 > 0) {
      return { kind: "in-phase", deg: 0, amp1, amp2, dx: Math.abs(x2 - x1) };
    }
    return { kind: "antiphase", deg: 180, amp1, amp2, dx: Math.abs(x2 - x1) };
  }

  global.WAVE_PHYSICS = {
    TWO_PI,
    getTravellingDerived,
    evalTravelling,
    findPhasePositions,
    longitudinalVisualShift,
    travellingPhaseDiff,
    getStandingDerived,
    evalStanding,
    standingLongitudinalShift,
    standingPhaseRelation
  };
})(window);
