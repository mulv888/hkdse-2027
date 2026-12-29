/* ==========================================================================
   HKDSE 2027 Wave Simulation Lab — Bilingual Curriculum Data & Challenges
   Aligned with HKDSE Physics Book 3A (Wave Motion I) & Book 3B (Wave Motion II)
   ========================================================================== */
(function (global) {
  "use strict";

  const UI = {
    siteTitle: { zh: "波動物理模擬實驗室", en: "Wave Physics Simulation Lab" },
    siteSub: {
      zh: "HKDSE Book 3A & 3B · 橫波 · 縱波 · 駐波 互動可視化教學",
      en: "HKDSE Book 3A & 3B · Interactive Transverse, Longitudinal & Standing Waves"
    },
    backHub: { zh: "← 總覽", en: "← Hub" },
    backPhy: { zh: "← 物理科", en: "← Physics" },
    themeToggle: { zh: "深淺色", en: "Theme" },
    audioOff: { zh: "🔇 音調示範", en: "🔇 Pitch Demo" },
    audioOn: { zh: "🔊 播放中", en: "🔊 Playing" },

    tabTransverse: { zh: "橫波 Transverse", en: "Transverse Wave", both: "橫波 Transverse" },
    tabLongitudinal: { zh: "縱波 Longitudinal", en: "Longitudinal Wave", both: "縱波 Longitudinal" },
    tabStanding: { zh: "駐波 Standing", en: "Standing Wave", both: "駐波 Standing" },
    tabCompare: { zh: "三波對比 Compare", en: "Compare All 3", both: "三波對比 Compare" },

    play: { zh: "▶ 播放", en: "▶ Play" },
    pause: { zh: "⏸ 暫停", en: "⏸ Pause" },
    reset: { zh: "↺ 重置", en: "↺ Reset" },
    dragHint: {
      zh: "💡 可在畫布上直接拖動金色質點 P₁（或粉紅 P₂）觀察振動與相位",
      en: "💡 Drag golden particle P₁ (or pink P₂) directly on the canvas to inspect motion & phase"
    },
    compareHint: {
      zh: "💡 三列波同步具有相同頻率 f 與波長 λ，直觀比較質點振動、振幅與能量傳遞",
      en: "💡 All 3 waves share identical frequency f & wavelength λ for side-by-side comparison"
    },

    learnChallenges: { zh: "🎯 DSE 互動考點挑戰（一鍵載入情境）", en: "🎯 DSE Interactive Challenges (Load in Sim)" },
    learnCompare: { zh: "📊 橫波・縱波・駐波 考試對比表", en: "📊 Transverse · Longitudinal · Standing Comparison" },
    learnFormulas: { zh: "📐 核心公式與高頻陷阱速記", en: "📐 Core Equations & High-Yield Traps" }
  };

  /**
   * Interactive HKDSE Challenges — each has a simulation preset so students
   * can load the exact physical situation into the live canvas and verify!
   */
  const CHALLENGES = [
    {
      id: "q1",
      tag: { zh: "橫波 · 平移法", en: "Transverse · Shift Method" },
      tagClass: "tag-transverse",
      question: {
        zh: "一列橫波向右（+x）傳播，某時刻 t = 0 波形如模擬器所示（λ = 4.0 m）。位於平衡位置 x₁ = 2.0 m（由波峰落向波谷的過零點）的質點 P₁，在下一瞬間的運動方向是？",
        en: "A transverse wave travels right (+x) with λ = 4.0 m at t = 0. Particle P₁ is at x₁ = 2.0 m (passing through equilibrium from a crest on its left to a trough on its right). Which way is P₁ moving at this instant?"
      },
      options: [
        { zh: "A. 向上運動（+y），且速率達最大值", en: "A. Upwards (+y), at maximum speed" },
        { zh: "B. 向下運動（−y），且速率達最大值", en: "B. Downwards (−y), at maximum speed" },
        { zh: "C. 向右運動（+x），隨波向前移動", en: "C. Rightwards (+x), moving along with the wave" },
        { zh: "D. 瞬時靜止（v = 0）", en: "D. Momentarily at rest (v = 0)" }
      ],
      answer: 0,
      explanation: {
        zh: "開啟「平移法虛線波形」即可一目了然！將波形向右微微平移一小段，x₁ = 2.0 m 處原本在左方的波峰正移過來，虛線位於上方，因此 P₁ 正以最大速率向上運動。切記：質點只在原地上下振動，絕不隨波向右移！",
        en: "Turn on the Shift Method ghost curve! Shifting the waveform slightly right moves the crest from the left towards x₁ = 2.0 m, placing the ghost curve ABOVE P₁. Thus P₁ moves upwards at maximum speed (equilibrium position). Particles NEVER travel horizontally with the wave!"
      },
      preset: {
        mode: "transverse",
        playing: false,
        t: 0,
        amplitude: 3.5,
        frequency: 0.5,
        wavelength: 4.0,
        direction: 1,
        p1x: 2.0,
        showP2: false,
        showShift: true,
        showVelocity: true,
        showAccel: false,
        showLabels: true
      }
    },
    {
      id: "q2",
      tag: { zh: "橫波 · v = fλ", en: "Transverse · v = fλ" },
      tagClass: "tag-transverse",
      question: {
        zh: "在同一條張力不變的長繩上（波速 v 保持恆定），將手部上下擺動的頻率 f 加倍至原來的 2 倍，繩波的波長 λ 和波速 v 會如何變化？",
        en: "On the same stretched string under constant tension (constant wave speed v), if you double the oscillation frequency f of your hand, what happens to wavelength λ and wave speed v?"
      },
      options: [
        { zh: "A. 波速 v 加倍，波長 λ 不變", en: "A. Wave speed v doubles; wavelength λ stays constant" },
        { zh: "B. 波速 v 不變，波長 λ 減半", en: "B. Wave speed v stays constant; wavelength λ halves" },
        { zh: "C. 波速 v 減半，波長 λ 不變", en: "C. Wave speed v halves; wavelength λ stays constant" },
        { zh: "D. 波速 v 與波長 λ 同時加倍", en: "D. Both wave speed v and wavelength λ double" }
      ],
      answer: 1,
      explanation: {
        zh: "HKDSE 超級必考概念：「波速 v 只取決於介質，頻率 f 只取決於波源」！同一介質下 v 恆定，由 v = fλ 可得 λ = v/f，因此 f 加倍時 λ 減半。載入情境後，已為你開啟「鎖定波速 v（同介質）」，試拖動頻率滑桿親眼觀察！",
        en: "Core HKDSE rule: Wave speed v depends ONLY on the medium, while frequency f depends ONLY on the source! With v constant, λ = v/f, so doubling f halves λ. Loading this preset locks v — drag the frequency slider to watch λ shrink automatically!"
      },
      preset: {
        mode: "transverse",
        playing: true,
        t: 0,
        amplitude: 3.0,
        frequency: 1.0,
        wavelength: 2.0,
        lockSpeed: true,
        lockedSpeed: 2.0,
        direction: 1,
        p1x: 2.0,
        showP2: false,
        showShift: false,
        showVelocity: true,
        showLabels: true
      }
    },
    {
      id: "q3",
      tag: { zh: "縱波 · 密部與疏部", en: "Longitudinal · C & R" },
      tagClass: "tag-longitudinal",
      question: {
        zh: "在縱波的位移-距離圖（s-x 圖，設向右位移為正 +s）上，如何正確辨認「密部中心（Compression, C）」的位置？",
        en: "On a longitudinal wave's displacement-distance (s-x) graph (taking rightward displacement as +s), where is the centre of a Compression (C) located?"
      },
      options: [
        { zh: "A. 位移達正最大值（波峰，s = +A）的位置", en: "A. At maximum positive displacement (s = +A)" },
        { zh: "B. 位移達負最大值（波谷，s = −A）的位置", en: "B. At maximum negative displacement (s = −A)" },
        { zh: "C. 位移為零（s = 0）且曲線由正變負（負斜率）的過零點", en: "C. At zero displacement (s = 0) with negative slope (+ to −)" },
        { zh: "D. 位移為零（s = 0）且曲線由負變正（正斜率）的過零點", en: "D. At zero displacement (s = 0) with positive slope (− to +)" }
      ],
      answer: 2,
      explanation: {
        zh: "在 s = 0 且斜率為負的位置：左側質點位移為正（向右擠來 →），右側質點位移為負（向左擠來 ←），兩邊空氣分子向中心聚攏，形成「密部 C」（壓強最高）！載入情境後可對照上下兩圖的虛線與壓強曲線 Δp。",
        en: "At a negative-slope zero crossing (s = 0): particles on the left have +s (shifted right →) while particles on the right have −s (shifted left ←). Particles crowd into the centre, creating a Compression (C) with maximum pressure!"
      },
      preset: {
        mode: "longitudinal",
        playing: false,
        t: 0,
        amplitude: 3.8,
        frequency: 0.5,
        wavelength: 4.0,
        direction: 1,
        p1x: 2.0,
        showP2: false,
        showPressure: true,
        showShift: false,
        showVelocity: true,
        showLabels: true,
        longStyle: "particles"
      }
    },
    {
      id: "q4",
      tag: { zh: "縱波 · 粒子速度方向", en: "Longitudinal · Particle Velocity" },
      tagClass: "tag-longitudinal",
      question: {
        zh: "一列聲波（縱波）向右傳播。在某一瞬間，位於「密部中心 C」（x₁ = 2.0 m）的空氣分子 P₁，此刻的位移和瞬時運動方向是？",
        en: "A sound wave (longitudinal) travels to the right. At a given instant, an air molecule P₁ located right at a Compression centre (C, x₁ = 2.0 m) has what displacement and instantaneous motion?"
      },
      options: [
        { zh: "A. 位移最大，且瞬時靜止", en: "A. Maximum displacement, momentarily at rest" },
        { zh: "B. 位移為零，且正以最大速率向右運動", en: "B. Zero displacement, moving right at maximum speed" },
        { zh: "C. 位移為零，且正以最大速率向左運動", en: "C. Zero displacement, moving left at maximum speed" },
        { zh: "D. 位移為零，且瞬時靜止", en: "D. Zero displacement, momentarily at rest" }
      ],
      answer: 1,
      explanation: {
        zh: "這是 DSE 極高難度 MC 陷阱！密部中心位於 s = 0（平衡位置），因此速率最大而非靜止！把向右傳播的 s-x 波形微微向右平移，原密部處（負斜率零點）的虛線變成正值（+s），代表該粒子下一瞬間向右移（+x），速率最大！",
        en: "Classic tough DSE MCQ! A compression centre is at s = 0 (equilibrium), so speed is MAXIMUM! Shifting the rightward s-x graph slightly right makes s become positive (+s) at the old negative-slope crossing — meaning the particle moves RIGHT at max speed!"
      },
      preset: {
        mode: "longitudinal",
        playing: false,
        t: 0,
        amplitude: 3.6,
        frequency: 0.5,
        wavelength: 4.0,
        direction: 1,
        p1x: 2.0,
        showP2: false,
        showPressure: false,
        showShift: true,
        showVelocity: true,
        showLabels: true,
        longStyle: "particles"
      }
    },
    {
      id: "q5",
      tag: { zh: "駐波 · 同相與反相", en: "Standing Wave · Phase Rules" },
      tagClass: "tag-standing",
      question: {
        zh: "兩端固定弦線上形成第 3 諧波駐波（n = 3，L = 6.0 m）。粒子 P₁（x₁ = 0.6 m）與 P₂（x₂ = 1.4 m）位於同一個波環內（0 < x < 2.0 m），牠們的振動有何關係？",
        en: "A 3rd-harmonic standing wave (n = 3, L = 6.0 m) forms on a fixed-fixed string. Particles P₁ (x₁ = 0.6 m) and P₂ (x₂ = 1.4 m) lie inside the SAME loop (0 < x < 2.0 m). How do their vibrations compare?"
      },
      options: [
        { zh: "A. 完全同相（In phase），振幅亦必然相同", en: "A. In phase, with identical amplitudes" },
        { zh: "B. 完全同相（In phase），但振幅視乎與節點的距離而不同", en: "B. In phase, with amplitudes depending on distance from nodes" },
        { zh: "C. 完全反相（Antiphase），振幅相同", en: "C. In antiphase, with identical amplitudes" },
        { zh: "D. 相位差隨兩點距離連續變化，與行波相同", en: "D. Phase difference varies continuously with separation, just like a travelling wave" }
      ],
      answer: 1,
      explanation: {
        zh: "駐波核心法則：同一波環內（相鄰兩節點之間）的所有質點完全同相（同時達最大位移、同時過平衡位置），但越靠近腹點 A 振幅越大！載入此情境後觀察下方 y-t 示波器，兩條曲線完全同步起落；試把 P₂ 拖到下一個波環（2.0–4.0 m），你會看見兩條曲線立即變成完全反相（180°）！",
        en: "Key standing-wave law: ALL particles within the same loop vibrate IN PHASE (reaching peaks & zero together), while amplitude increases towards the antinode! Load this preset and check the y-t scope below; then drag P₂ across the node into the next loop to see instant 180° antiphase!"
      },
      preset: {
        mode: "standing",
        boundary: "fixed-fixed",
        harmonic: 3,
        length: 6.0,
        waveSpeed: 2.4,
        compAmplitude: 1.8,
        playing: true,
        t: 0,
        p1x: 0.6,
        p2x: 1.4,
        showP2: true,
        showComponents: false,
        showEnvelope: true,
        showSnapshots: false,
        showVelocity: true,
        showLabels: true
      }
    },
    {
      id: "q6",
      tag: { zh: "駐波 · 平直瞬間能量", en: "Standing Wave · Flat Instant" },
      tagClass: "tag-standing",
      question: {
        zh: "當弦上駐波振動至 t = T/4 時，整條弦在該瞬間完全拉直成一條水平直線（所有質點位移 y = 0）。此時弦線的能量狀態是？",
        en: "At t = T/4, a standing wave on a string is momentarily completely flat (y = 0 everywhere). What is the energy state of the string at this instant?"
      },
      options: [
        { zh: "A. 整條弦靜止不動，總機械能為零", en: "A. Entire string is at rest; total mechanical energy is zero" },
        { zh: "B. 彈性勢能達最大值，動能為零", en: "B. Elastic potential energy is maximum; kinetic energy is zero" },
        { zh: "C. 非節點質點正以最大速率通過平衡位置，動能達最大值", en: "C. Non-nodal particles pass equilibrium at max speed; kinetic energy is maximum" },
        { zh: "D. 能量全部向外傳播流失", en: "D. All energy has propagated out of the string" }
      ],
      answer: 2,
      explanation: {
        zh: "載入情境（已精準停在 t = T/4）！雖然波形剛好水平拉直（彈性勢能 Ep = 0），但請看每個粒子上的綠色速度箭頭——腹點正以最大速率運動，動能 Ek = 100%！再開啟「分解入射波＋反射波」，你會發現此時兩列行波剛好完全反相抵消！",
        en: "Load this preset (paused precisely at t = T/4)! Although the string is flat (Ep = 0), look at the green velocity arrows — antinodes move at maximum speed so Ek = 100%! Toggle 'Show Incident + Reflected Waves' to see the two travelling waves momentarily cancelling out!"
      },
      preset: {
        mode: "standing",
        boundary: "fixed-fixed",
        harmonic: 2,
        length: 6.0,
        waveSpeed: 2.4,
        compAmplitude: 2.0,
        playing: false,
        tFrac: 0.25,
        p1x: 1.5,
        p2x: 4.5,
        showP2: true,
        showComponents: true,
        showEnvelope: true,
        showSnapshots: false,
        showVelocity: true,
        showLabels: true
      }
    },
    {
      id: "q7",
      tag: { zh: "駐波 · 諧波計算", en: "Standing Wave · Harmonics" },
      tagClass: "tag-standing",
      question: {
        zh: "一條長 L = 6.0 m、兩端固定的弦線正以第 4 諧波（n = 4）振動。弦上共有多少個節點 N、多少個腹點 A，且波長 λ 是多少？",
        en: "A fixed-fixed string of length L = 6.0 m vibrates in its 4th harmonic (n = 4). How many nodes N, antinodes A, and what wavelength λ does it have?"
      },
      options: [
        { zh: "A. 4 個節點，4 個腹點，λ = 1.5 m", en: "A. 4 nodes, 4 antinodes, λ = 1.5 m" },
        { zh: "B. 5 個節點，4 個腹點，λ = 3.0 m", en: "B. 5 nodes, 4 antinodes, λ = 3.0 m" },
        { zh: "C. 5 個節點，4 個腹點，λ = 1.5 m", en: "C. 5 nodes, 4 antinodes, λ = 1.5 m" },
        { zh: "D. 4 個節點，5 個腹點，λ = 3.0 m", en: "D. 4 nodes, 5 antinodes, λ = 3.0 m" }
      ],
      answer: 1,
      explanation: {
        zh: "第 n 諧波有 n 個波環（即 n = 4 個腹點 A），加上兩端固定點共有 n + 1 = 5 個節點 N！每個波環長 λ/2，故 L = 4 × (λ/2) = 2λ ⇒ λ = 6.0 / 2 = 3.0 m！切勿把相鄰節點距離（λ/2 = 1.5 m）誤當作整個波長 λ！",
        en: "The nth harmonic has n loops (n = 4 antinodes) and n + 1 = 5 nodes (including both fixed ends)! Each loop is λ/2 long, so L = 4(λ/2) = 2λ ⇒ λ = 6.0 / 2 = 3.0 m. Never mistake N–N spacing (λ/2 = 1.5 m) for a full wavelength λ!"
      },
      preset: {
        mode: "standing",
        boundary: "fixed-fixed",
        harmonic: 4,
        length: 6.0,
        waveSpeed: 3.0,
        compAmplitude: 1.8,
        playing: true,
        t: 0,
        p1x: 0.75,
        p2x: 2.25,
        showP2: true,
        showComponents: false,
        showEnvelope: true,
        showSnapshots: true,
        showVelocity: false,
        showLabels: true
      }
    },
    {
      id: "q8",
      tag: { zh: "縱波駐波 · 空氣柱", en: "Longitudinal Standing · Air Column" },
      tagClass: "tag-longitudinal",
      question: {
        zh: "一端閉口、一端開口的管子（Closed–Open Pipe）中形成縱波駐波，其閉口端與開口端分別屬於什麼點？",
        en: "In a longitudinal standing wave inside a closed–open air pipe, what are the displacement states at the closed end and open end?"
      },
      options: [
        { zh: "A. 閉口端為位移節點 N，開口端為位移腹點 A（只出現奇數諧波 f₁, 3f₁, 5f₁…）", en: "A. Displacement node N at closed end, antinode A at open end (odd harmonics only: f₁, 3f₁, 5f₁…)" },
        { zh: "B. 閉口端為位移腹點 A，開口端為位移節點 N（所有整數諧波）", en: "B. Displacement antinode A at closed end, node N at open end (all integer harmonics)" },
        { zh: "C. 兩端皆為位移節點 N", en: "C. Displacement nodes N at both ends" },
        { zh: "D. 兩端皆為位移腹點 A", en: "D. Displacement antinodes A at both ends" }
      ],
      answer: 0,
      explanation: {
        zh: "閉口端空氣分子被管壁阻擋無法移動，故必為位移節點 N（同時卻是壓強變化最大的壓強腹點！）；開口端空氣可自由進出，故為位移腹點 A。最短駐波為 L = λ/4，只能容納奇數倍 λ/4，因此只有奇數諧波！載入情境即可看見管內空氣分子的真實疏密振動！",
        en: "Air molecules cannot move into the solid closed wall → displacement node N (and pressure antinode!). Air vibrates freely at the open end → displacement antinode A. Thus L = m(λ/4) for odd m = 1, 3, 5… Load this preset to watch air molecules oscillate inside the closed-open pipe!"
      },
      preset: {
        mode: "standing",
        boundary: "closed-open",
        harmonic: 2, // 2nd mode => m = 3 (3rd harmonic)
        length: 6.0,
        waveSpeed: 3.0,
        compAmplitude: 1.9,
        playing: true,
        t: 0,
        p1x: 2.0,
        p2x: 6.0,
        showP2: true,
        showComponents: false,
        showEnvelope: true,
        showPressure: true,
        showVelocity: true,
        showLabels: true
      }
    }
  ];

  const COMPARISON_TABLES = {
    progVsStand: {
      title: { zh: "表一：行波（橫波／縱波）vs 駐波（HKDSE 高頻必背比較表）", en: "Table 1: Travelling (Progressive) Wave vs Standing (Stationary) Wave" },
      headers: [
        { zh: "比較項目", en: "Property" },
        { zh: "行波 Travelling Wave（橫波 / 縱波）", en: "Travelling Wave (Transverse / Longitudinal)" },
        { zh: "駐波 Standing / Stationary Wave", en: "Standing / Stationary Wave" }
      ],
      rows: [
        [
          { zh: "波形移動", en: "Wave Profile" },
          { zh: "波形以波速 v = fλ 沿傳播方向前進", en: "Advances along propagation direction at speed v = fλ" },
          { zh: "波形原地振動，節點 N 與腹點 A 位置固定不移", en: "Oscillates in place; positions of nodes N & antinodes A are fixed" }
        ],
        [
          { zh: "能量傳遞", en: "Energy Transfer" },
          { zh: "沿波的傳播方向淨傳遞能量", en: "Transfers net energy in the direction of travel" },
          { zh: "無淨能量傳遞（能量局域於相鄰節點間，動能與勢能交替轉換）", en: "No net energy transfer (energy trapped between nodes, exchanging Ek ↔ Ep)" }
        ],
        [
          { zh: "各質點振幅", en: "Particle Amplitude" },
          { zh: "所有質點具有相同振幅 A（不計阻尼）", en: "All particles have the same amplitude A (assuming no damping)" },
          { zh: "振幅隨位置改變：由節點 0 遞增至腹點 2A₀", en: "Varies with position: from 0 at nodes to 2A₀ at antinodes" }
        ],
        [
          { zh: "質點相位關係", en: "Phase Relationship" },
          { zh: "相鄰質點相位連續變化；相距 λ 同相，相距 λ/2 反相", en: "Phase changes continuously along wave; Δx = λ in phase, λ/2 antiphase" },
          { zh: "同一波環內所有質點完全同相；相鄰波環質點完全反相（180°）", en: "All particles in the same loop are in phase; adjacent loops are in antiphase (180°)" }
        ],
        [
          { zh: "波長量度", en: "Wavelength λ" },
          { zh: "相鄰波峰–波峰（橫波）或密部–密部（縱波）距離 = λ", en: "Adjacent crest–crest or compression–compression = λ" },
          { zh: "相鄰節點–節點（或腹點–腹點）距離 = λ/2；節點–腹點 = λ/4", en: "Adjacent N–N (or A–A) = λ/2; adjacent N–A = λ/4" }
        ]
      ]
    },
    transVsLong: {
      title: { zh: "表二：橫波 vs 縱波（本質與圖像判別）", en: "Table 2: Transverse Wave vs Longitudinal Wave" },
      headers: [
        { zh: "比較項目", en: "Property" },
        { zh: "橫波 Transverse Wave", en: "Transverse Wave" },
        { zh: "縱波 Longitudinal Wave", en: "Longitudinal Wave" }
      ],
      rows: [
        [
          { zh: "振動方向 vs 傳播方向", en: "Vibration vs Travel Direction" },
          { zh: "質點振動方向 垂直（⊥）於波的傳播方向", en: "Particle vibration is PERPENDICULAR (⊥) to wave propagation" },
          { zh: "質點振動方向 平行（∥）於波的傳播方向", en: "Particle vibration is PARALLEL (∥) to wave propagation" }
        ],
        [
          { zh: "波形特徵", en: "Waveform Features" },
          { zh: "波峰（Crest）與波谷（Trough）交替出現", en: "Alternating Crests and Troughs" },
          { zh: "密部（Compression, C）與疏部（Rarefaction, R）交替出現", en: "Alternating Compressions (C) and Rarefactions (R)" }
        ],
        [
          { zh: "位移-距離圖判讀", en: "Reading Displacement-Distance Graph" },
          { zh: "y-x 圖直接呈現波形外觀；波峰 y = +A，波谷 y = −A", en: "y-x graph looks directly like the physical wave; crest = +A, trough = −A" },
          { zh: "s-x 圖向右為正：負斜率過零點為密部 C，正斜率過零點為疏部 R", en: "s-x graph (+ right): negative-slope zero = C; positive-slope zero = R" }
        ],
        [
          { zh: "常見例子", en: "Examples" },
          { zh: "繩波、水波表面、所有電磁波（光、無線電波、X 射線）", en: "String waves, water surface waves, all EM waves (light, radio, X-rays)" },
          { zh: "聲波（空氣/液體/固體中）、彈簧疏密波、地震 P 波", en: "Sound waves, slinky longitudinal pulses, seismic P-waves" }
        ]
      ]
    }
  };

  const FORMULA_CARDS = [
    {
      cls: "card-trans",
      title: { zh: "基本波方程與週期頻率", en: "Wave Equation, Period & Frequency" },
      math: "v = fλ = λ / T    |    f = 1 / T",
      notes: [
        { zh: "波速 v 只由介質決定；頻率 f 只由波源決定。", en: "Wave speed v depends ONLY on the medium; frequency f depends ONLY on the source." },
        { zh: "y-x 波形圖（快照）讀出波長 λ；y-t 振動圖（單一質點）讀出週期 T。", en: "y-x snapshot graph gives λ; single-particle y-t graph gives period T." },
        { zh: "平移法秒判質點方向：沿波速方向微移波形，比較原點與虛線高低即可。", en: "Shift Method: nudge waveform slightly along wave velocity to find each particle's next motion." }
      ]
    },
    {
      cls: "card-long",
      title: { zh: "縱波 s-x 圖與壓強關係", en: "Longitudinal s-x Graph & Pressure" },
      math: "C (密部): s = 0, ∂s/∂x < 0   |   R (疏部): s = 0, ∂s/∂x > 0",
      notes: [
        { zh: "密部 C 與疏部 R 處質點位移為 0，卻擁有最大瞬時速率！", en: "At C and R, particle displacement is ZERO, yet speed is MAXIMUM!" },
        { zh: "密部壓強最高、疏部壓強最低，壓強圖 Δp 與位移圖 s 相差 90°（λ/4）。", en: "Pressure peaks at C and troughs at R — Δp is 90° (λ/4) out of phase with displacement s." },
        { zh: "相鄰密部與疏部間距 = λ/2；相鄰密部與密部間距 = λ。", en: "Adjacent C–R spacing = λ/2; adjacent C–C (or R–R) spacing = λ." }
      ]
    },
    {
      cls: "card-stand",
      title: { zh: "駐波疊加與諧波公式", en: "Standing Wave Superposition & Harmonics" },
      math: "y = 2A₀ sin(kx) cos(ωt)   |   fₙ = n · (v / 2L)",
      notes: [
        { zh: "由兩列振幅、頻率、波長相同、方向相反的行波疊加形成。", en: "Formed by superposing two identical waves travelling in opposite directions." },
        { zh: "兩端固定弦線：L = n(λ/2)，共 n+1 個節點、n 個腹點（n = 1, 2, 3…）。", en: "Fixed-fixed string: L = n(λ/2), n+1 nodes & n antinodes (n = 1, 2, 3…)." },
        { zh: "一端閉口管：L = m(λ/4)，僅出現奇數諧波（m = 1, 3, 5…）。", en: "Closed-open pipe: L = m(λ/4), odd harmonics only (m = 1, 3, 5…)." }
      ]
    }
  ];

  global.WAVE_DATA = {
    UI,
    CHALLENGES,
    COMPARISON_TABLES,
    FORMULA_CARDS
  };
})(window);
