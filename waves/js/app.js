/* ==========================================================================
   HKDSE 2027 Wave Physics Simulation Lab — Main Interactive Controller
   Handles state, rAF physics loop, direct canvas particle dragging,
   parameter coupling (v = fλ lock mode), presets, quizzes & optional audio.
   ========================================================================== */
(function () {
  "use strict";

  const P = window.WAVE_PHYSICS;
  const R = window.WAVE_RENDERER;
  const D = window.WAVE_DATA;

  const THEME_KEY = "dse2027_hub_theme";
  const LANG_KEY = "dse2027_phy_lang";

  const state = {
    mode: "transverse", // transverse | longitudinal | standing | compare
    theme: localStorage.getItem(THEME_KEY) || "light",
    lang: localStorage.getItem(LANG_KEY) || "zh",

    playing: true,
    speedScale: 1.0,
    t: 0,

    // Travelling wave parameters
    amplitude: 3.2,      // cm (1.0 - 5.0)
    frequency: 0.6,      // Hz (0.2 - 2.0)
    wavelength: 3.2,     // m  (1.0 - 5.0)
    direction: 1,        // +1 right, -1 left
    lockSpeed: false,    // true => constant medium speed v
    lockedSpeed: 1.92,   // m/s

    // Longitudinal styling
    longStyle: "particles", // particles | slinky
    showPressure: false,

    // Standing wave parameters
    boundary: "fixed-fixed", // fixed-fixed | open-open | closed-open
    harmonic: 2,             // 1..6 (fixed-fixed), 1..5 (open-open), 1..4 (closed-open)
    length: 6.0,             // m (2.0 - 8.0)
    waveSpeed: 2.4,          // m/s (1.0 - 6.0)
    compAmplitude: 1.8,      // cm (0.8 - 2.5), antinode = 2*A0
    showComponents: false,
    showEnvelope: true,
    showSnapshots: false,

    // Shared visualization toggles
    showShift: false,
    showVelocity: true,
    showAccel: false,
    showLabels: true,

    // Tracked particles
    p1x: 2.0,
    p2x: 3.6,
    showP2: false,

    // Learn section state
    learnTab: "challenges",
    answered: {}, // { qId: { selected, correct } }

    // Audio
    audioOn: false
  };

  let lastFrameTs = null;
  let lastLayout = null;
  let draggingTarget = null; // "p1" | "p2" | null
  let audioCtx = null;
  let audioOsc = null;
  let audioGain = null;

  const $ = (id) => document.getElementById(id);

  function biText(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    if (state.lang === "en") return obj.en || obj.zh;
    if (state.lang === "both") return obj.both || (obj.zh + " · " + obj.en);
    return obj.zh;
  }

  function biHTML(obj, inline) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    if (inline) {
      return '<span class="bi-inline"><span class="bi-zh">' + obj.zh + '</span><span class="bi-en">' + (obj.en || obj.zh) + '</span></span>';
    }
    return '<div class="bi-wrap"><div class="bi-zh">' + obj.zh + '</div><div class="bi-en">' + (obj.en || obj.zh) + '</div></div>';
  }

  function currentPeriod() {
    if (state.mode === "standing") {
      return P.getStandingDerived(state).T;
    }
    return 1 / state.frequency;
  }

  /* ========================================================================
     Theme & Language Sync
     ======================================================================== */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    try { localStorage.setItem(THEME_KEY, state.theme); } catch (e) {}
  }

  function applyLang() {
    document.documentElement.setAttribute("data-lang", state.lang);
    document.documentElement.setAttribute("lang", state.lang === "en" ? "en" : "zh-Hant");
    try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) {}

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.setLang === state.lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (D.UI[k]) el.textContent = biText(D.UI[k]);
    });

    updateAudioBtn();
    updatePlayBtn();
    updateModeUI();
    renderLearnSection();
  }

  /* ========================================================================
     Optional Pure-Tone Pitch Demo (Web Audio API, strictly opt-in)
     ======================================================================== */
  function getDemoPitchHz() {
    if (state.mode === "standing") {
      const d = P.getStandingDerived(state);
      // Map fundamental nicely around 165–260 Hz and scale with harmonic!
      const base = 160 * (d.v / 2.4) * (6.0 / d.L);
      return Math.max(90, Math.min(1400, base * d.harmonicNumber));
    }
    // Travelling wave: map f (0.2..2.0 Hz) to audible 160..800 Hz
    return Math.max(120, Math.min(1200, 220 * state.frequency * 1.4));
  }

  function updateAudioTone() {
    if (!state.audioOn || !audioOsc || !audioGain || !audioCtx) return;
    const targetFreq = getDemoPitchHz();
    const targetGain = state.playing ? 0.06 : 0.0;
    audioOsc.frequency.setTargetAtTime(targetFreq, audioCtx.currentTime, 0.04);
    audioGain.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.05);
  }

  function toggleAudio() {
    if (state.audioOn) {
      state.audioOn = false;
      if (audioGain && audioCtx) {
        audioGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.04);
      }
      setTimeout(() => {
        if (!state.audioOn && audioOsc) {
          try { audioOsc.stop(); } catch (e) {}
          audioOsc = null;
          audioGain = null;
        }
      }, 120);
    } else {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === "suspended") audioCtx.resume();
        audioOsc = audioCtx.createOscillator();
        audioGain = audioCtx.createGain();
        audioOsc.type = "sine";
        audioOsc.frequency.value = getDemoPitchHz();
        audioGain.gain.value = state.playing ? 0.06 : 0.0;
        audioOsc.connect(audioGain);
        audioGain.connect(audioCtx.destination);
        audioOsc.start();
        state.audioOn = true;
      } catch (e) {
        state.audioOn = false;
      }
    }
    updateAudioBtn();
  }

  function updateAudioBtn() {
    const btn = $("audioBtn");
    if (!btn) return;
    btn.classList.toggle("active-audio", state.audioOn);
    btn.textContent = state.audioOn
      ? biText(D.UI.audioOn) + " (" + Math.round(getDemoPitchHz()) + " Hz)"
      : biText(D.UI.audioOff);
  }

  /* ========================================================================
     UI Synchronization
     ======================================================================== */
  function updatePlayBtn() {
    const btn = $("playPauseBtn");
    if (!btn) return;
    btn.textContent = state.playing ? biText(D.UI.pause) : biText(D.UI.play);
    btn.classList.toggle("primary", !state.playing);
  }

  function updateModeUI() {
    const mode = state.mode;
    const isTrans = mode === "transverse";
    const isLong = mode === "longitudinal";
    const isStand = mode === "standing";
    const isComp = mode === "compare";
    const isTrav = isTrans || isLong || isComp;

    // Mode tabs active class
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });

    // Stage badge & title
    const metaMap = {
      transverse: {
        badge: { zh: "Book 3A · 橫波行波", en: "Book 3A · Transverse" },
        title: { zh: "橫波波形圖 (y–x) 與質點簡諧振動模擬", en: "Transverse Wave (y–x) & Particle SHM" },
        hint: D.UI.dragHint
      },
      longitudinal: {
        badge: { zh: "Book 3B · 縱波疏密波", en: "Book 3B · Longitudinal" },
        title: { zh: "縱波空氣分子／彈簧疏密模擬 ＋ 對齊 s–x 位移圖", en: "Longitudinal Particles / Slinky + Aligned s–x Graph" },
        hint: D.UI.dragHint
      },
      standing: {
        badge: { zh: "Book 3B · 駐波與諧波", en: "Book 3B · Standing Wave" },
        title: state.boundary === "fixed-fixed"
          ? { zh: "兩端固定弦線駐波：入射波 ＋ 反射波疊加與諧波", en: "Fixed–Fixed String Standing Wave: Superposition & Harmonics" }
          : { zh: "空氣柱縱波駐波：管內分子振動 ＋ 對齊 s–x 圖", en: "Air Column Longitudinal Standing Wave + Aligned s–x Graph" },
        hint: D.UI.dragHint
      },
      compare: {
        badge: { zh: "綜合對比 · 3-in-1", en: "3-in-1 Sync View" },
        title: { zh: "橫波 · 縱波 · 駐波 同頻同波長實時對比", en: "Transverse · Longitudinal · Standing Live Comparison" },
        hint: D.UI.compareHint
      }
    };

    const meta = metaMap[mode];
    $("stageBadge").textContent = biText(meta.badge);
    $("stageTitle").textContent = biText(meta.title);
    $("stageHint").textContent = biText(meta.hint);

    // Show/hide mode-specific control sections
    $("ctrlTravelling").hidden = !isTrav;
    $("ctrlTravDirection").hidden = isComp;
    $("ctrlLockSpeedWrap").hidden = isComp;
    $("ctrlLongStyleWrap").hidden = !isLong;
    $("ctrlStanding").hidden = !isStand;
    $("ctrlParticlesPanel").hidden = isComp;
    $("ctrlVisualPanel").hidden = isComp;

    // Visual toggle rows per mode
    $("rowShift").hidden = !(isTrans || isLong);
    $("rowAccel").hidden = !isTrans;
    $("rowPressure").hidden = !(isLong || (isStand && state.boundary !== "fixed-fixed"));
    $("rowComponents").hidden = !isStand;
    $("rowEnvelope").hidden = !isStand;
    $("rowSnapshots").hidden = !(isStand && state.boundary === "fixed-fixed");

    // Scope & Inspector visibility
    $("scopeCard").hidden = isComp;
    $("inspectorStrip").hidden = isComp;

    // Scope title
    const isLongAxis = isLong || (isStand && state.boundary !== "fixed-fixed");
    $("scopeTitle").textContent = isLongAxis
      ? biText({ zh: "📈 同步縱向位移-時間圖 (s–t 示波器)", en: "📈 Synchronized Displacement–Time (s–t Oscilloscope)" })
      : biText({ zh: "📈 同步位移-時間圖 (y–t 示波器)", en: "📈 Synchronized Displacement–Time (y–t Oscilloscope)" });

    // Sync slider values & labels
    $("slAmp").value = state.amplitude;
    $("valAmp").textContent = state.amplitude.toFixed(1) + " cm";
    $("slFreq").value = state.frequency;
    $("valFreq").textContent = state.frequency.toFixed(2) + " Hz";
    $("slLambda").value = state.wavelength;
    $("valLambda").textContent = state.wavelength.toFixed(2) + " m";
    $("slLambda").disabled = state.lockSpeed && !isComp;
    $("chkLockSpeed").checked = state.lockSpeed;

    document.querySelectorAll("[data-dir]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.dir) === state.direction);
    });
    document.querySelectorAll("[data-long-style]").forEach((b) => {
      b.classList.toggle("active", b.dataset.longStyle === state.longStyle);
    });

    // Standing wave controls
    document.querySelectorAll("[data-boundary]").forEach((b) => {
      b.classList.toggle("active", b.dataset.boundary === state.boundary);
    });
    renderHarmonicButtons();
    $("slLength").value = state.length;
    $("valLength").textContent = state.length.toFixed(1) + " m";
    $("slWaveSpeed").value = state.waveSpeed;
    $("valWaveSpeed").textContent = state.waveSpeed.toFixed(1) + " m/s";
    $("slCompAmp").value = state.compAmplitude;
    $("valCompAmp").textContent = state.compAmplitude.toFixed(1) + " cm (2A₀=" + (state.compAmplitude * 2).toFixed(1) + ")";

    // Particle sliders max range
    const domMax = isStand ? state.length : 8.0;
    state.p1x = Math.max(0, Math.min(domMax, state.p1x));
    state.p2x = Math.max(0, Math.min(domMax, state.p2x));
    $("slP1").max = domMax;
    $("slP2").max = domMax;
    $("slP1").value = state.p1x;
    $("slP2").value = state.p2x;
    $("valP1").textContent = state.p1x.toFixed(2) + " m";
    $("valP2").textContent = state.p2x.toFixed(2) + " m";
    $("chkShowP2").checked = state.showP2;
    $("p2SliderWrap").hidden = !state.showP2;
    $("phasePresetsRow").hidden = !state.showP2;

    // Visual checkboxes
    $("chkShift").checked = state.showShift;
    $("chkVelocity").checked = state.showVelocity;
    $("chkAccel").checked = state.showAccel;
    $("chkLabels").checked = state.showLabels;
    $("chkPressure").checked = state.showPressure;
    $("chkComponents").checked = state.showComponents;
    $("chkEnvelope").checked = state.showEnvelope;
    $("chkSnapshots").checked = state.showSnapshots;

    // Speed pills
    document.querySelectorAll(".speed-pill").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.speed) === state.speedScale);
    });

    // Dynamic pedagogy insight box
    updateInsightBox();
    updateTelemetry();
    updateAudioTone();
    updateAudioBtn();
  }

  function renderHarmonicButtons() {
    const grid = $("harmonicGrid");
    if (!grid) return;
    const isClosed = state.boundary === "closed-open";
    const count = isClosed ? 4 : (state.boundary === "open-open" ? 5 : 6);
    if (state.harmonic > count) state.harmonic = count;
    grid.classList.toggle("cols-4", isClosed);

    let html = "";
    for (let i = 1; i <= count; i++) {
      const label = isClosed ? "m=" + (2 * i - 1) : "n=" + i;
      const active = state.harmonic === i ? " active" : "";
      html += '<button class="harm-btn' + active + '" data-harmonic="' + i + '" type="button">' + label + "</button>";
    }
    grid.innerHTML = html;
    grid.querySelectorAll(".harm-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.harmonic = Number(btn.dataset.harmonic);
        updateModeUI();
      });
    });
  }

  function updateInsightBox() {
    const box = $("insightBox");
    if (!box) return;
    const m = state.mode;
    if (m === "transverse") {
      box.className = "insight-box";
      box.innerHTML = state.lang === "en"
        ? "<strong>HKDSE Key Point:</strong> Particles vibrate vertically in place — they NEVER travel sideways with the wave! Pause and enable <strong>Shift Method</strong> to predict next-instant particle motion effortlessly."
        : "<strong>DSE 奪星提示：</strong>質點只在原地上下簡諧振動，絕不隨波前進！按暫停並開啟<strong>「平移法虛線」</strong>，即可一秒判斷任何質點下一瞬間的運動方向。";
    } else if (m === "longitudinal") {
      box.className = "insight-box trap-box";
      box.innerHTML = state.lang === "en"
        ? "<strong>High-Yield Trap:</strong> On an s–x graph (+ right), <strong>Compression (C)</strong> is at s = 0 with <strong>negative slope</strong> (left shifts right →← right shifts left) — NOT at s = +A! Toggle <strong>Pressure Δp</strong> to see why."
        : "<strong>DSE 超高頻陷阱：</strong>在 s–x 圖（向右為正）上，<strong>密部 C</strong> 位於 s = 0 的<strong>負斜率過零點</strong>（左向右擠 →← 右向左擠），而非波峰 s = +A！開啟「壓強變化曲線 Δp」即可秒懂！";
    } else if (m === "standing") {
      box.className = "insight-box";
      box.innerHTML = state.lang === "en"
        ? "<strong>Standing Wave Superposition:</strong> Toggle <strong>Incident + Reflected Waves</strong> to watch two opposite travelling waves sum into fixed Nodes (N) & Antinodes (A). Click <strong>t = T/4</strong> to see max kinetic energy when the string is flat!"
        : "<strong>駐波形成奧秘：</strong>開啟<strong>「分解入射波＋反射波」</strong>，親眼看見兩列反向行波如何疊加出固定節點 N 與腹點 A！試按 <strong>t = T/4</strong> 觀察弦線拉平瞬間的動能極大值！";
    } else {
      box.className = "insight-box";
      box.innerHTML = state.lang === "en"
        ? "<strong>Visual Comparison:</strong> Notice how all three waves share the same vertical λ/2 grid! Travelling waves carry energy rightwards with equal amplitude, while the standing wave traps energy between fixed nodes."
        : "<strong>三波對比重點：</strong>垂直虛線每格代表半波長 λ/2！留心比較：行波（橫波、縱波）各質點振幅相等並向右傳遞能量；駐波節點不動、無淨能量傳遞！";
    }
  }

  function updateTelemetry() {
    const strip = $("telemetryStrip");
    if (!strip) return;

    const isStand = state.mode === "standing";
    let cells = [];

    if (isStand) {
      const d = P.getStandingDerived(state);
      const tMod = ((state.t % d.T) + d.T) % d.T;
      cells = [
        { k: { zh: "共振頻率 f", en: "Resonant Freq f" }, v: d.f.toFixed(2) + " Hz", s: "f₁ = " + d.f1.toFixed(2) + " Hz" },
        { k: { zh: "波長 λ", en: "Wavelength λ" }, v: d.lambda.toFixed(2) + " m", s: "N–N = " + (d.lambda / 2).toFixed(2) + " m" },
        { k: { zh: "週期 T", en: "Period T" }, v: d.T.toFixed(2) + " s", s: "t/T = " + (tMod / d.T).toFixed(2) },
        { k: { zh: "波速 v", en: "Wave Speed v" }, v: d.v.toFixed(2) + " m/s", s: "v = fλ" },
        { k: { zh: "腹點振幅 2A₀", en: "Antinode 2A₀" }, v: d.maxAmp.toFixed(1) + " cm", s: "N: " + d.nodes.length + " · A: " + d.antinodes.length }
      ];
    } else {
      const d = P.getTravellingDerived(state);
      const tMod = ((state.t % d.T) + d.T) % d.T;
      cells = [
        { k: { zh: "波速 v = fλ", en: "Wave Speed v = fλ" }, v: d.v.toFixed(2) + " m/s", s: state.lockSpeed ? biText({ zh: "🔒 同介質鎖定", en: "🔒 Medium Locked" }) : (state.direction > 0 ? "+x →" : "← −x") },
        { k: { zh: "頻率 f", en: "Frequency f" }, v: d.f.toFixed(2) + " Hz", s: biText({ zh: "波源決定", en: "Set by Source" }) },
        { k: { zh: "波長 λ", en: "Wavelength λ" }, v: d.lambda.toFixed(2) + " m", s: "λ/2 = " + (d.lambda / 2).toFixed(2) + " m" },
        { k: { zh: "週期 T = 1/f", en: "Period T = 1/f" }, v: d.T.toFixed(2) + " s", s: "t/T = " + (tMod / d.T).toFixed(2) },
        { k: { zh: "振幅 A", en: "Amplitude A" }, v: d.A.toFixed(1) + " cm", s: "t = " + state.t.toFixed(2) + " s" }
      ];
    }

    strip.innerHTML = cells.map((c) =>
      '<div class="tele-cell">' +
        '<span class="tele-label">' + biText(c.k) + "</span>" +
        '<span class="tele-val">' + c.v + "</span>" +
        '<span class="tele-sub">' + c.s + "</span>" +
      "</div>"
    ).join("");

    updateInspector();
  }

  function updateInspector() {
    if (state.mode === "compare") return;
    const isStand = state.mode === "standing";
    const isLong = state.mode === "longitudinal" || (isStand && state.boundary !== "fixed-fixed");
    const sym = isLong ? "s" : "y";

    const ev1 = isStand ? P.evalStanding(state, state.p1x, state.t) : P.evalTravelling(state, state.p1x, state.t);
    const dir1 = motionLabel(ev1.vel, isLong);
    $("chipP1").innerHTML =
      '<span class="p-dot p-dot-1"></span>' +
      "P₁ (x=" + state.p1x.toFixed(2) + "m): " + sym + "=" + fmtSigned(ev1.disp) + " cm · " + dir1;

    const chipP2 = $("chipP2");
    const phaseBadge = $("phaseBadge");
    if (state.showP2) {
      chipP2.hidden = false;
      phaseBadge.hidden = false;
      const ev2 = isStand ? P.evalStanding(state, state.p2x, state.t) : P.evalTravelling(state, state.p2x, state.t);
      const dir2 = motionLabel(ev2.vel, isLong);
      chipP2.innerHTML =
        '<span class="p-dot p-dot-2"></span>' +
        "P₂ (x=" + state.p2x.toFixed(2) + "m): " + sym + "=" + fmtSigned(ev2.disp) + " cm · " + dir2;

      if (isStand) {
        const rel = P.standingPhaseRelation(state, state.p1x, state.p2x);
        phaseBadge.className = "phase-badge " + (rel.kind === "in-phase" ? "in-phase" : (rel.kind === "antiphase" ? "antiphase" : ""));
        if (rel.kind === "node") {
          phaseBadge.textContent = biText({ zh: "⚓ 其中一點位於節點 N（恆靜止）", en: "⚓ A particle is on a Node N (Stationary)" });
        } else if (rel.kind === "in-phase") {
          phaseBadge.textContent = biText({ zh: "✓ 完全同相 In Phase (0°) · 振幅 " + rel.amp1.toFixed(1) + " vs " + rel.amp2.toFixed(1) + " cm", en: "✓ In Phase (0°) · Amp " + rel.amp1.toFixed(1) + " vs " + rel.amp2.toFixed(1) + " cm" });
        } else {
          phaseBadge.textContent = biText({ zh: "⇄ 完全反相 Antiphase (180°) · 振幅 " + rel.amp1.toFixed(1) + " vs " + rel.amp2.toFixed(1) + " cm", en: "⇄ Antiphase (180°) · Amp " + rel.amp1.toFixed(1) + " vs " + rel.amp2.toFixed(1) + " cm" });
        }
      } else {
        const pd = P.travellingPhaseDiff(state, state.p1x, state.p2x);
        phaseBadge.className = "phase-badge " + (pd.kind === "in-phase" ? "in-phase" : (pd.kind === "antiphase" ? "antiphase" : ""));
        if (pd.kind === "in-phase") {
          phaseBadge.textContent = biText({ zh: "✓ 完全同相 In Phase (Δx = " + pd.ratio.toFixed(2) + "λ)", en: "✓ In Phase (Δx = " + pd.ratio.toFixed(2) + "λ)" });
        } else if (pd.kind === "antiphase") {
          phaseBadge.textContent = biText({ zh: "⇄ 完全反相 Antiphase (Δx = " + pd.ratio.toFixed(2) + "λ, 180°)", en: "⇄ Antiphase (Δx = " + pd.ratio.toFixed(2) + "λ, 180°)" });
        } else {
          phaseBadge.textContent = biText({ zh: "相位差 Δφ = " + Math.round(pd.deg) + "° (Δx = " + pd.ratio.toFixed(2) + "λ)", en: "Phase Diff Δφ = " + Math.round(pd.deg) + "° (Δx = " + pd.ratio.toFixed(2) + "λ)" });
        }
      }
    } else {
      chipP2.hidden = true;
      phaseBadge.hidden = true;
    }
  }

  function fmtSigned(v) {
    const r = Math.abs(v) < 0.05 ? 0 : v;
    return (r > 0 ? "+" : "") + r.toFixed(1);
  }

  function motionLabel(vel, isLong) {
    if (Math.abs(vel) < 0.4) {
      return biText({ zh: "瞬時靜止", en: "At rest" });
    }
    if (isLong) {
      return vel > 0 ? biText({ zh: "→ 向右運動", en: "→ Moving right" }) : biText({ zh: "← 向左運動", en: "← Moving left" });
    }
    return vel > 0 ? biText({ zh: "↑ 向上運動", en: "↑ Moving up" }) : biText({ zh: "↓ 向下運動", en: "↓ Moving down" });
  }

  /* ========================================================================
     Canvas Rendering & Main Animation Loop
     ======================================================================== */
  function renderAll() {
    const mainCanvas = $("mainCanvas");
    const scopeCanvas = $("scopeCanvas");
    const isDark = state.theme === "dark";

    if (state.mode === "transverse") {
      lastLayout = R.renderTransverse(mainCanvas, state, isDark);
    } else if (state.mode === "longitudinal") {
      lastLayout = R.renderLongitudinal(mainCanvas, state, isDark);
    } else if (state.mode === "standing") {
      lastLayout = R.renderStanding(mainCanvas, state, isDark);
    } else {
      lastLayout = R.renderCompare(mainCanvas, state, isDark);
    }

    if (state.mode !== "compare") {
      R.renderOscilloscope(scopeCanvas, state, isDark);
    }
  }

  let teleTickCounter = 0;
  function frame(ts) {
    if (lastFrameTs === null) lastFrameTs = ts;
    const dt = Math.min(0.05, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;

    if (state.playing) {
      state.t += dt * state.speedScale;
    }

    renderAll();

    // Update live text telemetry at ~12 Hz to stay super light on DOM
    teleTickCounter++;
    if (teleTickCounter % 5 === 0) {
      updateTelemetry();
    }

    requestAnimationFrame(frame);
  }

  /* ========================================================================
     Direct Canvas Particle Dragging (Pointer Events for Mouse + Touch)
     ======================================================================== */
  function initCanvasInteraction() {
    const canvas = $("mainCanvas");
    if (!canvas) return;

    const getPointerCoords = (evt) => {
      const rect = canvas.getBoundingClientRect();
      return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
    };

    const distToTarget = (pt, screen) => {
      if (!screen) return Infinity;
      let d1 = Math.hypot(pt.x - screen.x, pt.y - screen.y);
      if (screen.altX !== undefined) {
        d1 = Math.min(d1, Math.hypot(pt.x - screen.altX, pt.y - screen.altY));
      }
      return d1;
    };

    canvas.addEventListener("pointerdown", (e) => {
      if (state.mode === "compare" || !lastLayout) return;
      const pt = getPointerCoords(e);
      if (pt.x < lastLayout.left - 12 || pt.x > lastLayout.right + 12) return;

      const d1 = distToTarget(pt, lastLayout.p1Screen);
      const d2 = state.showP2 ? distToTarget(pt, lastLayout.p2Screen) : Infinity;

      if (d2 < d1 && d2 < 40) {
        draggingTarget = "p2";
      } else if (d1 < 40) {
        draggingTarget = "p1";
      } else {
        // Click anywhere in plot area moves P1 (or nearest particle if P2 shown)
        draggingTarget = (state.showP2 && d2 < d1) ? "p2" : "p1";
      }

      canvas.classList.add("dragging");
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      moveDragged(pt.x);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!draggingTarget || !lastLayout) return;
      const pt = getPointerCoords(e);
      moveDragged(pt.x);
    });

    const endDrag = () => {
      draggingTarget = null;
      canvas.classList.remove("dragging");
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
  }

  function moveDragged(px) {
    if (!lastLayout) return;
    const xVal = Math.round(lastLayout.pxToX(px) * 20) / 20; // snap to 0.05 m
    if (draggingTarget === "p2") {
      state.p2x = xVal;
      $("slP2").value = xVal;
      $("valP2").textContent = xVal.toFixed(2) + " m";
    } else {
      state.p1x = xVal;
      $("slP1").value = xVal;
      $("valP1").textContent = xVal.toFixed(2) + " m";
    }
    updateTelemetry();
  }

  /* ========================================================================
     Presets Loader (for DSE Interactive Challenges)
     ======================================================================== */
  function loadPreset(preset) {
    if (preset.mode) state.mode = preset.mode;
    if (preset.amplitude !== undefined) state.amplitude = preset.amplitude;
    if (preset.frequency !== undefined) state.frequency = preset.frequency;
    if (preset.wavelength !== undefined) state.wavelength = preset.wavelength;
    if (preset.direction !== undefined) state.direction = preset.direction;
    state.lockSpeed = Boolean(preset.lockSpeed);
    if (preset.lockedSpeed !== undefined) state.lockedSpeed = preset.lockedSpeed;
    if (preset.longStyle) state.longStyle = preset.longStyle;
    if (preset.boundary) state.boundary = preset.boundary;
    if (preset.harmonic !== undefined) state.harmonic = preset.harmonic;
    if (preset.length !== undefined) state.length = preset.length;
    if (preset.waveSpeed !== undefined) state.waveSpeed = preset.waveSpeed;
    if (preset.compAmplitude !== undefined) state.compAmplitude = preset.compAmplitude;
    if (preset.p1x !== undefined) state.p1x = preset.p1x;
    if (preset.p2x !== undefined) state.p2x = preset.p2x;

    state.showP2 = Boolean(preset.showP2);
    state.showShift = Boolean(preset.showShift);
    state.showVelocity = preset.showVelocity !== undefined ? preset.showVelocity : true;
    state.showAccel = Boolean(preset.showAccel);
    state.showLabels = preset.showLabels !== undefined ? preset.showLabels : true;
    state.showPressure = Boolean(preset.showPressure);
    state.showComponents = Boolean(preset.showComponents);
    state.showEnvelope = preset.showEnvelope !== undefined ? preset.showEnvelope : true;
    state.showSnapshots = Boolean(preset.showSnapshots);

    if (preset.tFrac !== undefined) {
      state.t = preset.tFrac * currentPeriod();
    } else if (preset.t !== undefined) {
      state.t = preset.t;
    }

    state.playing = preset.playing !== undefined ? preset.playing : true;
    updatePlayBtn();
    updateModeUI();
    renderAll();

    // Smoothly scroll back to the simulator canvas so student sees it right away
    $("stageCard").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ========================================================================
     Lower Pedagogical Section (Challenges, Comparison Tables, Formulas)
     ======================================================================== */
  function renderLearnSection() {
    // Score bar + Challenges
    const correctCount = Object.values(state.answered).filter((a) => a.correct).length;
    const totalQ = D.CHALLENGES.length;
    $("scoreSummary").textContent = state.lang === "en"
      ? "Challenge Progress: " + correctCount + " / " + totalQ + " mastered — Click 'Load in Sim' on any question to observe the physics live!"
      : "互動挑戰進度：已答對 " + correctCount + " / " + totalQ + " 題 — 點擊每題右上角「載入情境到模擬器」，即可親眼驗證答案！";

    const qGrid = $("challengeGrid");
    qGrid.innerHTML = D.CHALLENGES.map((ch, idx) => {
      const ans = state.answered[ch.id];
      const optsHtml = ch.options.map((opt, oi) => {
        let cls = "opt-btn";
        if (ans) {
          if (oi === ch.answer) cls += " correct";
          else if (oi === ans.selected) cls += " wrong";
        }
        return '<button class="' + cls + '" data-qid="' + ch.id + '" data-opt="' + oi + '" type="button">' + biHTML(opt, true) + "</button>";
      }).join("");

      const expHtml = ans
        ? '<div class="challenge-exp"><strong>' + (ans.correct ? biText({ zh: "✓ 答對！解析：", en: "✓ Correct! Explanation:" }) : biText({ zh: "✗ 再看看模擬器！解析：", en: "✗ Check the sim! Explanation:" })) + "</strong> " + biHTML(ch.explanation, false) + "</div>"
        : "";

      return (
        '<article class="challenge-card">' +
          '<div class="challenge-top">' +
            '<span class="challenge-tag ' + ch.tagClass + '">Q' + (idx + 1) + " · " + biText(ch.tag) + "</span>" +
            '<button class="load-sim-btn" data-load-preset="' + ch.id + '" type="button">🔬 ' + biText({ zh: "載入情境到模擬器", en: "Load in Sim" }) + "</button>" +
          "</div>" +
          '<p class="challenge-q">' + biHTML(ch.question, false) + "</p>" +
          '<div class="challenge-opts">' + optsHtml + "</div>" +
          expHtml +
        "</article>"
      );
    }).join("");

    qGrid.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const optIdx = Number(btn.dataset.opt);
        const ch = D.CHALLENGES.find((c) => c.id === qid);
        if (!ch) return;
        state.answered[qid] = { selected: optIdx, correct: optIdx === ch.answer };
        renderLearnSection();
      });
    });

    qGrid.querySelectorAll("[data-load-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = D.CHALLENGES.find((c) => c.id === btn.dataset.loadPreset);
        if (ch && ch.preset) loadPreset(ch.preset);
      });
    });

    // Comparison Tables
    const compContainer = $("compareTablesContainer");
    const renderTable = (tbl) => (
      '<div class="table-card">' +
        '<div class="table-card-head">' + biHTML(tbl.title, true) + "</div>" +
        '<div class="table-scroll"><table class="dse-table"><thead><tr>' +
          tbl.headers.map((h) => "<th>" + biHTML(h, true) + "</th>").join("") +
        "</tr></thead><tbody>" +
          tbl.rows.map((r) => "<tr>" + r.map((cell, ci) => "<td>" + (ci === 0 ? "<strong>" + biHTML(cell, true) + "</strong>" : biHTML(cell, false)) + "</td>").join("") + "</tr>").join("") +
        "</tbody></table></div>" +
      "</div>"
    );
    compContainer.innerHTML = renderTable(D.COMPARISON_TABLES.progVsStand) + renderTable(D.COMPARISON_TABLES.transVsLong);

    // Formula Cards
    const fGrid = $("formulaGrid");
    fGrid.innerHTML = D.FORMULA_CARDS.map((card) => (
      '<article class="formula-card ' + card.cls + '">' +
        "<h4>" + biHTML(card.title, true) + "</h4>" +
        '<div class="formula-math">' + card.math + "</div>" +
        '<ul class="formula-notes">' +
          card.notes.map((n) => "<li>" + biHTML(n, false) + "</li>").join("") +
        "</ul>" +
      "</article>"
    )).join("");
  }

  /* ========================================================================
     Event Bindings
     ======================================================================== */
  function bindEvents() {
    // Theme toggle
    $("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      renderAll();
    });

    // Language toggle
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.setLang;
        applyLang();
      });
    });

    // Audio demo toggle
    $("audioBtn").addEventListener("click", toggleAudio);

    // Mode tabs
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.mode;
        updateModeUI();
      });
    });

    // Playback controls
    $("playPauseBtn").addEventListener("click", () => {
      state.playing = !state.playing;
      updatePlayBtn();
      updateAudioTone();
    });

    $("stepBackBtn").addEventListener("click", () => {
      state.playing = false;
      state.t = Math.max(0, state.t - currentPeriod() / 16);
      updatePlayBtn();
      updateTelemetry();
      updateAudioTone();
    });

    $("stepFwdBtn").addEventListener("click", () => {
      state.playing = false;
      state.t += currentPeriod() / 16;
      updatePlayBtn();
      updateTelemetry();
      updateAudioTone();
    });

    $("resetBtn").addEventListener("click", () => {
      state.t = 0;
      updateTelemetry();
    });

    document.querySelectorAll("[data-tfrac]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.playing = false;
        state.t = Number(btn.dataset.tfrac) * currentPeriod();
        updatePlayBtn();
        updateTelemetry();
        updateAudioTone();
      });
    });

    document.querySelectorAll(".speed-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.speedScale = Number(btn.dataset.speed);
        updateModeUI();
      });
    });

    // Travelling wave sliders
    $("slAmp").addEventListener("input", (e) => {
      state.amplitude = Number(e.target.value);
      $("valAmp").textContent = state.amplitude.toFixed(1) + " cm";
      updateTelemetry();
    });

    $("slFreq").addEventListener("input", (e) => {
      const nextF = Number(e.target.value);
      state.frequency = nextF;
      if (state.lockSpeed && state.mode !== "compare") {
        const nextLam = Math.max(1.0, Math.min(5.0, state.lockedSpeed / nextF));
        state.wavelength = nextLam;
        $("slLambda").value = nextLam;
        $("valLambda").textContent = nextLam.toFixed(2) + " m";
      }
      $("valFreq").textContent = state.frequency.toFixed(2) + " Hz";
      updateTelemetry();
      updateAudioTone();
      updateAudioBtn();
    });

    $("slLambda").addEventListener("input", (e) => {
      state.wavelength = Number(e.target.value);
      $("valLambda").textContent = state.wavelength.toFixed(2) + " m";
      updateTelemetry();
    });

    $("chkLockSpeed").addEventListener("change", (e) => {
      state.lockSpeed = e.target.checked;
      if (state.lockSpeed) {
        state.lockedSpeed = state.frequency * state.wavelength;
      }
      updateModeUI();
    });

    document.querySelectorAll("[data-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.direction = Number(btn.dataset.dir);
        updateModeUI();
      });
    });

    document.querySelectorAll("[data-long-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.longStyle = btn.dataset.longStyle;
        updateModeUI();
      });
    });

    // Standing wave controls
    document.querySelectorAll("[data-boundary]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.boundary = btn.dataset.boundary;
        updateModeUI();
      });
    });

    $("slLength").addEventListener("input", (e) => {
      state.length = Number(e.target.value);
      updateModeUI();
    });

    $("slWaveSpeed").addEventListener("input", (e) => {
      state.waveSpeed = Number(e.target.value);
      updateModeUI();
    });

    $("slCompAmp").addEventListener("input", (e) => {
      state.compAmplitude = Number(e.target.value);
      updateModeUI();
    });

    // Particle controls
    $("slP1").addEventListener("input", (e) => {
      state.p1x = Number(e.target.value);
      $("valP1").textContent = state.p1x.toFixed(2) + " m";
      updateTelemetry();
    });

    $("slP2").addEventListener("input", (e) => {
      state.p2x = Number(e.target.value);
      $("valP2").textContent = state.p2x.toFixed(2) + " m";
      updateTelemetry();
    });

    $("chkShowP2").addEventListener("change", (e) => {
      state.showP2 = e.target.checked;
      updateModeUI();
    });

    $("btnPresetInPhase").addEventListener("click", () => {
      state.showP2 = true;
      if (state.mode === "standing") {
        const d = P.getStandingDerived(state);
        if (d.boundary === "open-open") {
          const firstNode = d.lambda / 4;
          state.p1x = Number((firstNode * 0.2).toFixed(2));
          state.p2x = Number((firstNode * 0.68).toFixed(2));
        } else {
          const loopEnd = Math.min(d.L, d.lambda / 2);
          state.p1x = Number((loopEnd * 0.25).toFixed(2));
          state.p2x = Number((loopEnd * 0.72).toFixed(2));
        }
      } else {
        state.p1x = 1.5;
        state.p2x = Math.min(8.0, Number((1.5 + state.wavelength).toFixed(2)));
      }
      updateModeUI();
    });

    $("btnPresetAntiPhase").addEventListener("click", () => {
      state.showP2 = true;
      if (state.mode === "standing") {
        if (state.harmonic < 2 && state.boundary !== "open-open") state.harmonic = 2;
        const d = P.getStandingDerived(state);
        if (d.boundary === "open-open") {
          state.p1x = Number(Math.min(d.L - 0.1, d.lambda * 0.08).toFixed(2));
          state.p2x = Number(Math.min(d.L - 0.1, d.lambda * 0.5).toFixed(2));
        } else {
          state.p1x = Number(Math.min(d.L - 0.1, d.lambda * 0.25).toFixed(2));
          state.p2x = Number(Math.min(d.L - 0.1, d.lambda * 0.75).toFixed(2));
        }
      } else {
        state.p1x = 1.5;
        state.p2x = Math.min(8.0, Number((1.5 + state.wavelength / 2).toFixed(2)));
      }
      updateModeUI();
    });

    // Visual layer checkboxes
    $("chkShift").addEventListener("change", (e) => { state.showShift = e.target.checked; });
    $("chkVelocity").addEventListener("change", (e) => { state.showVelocity = e.target.checked; });
    $("chkAccel").addEventListener("change", (e) => { state.showAccel = e.target.checked; });
    $("chkLabels").addEventListener("change", (e) => { state.showLabels = e.target.checked; });
    $("chkPressure").addEventListener("change", (e) => { state.showPressure = e.target.checked; });
    $("chkComponents").addEventListener("change", (e) => { state.showComponents = e.target.checked; });
    $("chkEnvelope").addEventListener("change", (e) => { state.showEnvelope = e.target.checked; });
    $("chkSnapshots").addEventListener("change", (e) => { state.showSnapshots = e.target.checked; });

    // Lower Learn tabs
    document.querySelectorAll(".learn-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.learnTab = btn.dataset.learn;
        document.querySelectorAll(".learn-tab").forEach((b) => b.classList.toggle("active", b.dataset.learn === state.learnTab));
        document.querySelectorAll(".learn-panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + state.learnTab));
      });
    });

    $("resetQuizBtn").addEventListener("click", () => {
      state.answered = {};
      renderLearnSection();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.code === "Space") {
        e.preventDefault();
        state.playing = !state.playing;
        updatePlayBtn();
        updateAudioTone();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        state.playing = false;
        state.t += currentPeriod() / 16;
        updatePlayBtn();
        updateTelemetry();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        state.playing = false;
        state.t = Math.max(0, state.t - currentPeriod() / 16);
        updatePlayBtn();
        updateTelemetry();
      } else if (e.key === "r" || e.key === "R") {
        state.t = 0;
        updateTelemetry();
      } else if (e.key === "1") {
        state.mode = "transverse"; updateModeUI();
      } else if (e.key === "2") {
        state.mode = "longitudinal"; updateModeUI();
      } else if (e.key === "3") {
        state.mode = "standing"; updateModeUI();
      } else if (e.key === "4") {
        state.mode = "compare"; updateModeUI();
      } else if (e.key === "l" || e.key === "L") {
        const order = ["zh", "both", "en"];
        state.lang = order[(order.indexOf(state.lang) + 1) % order.length];
        applyLang();
      }
    });

    // Support URL hash direct jump (#transverse, #longitudinal, #standing, #compare)
    const hash = window.location.hash.replace("#", "");
    if (["transverse", "longitudinal", "standing", "compare"].includes(hash)) {
      state.mode = hash;
    }

    window.addEventListener("resize", renderAll);
  }

  /* ========================================================================
     Init
     ======================================================================== */
  applyTheme();
  bindEvents();
  initCanvasInteraction();
  applyLang();
  requestAnimationFrame(frame);
})();
