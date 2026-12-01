/* ==========================================================================
   HKDSE CASIO fx-50FH II 計算器 Program 大全 — 主互動應用程式
   ========================================================================== */

(function () {
  "use strict";

  const ALL_PROGRAMS = [
    ...(window.EXTENDED_PROGRAMS || []),
    ...(window.COMPULSORY_PROGRAMS || [])
  ];
  const PROGRAM_BY_ID = Object.fromEntries(ALL_PROGRAMS.map((p) => [p.id, p]));

  /* ---------- 建立符號快速查找字典 ---------- */
  const KEY_LOOKUP = {};
  (window.SPECIAL_KEY_GROUPS || []).forEach((g) => {
    g.items.forEach((item) => {
      KEY_LOOKUP[item.sym] = { ...item, groupTitle: g.title };
    });
  });
  // 別名對應
  KEY_LOOKUP["⁻¹"] = KEY_LOOKUP["x⁻¹"];
  KEY_LOOKUP["-1"] = KEY_LOOKUP["x⁻¹"];
  KEY_LOOKUP["^"] = KEY_LOOKUP["^"] || { sym: "^", keys: ["^"], alt: "次方鍵", desc: "輸入指數冪次", groupTitle: "數學符號" };
  KEY_LOOKUP["ln("] = { sym: "ln(", keys: ["ln"], alt: "自然對數", desc: "以 e 為底的自然對數 ln(x)", groupTitle: "數學符號" };
  KEY_LOOKUP["log("] = { sym: "log(", keys: ["log"], alt: "常用對數", desc: "以 10 為底的常用對數", groupTitle: "數學符號" };
  KEY_LOOKUP["sin("] = { sym: "sin(", keys: ["sin"], alt: "正弦函數", desc: "正弦 sin(x)", groupTitle: "數學符號" };
  KEY_LOOKUP["cos("] = { sym: "cos(", keys: ["cos"], alt: "餘弦函數", desc: "餘弦 cos(x)", groupTitle: "數學符號" };
  KEY_LOOKUP["tan("] = { sym: "tan(", keys: ["tan"], alt: "正切函數", desc: "正切 tan(x)", groupTitle: "數學符號" };

  /* ---------- Token 分類與簡短按鍵提示 ---------- */
  const STAT_TOKENS = new Set(["Σx²", "Σy²", "Σxy", "Σx", "Σy", "n", "maxX", "maxY", "minX", "minY", "x̄", "ȳ", "σx", "sx", "σy"]);
  const REG_TOKENS = new Set(["FreqOn", "FreqOff", "ClrStat", "DT", ";", "◢"]);
  const FLOW_TOKENS = new Set(["If", "Then", "Else", "IfEnd", "While", "WhileEnd", "For", "To", "Step", "Next", "Break", "Goto", "Lbl", "⇒", "=", "≠", ">", "<", "≧", "≦"]);
  const IO_TOKENS = new Set(["?", "→", "ClrMemory", "Pol(", "Rec(", "Abs(", "arg(", "Conjg(", "┘", "M+", "M-", "nCr", "nPr", "πʳ", "e^(", "³√(", "sin⁻¹(", "cos⁻¹(", "tan⁻¹(", "tanh⁻¹(", "Rnd(", "Fix", "Sci", "Norm", "°", "ʳ", "⁻¹", "²", "³", "!", "E", "π"]);

  const SHORT_HINT = {
    "?": "Prog 1", "→": "Prog 2", ":": "EXE", "◢": "Prog 4",
    "⇒": "Prog ▶ 1", "=": "Prog ▶ 2", "≠": "Prog ▶ 3",
    ">": "Prog ▶▶ 1", "<": "Prog ▶▶ 2", "≧": "Prog ▶▶ 3", "≦": "Prog ▶▶ 4",
    "Goto": "Prog ▶▶▶ 1", "Lbl": "Prog ▶▶▶ 2", "While": "Prog ▶▶▶▶ 1", "WhileEnd": "Prog ▶▶▶▶ 2",
    "If": "Prog ◀ 1", "Then": "Prog ◀ 2", "Else": "Prog ◀◀ 1", "IfEnd": "Prog ◀◀ 2",
    "For": "Prog ◀◀◀ 1", "To": "Prog ◀◀◀ 2", "Step": "Prog ◀◀◀ 3", "Next": "Prog ◀◀◀◀ 1",
    "FreqOn": "SH MODE ◀◀ 1", "ClrStat": "SH 9 1", "ClrMemory": "SH 9 1",
    ";": "SH ,", "DT": "M+", "┘": "a b/c", "Pol(": "SH +", "Rec(": "SH -",
    "Abs(": "SH )", "arg(": "SH (", "Conjg(": "SH ,", "M-": "SH M+",
    "Σx²": "SH 1 1", "Σx": "SH 1 2", "n": "SH 1 3", "Σy": "SH 1 ▶ 2", "Σxy": "SH 1 ▶ 3",
    "x̄": "SH 2 1 1", "ȳ": "SH 2 1 ▶ 1", "maxX": "SH 2 2 2", "maxY": "SH 2 2 ▶ 2",
    "nCr": "SH ÷", "πʳ": "SH EXP SH Ans 2", "π": "SH EXP", "e^(": "SH ln",
    "³√(": "SH √", "Rnd(": "SH 0", "Fix": "SH MODE ▶ 1", "Sci": "SH MODE ▶ 2", "Norm": "SH MODE ▶ 3",
    "sin⁻¹(": "SH sin", "cos⁻¹(": "SH cos", "tan⁻¹(": "SH tan", "tanh⁻¹(": "SH hyp tan",
    "°": "SH Ans 1", "E": "EXP", "⁻¹": "x⁻¹", "³": "SH x²", "!": "SH x⁻¹"
  };

  // 最長匹配詞法分析正則
  const TOKEN_LIST = [
    "ClrMemory", "WhileEnd", "ClrStat", "FreqOff", "FreqOn", "tanh⁻¹(", "sin⁻¹(", "cos⁻¹(", "tan⁻¹(",
    "Conjg(", "IfEnd", "While", "Break", "Goto", "Step", "Next", "Else", "Then",
    "maxX", "maxY", "minX", "minY", "Pol(", "Rec(", "Abs(", "arg(", "Rnd(", "Norm",
    "Ans", "Lbl", "For", "Fix", "Sci", "Deg", "Rad", "nCr", "nPr",
    "Σx²", "Σy²", "Σxy", "Σx", "Σy", "x̄", "ȳ", "σx", "sx", "σy",
    "πʳ", "³√(", "√(", "e^(", "ln(", "log(", "sin(", "cos(", "tan(",
    "DT", "If", "To", "M+", "M-", "⁻¹",
    "⇒", "≠", "≧", "≦", "→", "◢", "┘", "²", "³", "°", "ʳ", "π",
    "?", ":", ";", ",", "=", ">", "<", "!", "E", "n"
  ];
  const ESC_TOKENS = TOKEN_LIST.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const TOKEN_RE = new RegExp("(" + ESC_TOKENS.join("|") + "|\\s+|.)", "g");

  function tokenizeCode(code) {
    const out = [];
    let m;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(code)) !== null) {
      out.push(m[0]);
    }
    return out;
  }

  function getTokenClass(tok) {
    if (STAT_TOKENS.has(tok)) return "stat";
    if (REG_TOKENS.has(tok)) return "reg";
    if (FLOW_TOKENS.has(tok)) return "flow";
    if (IO_TOKENS.has(tok)) return "io";
    return "";
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderKeycaps(keys) {
    return (
      '<span class="keycap-seq">' +
      keys
        .map((k) => {
          let cls = "keycap";
          if (k === "SHIFT") cls += " keycap-shift";
          else if (k === "ALPHA") cls += " keycap-alpha";
          else if (k === "Prog" || k === "MODE" || k === "EXE") cls += " keycap-prog";
          else if (k === "▶" || k === "◀" || k === "▲" || k === "▼") cls += " keycap-arrow";
          return `<span class="${cls}">${escapeHtml(k)}</span>`;
        })
        .join("") +
      "</span>"
    );
  }

  function renderHighlightedCode(code) {
    return tokenizeCode(code)
      .map((tok) => {
        if (/^\s+$/.test(tok)) return tok;
        const cls = getTokenClass(tok);
        const lookup = KEY_LOOKUP[tok];
        if (cls) {
          return `<span class="tok tok-${cls}" data-sym="${escapeHtml(tok)}" title="點擊查看「${escapeHtml(tok)}」的 fx-50FH II 按法">${escapeHtml(tok)}</span>`;
        }
        if (lookup && /^[ABCDXYM:]$/.test(tok)) {
          return `<span data-sym="${escapeHtml(tok)}" style="cursor:pointer" title="點擊查看按法">${escapeHtml(tok)}</span>`;
        }
        return escapeHtml(tok);
      })
      .join("");
  }

  /* ---------- 持久化狀態 (localStorage) ---------- */
  const LS_SLOTS = "dse2027_calc_slots";
  const LS_STARS = "dse2027_calc_bookmarks";
  const LS_TYPED = "dse2027_calc_typed";
  const LS_THEME = "dse2027_hub_theme";

  function loadJSON(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return v !== null ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  const state = {
    view: "overview",
    extFilter: "all",
    compFilter: "all",
    onlyStarred: false,
    keySearch: "",
    codeViewMode: {}, // progId -> 'lcd' | 'grid'
    slots: loadJSON(LS_SLOTS, { 1: "mat-3x3-all-in-one", 2: "comp-quad-sim2", 3: "comp-four-centre-circle", 4: "comp-circle-line-1" }),
    stars: loadJSON(LS_STARS, {}),
    typedRows: loadJSON(LS_TYPED, {}),
    simTab: "mult", // 'mult' | 'inv'
    matA: [
      ["1", "2", "3"],
      ["3", "2", "1"],
      ["4", "5", "6"]
    ],
    matB: [
      ["1", "2", "1"],
      ["3", "1", "3"],
      ["2", "1", "3"]
    ],
    matInv: [
      ["2", "1", "3"],
      ["7", "4", "6"],
      ["8", "9", "7"]
    ]
  };

  /* ---------- 槽位與容量統計 ---------- */
  function getSlotStats() {
    let usedBytes = 0;
    let filledCount = 0;
    for (let s = 1; s <= 4; s++) {
      const pid = state.slots[s];
      if (pid && PROGRAM_BY_ID[pid]) {
        usedBytes += PROGRAM_BY_ID[pid].bytes;
        filledCount++;
      }
    }
    return { usedBytes, filledCount, pct: Math.min(100, Math.round((usedBytes / 680) * 100)), over: usedBytes > 680 };
  }

  function findSlotForProgram(progId) {
    for (let s = 1; s <= 4; s++) {
      if (state.slots[s] === progId) return s;
    }
    return 0;
  }

  function assignProgramToSlot(progId, slotNum) {
    // 若該程式已在其他槽位，先移出
    for (let s = 1; s <= 4; s++) {
      if (state.slots[s] === progId) delete state.slots[s];
    }
    if (slotNum >= 1 && slotNum <= 4) {
      state.slots[slotNum] = progId;
      showToast(`已將程式分配至 Prog ${slotNum}！`);
    } else {
      showToast("已從槽位規劃移除");
    }
    saveJSON(LS_SLOTS, state.slots);
    updateCapacityWidgets();
  }

  function updateCapacityWidgets() {
    const { usedBytes, filledCount, pct, over } = getSlotStats();
    const topEl = document.getElementById("topSlotSummary");
    const topBtn = document.getElementById("quickPlannerBtn");
    if (topEl) topEl.textContent = `${filledCount} / 4 槽 · ${usedBytes}B`;
    if (topBtn) topBtn.classList.toggle("over", over);

    const sideVal = document.getElementById("sideByteVal");
    const sideFill = document.getElementById("sideByteFill");
    const sideMeta = document.getElementById("sideSlotMeta");
    const starCount = document.getElementById("sideStarCount");
    if (sideVal) {
      sideVal.textContent = `${usedBytes} / 680 B`;
      sideVal.classList.toggle("over", over);
    }
    if (sideFill) {
      sideFill.style.width = `${pct}%`;
      sideFill.classList.toggle("over", over);
    }
    if (sideMeta) sideMeta.textContent = over ? `⚠️ 超出 ${usedBytes - 680} Bytes！` : `已排程 ${filledCount} / 4 槽位（剩 ${680 - usedBytes}B）`;
    if (starCount) starCount.textContent = String(Object.keys(state.stars).length);
  }

  /* ---------- Toast & Keypress Popover ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function showKeyPopover(sym) {
    const info = KEY_LOOKUP[sym];
    if (!info) return;
    document.getElementById("kpSym").textContent = info.sym;
    document.getElementById("kpGroup").textContent = info.groupTitle || "fx-50FH II 按鍵";
    document.getElementById("kpKeys").innerHTML = renderKeycaps(info.keys);
    document.getElementById("kpAlt").textContent = info.alt ? `備註／替代按法：${info.alt}` : "";
    document.getElementById("kpDesc").textContent = info.desc || "";
    document.getElementById("keyPopover").hidden = false;
  }

  /* ---------- 精確分數運算引擎（用於 3×3 矩陣驗算器） ---------- */
  function gcdBig(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) { const t = a % b; a = b; b = t; }
    return a === 0n ? 1n : a;
  }
  function makeFrac(n, d = 1n) {
    if (d === 0n) return { n: 0n, d: 1n, nan: true };
    if (d < 0n) { n = -n; d = -d; }
    if (n === 0n) return { n: 0n, d: 1n };
    const g = gcdBig(n, d);
    return { n: n / g, d: d / g };
  }
  function parseFrac(str) {
    const s = String(str || "0").trim().replace(/\s+/g, "");
    if (!s) return makeFrac(0n, 1n);
    if (s.includes("/")) {
      const [p, q] = s.split("/");
      const a = parseFrac(p), b = parseFrac(q);
      if (b.n === 0n) return makeFrac(0n, 1n);
      return fracDiv(a, b);
    }
    if (s.includes(".")) {
      const neg = s.startsWith("-");
      const clean = neg ? s.slice(1) : s;
      const [intPart, decPart = ""] = clean.split(".");
      if (!/^\d*$/.test(intPart) || !/^\d*$/.test(decPart)) return makeFrac(0n, 1n);
      const scale = 10n ** BigInt(decPart.length);
      const num = BigInt(intPart || "0") * scale + BigInt(decPart || "0");
      return makeFrac(neg ? -num : num, scale);
    }
    if (/^[+-]?\d+$/.test(s)) return makeFrac(BigInt(s), 1n);
    return makeFrac(0n, 1n);
  }
  function fracAdd(a, b) { return makeFrac(a.n * b.d + b.n * a.d, a.d * b.d); }
  function fracSub(a, b) { return makeFrac(a.n * b.d - b.n * a.d, a.d * b.d); }
  function fracMul(a, b) { return makeFrac(a.n * b.n, a.d * b.d); }
  function fracDiv(a, b) { return makeFrac(a.n * b.d, a.d * b.n); }
  function fracStr(f) {
    if (f.nan) return "ERR";
    return f.d === 1n ? f.n.toString() : `${f.n.toString()}/${f.d.toString()}`;
  }

  /* ---------- 渲染 Program 卡片 ---------- */
  function renderTypingGrid(progId, code) {
    const rawTokens = tokenizeCode(code).filter((t) => !/^\s+$/.test(t));
    const rows = [];
    for (let i = 0; i < rawTokens.length; i += 10) {
      rows.push(rawTokens.slice(i, i + 10));
    }
    const doneMap = state.typedRows[progId] || {};
    const doneCount = rows.filter((_, idx) => doneMap[idx]).length;

    return `
      <div class="typing-grid-wrap">
        <div class="typing-progress-bar">
          <span>📋 逐鍵核對網格（共 ${rawTokens.length} 個按鍵單元 · 已勾選 ${doneCount} / ${rows.length} 行）</span>
          <button class="btn-sm" data-reset-grid="${progId}">重設勾選</button>
        </div>
        ${rows
          .map((chunk, rIdx) => {
            const start = rIdx * 10 + 1;
            const end = start + chunk.length - 1;
            const isDone = !!doneMap[rIdx];
            return `
              <div class="typing-row ${isDone ? "done" : ""}">
                <label class="typing-row-check">
                  <input type="checkbox" data-grid-prog="${progId}" data-grid-row="${rIdx}" ${isDone ? "checked" : ""} />
                  <span>${start}–${end}</span>
                </label>
                ${chunk
                  .map((tok, cIdx) => {
                    const cls = getTokenClass(tok);
                    const hint = SHORT_HINT[tok] || "";
                    const clickable = !!KEY_LOOKUP[tok];
                    return `
                      <div class="tcell ${cls ? "tcell-" + cls : ""} ${clickable ? "clickable" : ""}" ${clickable ? `data-sym="${escapeHtml(tok)}"` : ""}>
                        <span class="tcell-idx">${start + cIdx}</span>
                        <span class="tcell-sym">${escapeHtml(tok)}</span>
                        ${hint ? `<span class="tcell-hint">${escapeHtml(hint)}</span>` : ""}
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderProgramCard(p) {
    const isStarred = !!state.stars[p.id];
    const assignedSlot = findSlotForProgram(p.id);
    const viewMode = state.codeViewMode[p.id] || "lcd";
    const isExt = p.part === "extended";

    return `
      <article class="prog-card ${p.mustHave ? "must-have" : ""} part-${p.part}" id="prog-${p.id}">
        <div class="prog-card-head">
          <div style="flex:1;min-width:240px">
            <div class="prog-meta-row">
              <span class="badge ${isExt ? "badge-crimson" : "badge-teal"}">${escapeHtml(p.badge)}</span>
              <span class="badge badge-mono">${p.bytes} Bytes</span>
              <span class="badge ${p.mode.includes("REG") ? "badge-crimson" : p.mode.includes("CMPLX") ? "badge-violet" : "badge-indigo"}">模式：${escapeHtml(p.mode)}</span>
              ${assignedSlot ? `<span class="badge badge-violet">已排入 Prog ${assignedSlot}</span>` : ""}
            </div>
            <h3 class="prog-title">${escapeHtml(p.title)}</h3>
            <div class="prog-en">${escapeHtml(p.en)}</div>
          </div>

          <div class="prog-actions">
            <select class="slot-select" data-assign-prog="${p.id}" aria-label="分配至計算機槽位">
              <option value="0" ${assignedSlot === 0 ? "selected" : ""}>+ 加入 4 槽規劃</option>
              <option value="1" ${assignedSlot === 1 ? "selected" : ""}>✓ Prog 1</option>
              <option value="2" ${assignedSlot === 2 ? "selected" : ""}>✓ Prog 2</option>
              <option value="3" ${assignedSlot === 3 ? "selected" : ""}>✓ Prog 3</option>
              <option value="4" ${assignedSlot === 4 ? "selected" : ""}>✓ Prog 4</option>
            </select>
            <button class="btn-sm ${isStarred ? "starred" : ""}" data-star-prog="${p.id}" title="加入／取消重點收藏">
              ${isStarred ? "★ 已收藏" : "☆ 收藏"}
            </button>
          </div>
        </div>

        <div class="prog-body">
          <p class="prog-summary">${escapeHtml(p.summary)}</p>

          <div class="prog-specs-strip">
            <div><strong>建檔模式：</strong><span>${escapeHtml(p.modeKeys)}</span></div>
            <div><strong>佔用記憶體：</strong><span>${escapeHtml(p.memories)}</span></div>
          </div>

          <div class="code-box-wrap">
            <div class="code-toolbar">
              <div class="code-toolbar-left">
                <strong>fx-50FH II 程式碼</strong>
                <div class="code-mode-toggle">
                  <button class="code-mode-btn ${viewMode === "lcd" ? "active" : ""}" data-code-mode="${p.id}" data-mode="lcd">完整檢視</button>
                  <button class="code-mode-btn ${viewMode === "grid" ? "active" : ""}" data-code-mode="${p.id}" data-mode="grid">逐鍵網格 (每10鍵)</button>
                </div>
              </div>
              <button class="code-copy-btn" data-copy-code="${escapeHtml(p.code)}">📋 複製程式碼</button>
            </div>
            ${
              viewMode === "grid"
                ? renderTypingGrid(p.id, p.code)
                : `<div class="code-lcd">${renderHighlightedCode(p.code)}</div>`
            }
            <div class="code-hint-foot">
              <span>💡 <strong>點擊上方任意彩色符號</strong>即可即時查看 CASIO fx-50FH II 實體按鍵按法！</span>
              <span><i class="legend-dot" style="background:#38bdf8"></i>統計變數 (SHIFT 1/2)</span>
              <span><i class="legend-dot" style="background:#fb7185"></i>REG 指令 / 暫停</span>
              <span><i class="legend-dot" style="background:#fbbf24"></i>流程與條件</span>
              <span><i class="legend-dot" style="background:#34d399"></i>輸入 / 數學函數</span>
            </div>
          </div>

          ${
            p.specialNotes && p.specialNotes.length
              ? `<div class="notes-box">
                  <strong>⚠️ 寫入與執行注意事項：</strong>
                  <ul>${p.specialNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}</ul>
                </div>`
              : ""
          }

          ${
            p.usage && p.usage.length
              ? `<details class="usage-details" ${p.mustHave ? "open" : ""}>
                  <summary>📖 實戰按鍵示範與例題（${p.usage.length} 組教學）</summary>
                  <div class="usage-inner">
                    ${p.usage
                      .map(
                        (u) => `
                          <div class="usage-case">
                            <h4>${escapeHtml(u.title)}</h4>
                            <div class="prob">${escapeHtml(u.problem)}</div>
                            <ol>${u.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
                          </div>
                        `
                      )
                      .join("")}
                  </div>
                </details>`
              : ""
          }

          ${
            p.altVersion
              ? `<details class="alt-version-box">
                  <summary>🔁 展開另一版本：${escapeHtml(p.altVersion.label)}</summary>
                  <div style="margin-top:10px">
                    <div class="code-toolbar">
                      <span><strong>替代版本（${p.altVersion.bytes} Bytes）</strong></span>
                      <button class="code-copy-btn" data-copy-code="${escapeHtml(p.altVersion.code)}">📋 複製替代版</button>
                    </div>
                    <div class="code-lcd">${renderHighlightedCode(p.altVersion.code)}</div>
                  </div>
                </details>`
              : ""
          }

          <div class="prog-footer">
            <span>參考來源：${escapeHtml(p.source)}</span>
            ${p.category === "matrix3x3" ? `<button class="btn-sm" data-goto-view="simulator">🧮 用 3×3 矩陣驗算器核對輸出 →</button>` : ""}
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- 各分頁視圖渲染 ---------- */
  function renderOverview() {
    const extCount = (window.EXTENDED_PROGRAMS || []).length;
    const compCount = (window.COMPULSORY_PROGRAMS || []).length;
    const symCount = (window.SPECIAL_KEY_GROUPS || []).reduce((acc, g) => acc + g.items.length, 0);

    return `
      <section class="hero-banner">
        <div>
          <div class="hkeaa-stamp">✓ CASIO fx-50FH II · HKEAA APPROVED · 2027 HKDSE</div>
          <h1>HKDSE 計數機程序 (Program) 終極大全</h1>
          <p>完整收錄 <strong>${extCount} 個延伸部分（3×3 矩陣乘法、3×3 逆矩陣、M2 向量微積分 &amp; M1 統計）</strong> 及 <strong>${compCount} 個數學必修部分（方程、四心、圓方程、三角學、AS/GS）</strong> 經實測驗證之程式碼，附 <strong>${symCount}+ 特殊符號按法點擊即查</strong>、<strong>逐鍵輸入核對網格</strong>、<strong>3×3 矩陣驗算器</strong>與 <strong>4 槽位 680 Bytes 規劃器</strong>！</p>
          <div class="hero-actions">
            <button class="btn-hero btn-hero-red" data-goto-view="extended">🔥 直達 3×3 矩陣乘法 &amp; 逆矩陣</button>
            <button class="btn-hero btn-hero-teal" data-goto-view="compulsory">📐 瀏覽數學必修 Program</button>
            <button class="btn-hero btn-hero-ghost" data-goto-view="specialkeys">⌨️ 特殊符號按法速查</button>
            <button class="btn-hero btn-hero-ghost" data-goto-view="simulator">🧮 3×3 矩陣驗算器</button>
          </div>
        </div>

        <div class="casio-spec-card">
          <div class="casio-lcd">
            <div class="casio-lcd-top"><span>PRGM · REG · D</span><span>HKEAA APPROVED</span></div>
            <div class="casio-lcd-main">CASIO fx-50FH II</div>
            <div class="casio-lcd-sub">3×3 MATRIX READY · 680 BYTES</div>
          </div>
          <div class="spec-grid">
            <div class="spec-box"><div class="spec-k">程式容量上限</div><div class="spec-v">680 Bytes</div></div>
            <div class="spec-box"><div class="spec-k">程式儲存槽位</div><div class="spec-v">Prog 1 – 4</div></div>
            <div class="spec-box"><div class="spec-k">常規變數記憶</div><div class="spec-v">A B C D X Y M</div></div>
            <div class="spec-box"><div class="spec-k">內置公式數目</div><div class="spec-v">23 Formulas</div></div>
          </div>
        </div>
      </section>

      <div class="section-header">
        <div>
          <h2>⭐ 核心必裝直達通道（3×3 矩陣 &amp; 必修王牌）</h2>
          <p>點擊任一張卡片即跳轉至完整程式碼、按鍵教學與例題示範</p>
        </div>
      </div>

      <section class="spotlight-grid">
        <div class="spotlight-card">
          <span class="badge badge-crimson" style="align-self:flex-start">3×3 矩陣核心 · 200B / 269B</span>
          <h3>3×3 矩陣乘法 ＋ 3×3 逆矩陣（二合一 &amp; 四合一）</h3>
          <p>獨家整理 WebCal 四套經數學驗證的 3×3 矩陣程式：獨立高精度乘法（125B）、分數直出逆矩陣（148B）、二合一省槽版（200B）及終極四合一版（269B，含 A⁻¹B 及聯立三元方程）！</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
            <button class="btn-sm" data-jump-prog="mat-3x3-all-in-one">查看 200B 二合一 →</button>
            <button class="btn-sm" data-jump-prog="mat-3x3-mult-exact">獨立乘法 125B</button>
            <button class="btn-sm" data-jump-prog="mat-3x3-inv-frac">分數逆矩陣 148B</button>
            <button class="btn-sm" data-jump-prog="mat-3x3-super-4in1">四合一 269B</button>
          </div>
        </div>

        <div class="spotlight-card spot-teal">
          <span class="badge badge-teal" style="align-self:flex-start">必修奪星王牌 · Core</span>
          <h3>三角形四心＋圓方程、二次方程＋聯立二元、3D 解三角形</h3>
          <p>收錄全港考場最高人氣必修程式：227B 四心＋外接圓（WebCal &amp; GJ Maths 同款）、107B 圓與直線交點、89B 一元二次＋聯立二元、149B 正餘弦萬能解三角形！</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
            <button class="btn-sm" data-jump-prog="comp-four-centre-circle">四心＋外接圓</button>
            <button class="btn-sm" data-jump-prog="comp-circle-line-1">圓與直線交點</button>
            <button class="btn-sm" data-jump-prog="comp-quad-sim2">二次＋聯立二元</button>
            <button class="btn-sm" data-jump-prog="comp-sin-cos-area">正餘弦解三角</button>
          </div>
        </div>

        <div class="spotlight-card spot-amber">
          <span class="badge badge-amber" style="align-self:flex-start">新手入機必讀 · 60+ 符號</span>
          <h3>特殊符號按法指引（支援程式碼內點擊即查！）</h3>
          <p>不知道 <code>FreqOn</code>、<code>Σxy</code>、<code>maxX</code>、<code>;</code>、<code>DT</code>、<code>◢</code>、<code>⇒</code>、<code>┘</code>、<code>πʳ</code> 在 fx-50FH II 上怎麼按？在任何程式碼中直接點擊彩色符號即彈出實體按鍵組合！</p>
          <div style="margin-top:4px">
            <button class="btn-sm" data-goto-view="specialkeys">打開完整符號按法對照表 →</button>
          </div>
        </div>

        <div class="spotlight-card spot-indigo">
          <span class="badge badge-indigo" style="align-self:flex-start">獨家互動工具</span>
          <h3>3×3 矩陣驗算器 ＋ 4 槽位 680 Bytes 規劃器</h3>
          <p>寫完 200B 矩陣程式怕打錯一個符號？用內建 3×3 驗算器輸入測試矩陣，即時比對計數機每個 [EXE] 顯示的精確分數！</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
            <button class="btn-sm" data-goto-view="simulator">啟動 3×3 驗算器 →</button>
            <button class="btn-sm" data-goto-view="planner">規劃我的 4 槽位 →</button>
          </div>
        </div>
      </section>

      <div class="section-header">
        <div>
          <h2>📘 CASIO fx-50FH II 入 Program 四大基本操作</h2>
          <p>新手第一次寫入 Program 必看！熟悉編輯、插字、假分數設定與 REG Lin 隱藏記憶原理</p>
        </div>
      </div>

      <section class="basics-grid">
        ${window.CALC_META.basics
          .map(
            (b) => `
              <div class="basic-card">
                <h3>${escapeHtml(b.title)}</h3>
                <ol>${b.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
              </div>
            `
          )
          .join("")}
      </section>

      <div class="section-header">
        <div>
          <h2>🎛️ 6 大系統模式速覽（建檔時切勿選錯！）</h2>
          <p>每個 Program 須在正確模式下建立，尤其是 3×3 矩陣與四心程式必須選用 MODE 5 → 1 (REG Lin)</p>
        </div>
      </div>

      <section class="modes-strip">
        ${window.CALC_META.modes
          .map(
            (m) => `
              <div class="mode-tile">
                <div class="mode-tile-top">
                  <span class="badge badge-${m.color}">${escapeHtml(m.name)}</span>
                  <span class="badge badge-mono">${escapeHtml(m.code)}</span>
                </div>
                <p>${escapeHtml(m.desc)}</p>
              </div>
            `
          )
          .join("")}
      </section>

      <div class="section-header">
        <div>
          <h2>⚡ 免佔 Program 槽位：內置 Formula 與神技精選</h2>
          <p>CASIO fx-50FH II 原廠自帶 23 條內置公式與進階模式，善用它們即可把珍貴的 680 bytes 留給矩陣與壓軸程式！</p>
        </div>
      </div>

      <section class="tricks-grid">
        ${(window.BUILTIN_TRICKS || [])
          .map(
            (t) => `
              <div class="trick-card">
                <span class="badge badge-indigo">${escapeHtml(t.code)}</span>
                <h4>${escapeHtml(t.title)}</h4>
                <div class="trick-how">${escapeHtml(t.how)}</div>
                <p>${escapeHtml(t.note)}</p>
              </div>
            `
          )
          .join("")}
      </section>
    `;
  }

  function renderExtendedView() {
    const filters = [
      { id: "all", label: "全部延伸程式 (13)" },
      { id: "matrix3x3", label: "⭐ 3×3 矩陣乘法 & 逆矩陣 (5)" },
      { id: "matrix2x2", label: "2×2 矩陣與冪次 (3)" },
      { id: "m2-linear", label: "聯立三元通解 & 3D 向量積 (2)" },
      { id: "m1-m2-calc", label: "二項式・積分・微分 (3)" },
      { id: "m1-stats", label: "M1 二項・泊松・正態分佈 (2)" }
    ];
    let list = window.EXTENDED_PROGRAMS || [];
    if (state.extFilter !== "all") list = list.filter((p) => p.category === state.extFilter);
    if (state.onlyStarred) list = list.filter((p) => state.stars[p.id]);

    return `
      <div class="section-header">
        <div>
          <h2>🔥 數學延伸部分 Program 大全（3×3 矩陣乘法・逆矩陣為主）</h2>
          <p>收錄經 100% 數學驗證的 3×3 矩陣乘法、3×3 逆矩陣／伴隨矩陣／行列式（含獨立版、二合一、四合一）、2×2 矩陣、聯立三元通解、向量積與 M1/M2 微積分統計程式</p>
        </div>
        <button class="btn-sm" data-goto-view="simulator">🧮 打開 3×3 矩陣驗算器</button>
      </div>

      <div class="notes-box" style="margin-bottom:18px">
        <strong>📌 3×3 矩陣程式選購指南（不知選哪個看這裡！）：</strong>
        <ul>
          <li><strong>最均衡省位首選（200 Bytes）</strong>：裝 <strong>二合一版</strong>（1 個槽位同時做 3×3 乘法 + 3×3 逆矩陣/伴隨/行列式），還剩 480 Bytes 裝必修程式！</li>
          <li><strong>M2 終極全能首選（269 Bytes）</strong>：裝 <strong>四合一全能版</strong>，直接算 <code>A×B</code>、<code>A⁻¹B</code>、分數 <code>A⁻¹</code>、聯立三元方程與行列式！</li>
          <li><strong>要算小數矩陣乘法／分數直出逆矩陣</strong>：分別裝 <strong>3×3 乘法準確版（125B）</strong> ＋ <strong>3×3 分數逆矩陣版（148B）</strong>（合計 273 Bytes，各司其職最清晰）！</li>
        </ul>
      </div>

      <div class="filter-bar">
        ${filters
          .map(
            (f) => `<button class="filter-chip chip-crimson ${state.extFilter === f.id ? "active" : ""}" data-ext-filter="${f.id}">${f.label.replace(/\(\d+\)/, `(${f.id === "all" ? (window.EXTENDED_PROGRAMS || []).length : (window.EXTENDED_PROGRAMS || []).filter((x) => x.category === f.id).length})`)}</button>`
          )
          .join("")}
        <button class="filter-chip ${state.onlyStarred ? "active" : ""}" data-toggle-star-filter="1">★ 只看已收藏</button>
      </div>

      <div class="prog-list">
        ${list.length ? list.map(renderProgramCard).join("") : `<div class="basic-card"><p>目前篩選條件下沒有符合的程式（試試取消「只看已收藏」或切換分類）。</p></div>`}
      </div>
    `;
  }

  function renderCompulsoryView() {
    const allComp = window.COMPULSORY_PROGRAMS || [];
    const filters = [
      { id: "all", label: "全部必修程式" },
      { id: "equations", label: "方程與多項式" },
      { id: "circles-centres", label: "四心・圓方程・坐標幾何" },
      { id: "trig", label: "2D/3D 三角學與面積" },
      { id: "seq-num", label: "AS/GS・供樓・變分・數論" }
    ];
    let list = allComp;
    if (state.compFilter !== "all") list = list.filter((p) => p.category === state.compFilter);
    if (state.onlyStarred) list = list.filter((p) => state.stars[p.id]);

    return `
      <div class="section-header">
        <div>
          <h2>📐 數學必修部分 (Compulsory Part) Program 大全</h2>
          <p>嚴選 HKDSE Paper 1 &amp; Paper 2 實戰最高頻程式（整合 WebCal 與 GJ Maths 精華），所有程式支援「逐鍵編號網格」防按錯輸入</p>
        </div>
      </div>

      <div class="filter-bar">
        ${filters
          .map((f) => {
            const cnt = f.id === "all" ? allComp.length : allComp.filter((x) => x.category === f.id).length;
            return `<button class="filter-chip chip-teal ${state.compFilter === f.id ? "active" : ""}" data-comp-filter="${f.id}">${f.label} (${cnt})</button>`;
          })
          .join("")}
        <button class="filter-chip ${state.onlyStarred ? "active" : ""}" data-toggle-star-filter="1">★ 只看已收藏</button>
      </div>

      <div class="prog-list">
        ${list.length ? list.map(renderProgramCard).join("") : `<div class="basic-card"><p>目前篩選條件下沒有符合的程式。</p></div>`}
      </div>
    `;
  }

  function renderSpecialKeysView() {
    const q = state.keySearch.trim().toLowerCase();
    const groups = (window.SPECIAL_KEY_GROUPS || [])
      .map((g) => {
        const items = q
          ? g.items.filter(
              (it) =>
                it.sym.toLowerCase().includes(q) ||
                it.desc.toLowerCase().includes(q) ||
                (it.alt || "").toLowerCase().includes(q) ||
                it.keys.join(" ").toLowerCase().includes(q)
            )
          : g.items;
        return { ...g, items };
      })
      .filter((g) => g.items.length > 0);

    return `
      <div class="section-header">
        <div>
          <h2>⌨️ CASIO fx-50FH II 特殊符號與指令按法大全</h2>
          <p>輸入 Program 必查！所有 <strong>▶</strong> / <strong>◀</strong> 均代表計數機中央圓盤 <strong>REPLAY 左右方向鍵</strong>；輸入 REG 統計變數前必須先將程式模式設為 <code>REG Lin (MODE 5 1)</code></p>
        </div>
      </div>

      <div style="margin-bottom:18px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
        <input type="search" id="specialKeyFilter" class="search-input" style="max-width:440px" value="${escapeHtml(state.keySearch)}" placeholder="快速過濾符號或按鍵（例如：Σxy、FreqOn、DT、◢、⇒、Pol、maxX、nCr）..." />
        <span class="badge badge-amber">💡 提示：按 Prog 再按 ◀ 找 If/For 比按 ▶ 更快！</span>
      </div>

      ${groups
        .map(
          (g) => `
            <div class="key-group-card" id="keygroup-${g.id}">
              <div class="key-group-head">
                <div>
                  <h3>${escapeHtml(g.title)}</h3>
                  <span style="font-size:0.76rem;color:var(--text-muted)">${escapeHtml(g.en)}</span>
                </div>
                <span class="badge badge-${g.color}">${escapeHtml(g.badge)} · ${g.items.length} 項</span>
              </div>
              <div style="overflow-x:auto">
                <table class="key-table">
                  <thead>
                    <tr>
                      <th style="width:94px">符號 / 指令</th>
                      <th style="width:215px">CASIO fx-50FH II 實體按法</th>
                      <th style="width:145px">備註 / 替代按法</th>
                      <th>用途與注意事項</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${g.items
                      .map(
                        (it) => `
                          <tr>
                            <td><span class="sym-pill">${escapeHtml(it.sym)}</span></td>
                            <td>${renderKeycaps(it.keys)}</td>
                            <td style="font-size:0.78rem;color:var(--text-muted);font-weight:600">${escapeHtml(it.alt || "—")}</td>
                            <td style="color:var(--text-secondary)">${escapeHtml(it.desc)}</td>
                          </tr>
                        `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `
        )
        .join("")}
    `;
  }

  /* ---------- 互動式 3×3 矩陣驗算器 ---------- */
  function computeMult() {
    const A = state.matA.map((r) => r.map(parseFrac));
    const B = state.matB.map((r) => r.map(parseFrac));
    const C = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => makeFrac(0n, 1n)));
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        let sum = makeFrac(0n, 1n);
        for (let k = 0; k < 3; k++) sum = fracAdd(sum, fracMul(A[i][k], B[k][j]));
        C[i][j] = sum;
      }
    }
    return { A, B, C };
  }

  function computeInv() {
    const M = state.matInv.map((r) => r.map(parseFrac));
    const a = (i, j) => M[i][j];
    const cof = (r, c) => {
      const rs = [0, 1, 2].filter((x) => x !== r);
      const cs = [0, 1, 2].filter((x) => x !== c);
      const minor = fracSub(fracMul(a(rs[0], cs[0]), a(rs[1], cs[1])), fracMul(a(rs[0], cs[1]), a(rs[1], cs[0])));
      return (r + c) % 2 === 0 ? minor : makeFrac(-minor.n, minor.d);
    };
    const det = fracAdd(
      fracAdd(fracMul(a(0, 0), cof(0, 0)), fracMul(a(0, 1), cof(0, 1))),
      fracMul(a(0, 2), cof(0, 2))
    );
    // adj(A) = cofactor^T
    const adj = Array.from({ length: 3 }, (_, i) => Array.from({ length: 3 }, (_, j) => cof(j, i)));
    const inv = det.n === 0n ? null : adj.map((row) => row.map((v) => fracDiv(v, det)));
    return { M, det, adj, inv };
  }

  function renderSimulatorView() {
    const isMult = state.simTab === "mult";
    let bodyHtml = "";

    if (isMult) {
      const { A, B, C } = computeMult();
      const flatA = A.flat().map(fracStr).join(" → ");
      const colB = [0, 1, 2].map((c) => [0, 1, 2].map((r) => fracStr(B[r][c])).join(", "));
      const colC = [0, 1, 2].map((c) => [0, 1, 2].map((r) => fracStr(C[r][c])).join(" → "));

      bodyHtml = `
        <div class="sim-controls">
          <button class="btn-sm" data-sim-preset="mult-webcal">載入 WebCal 經典例題</button>
          <button class="btn-sm" data-sim-preset="mult-random">🎲 隨機整數矩陣</button>
          <button class="btn-sm" data-sim-preset="mult-identity">設 B 為單位矩陣 I</button>
        </div>
        <div class="mat-workspace">
          <div class="mat-box">
            <div class="mat-box-label">矩陣 A (3×3)（支援整數／分數如 1/2）</div>
            <div class="mat-grid-3">
              ${[0, 1, 2]
                .map((r) =>
                  [0, 1, 2]
                    .map(
                      (c) => `<input class="mat-input" data-mat="A" data-r="${r}" data-c="${c}" value="${escapeHtml(state.matA[r][c])}" aria-label="A(${r + 1},${c + 1})" />`
                    )
                    .join("")
                )
                .join("")}
            </div>
          </div>
          <div class="mat-op">×</div>
          <div class="mat-box">
            <div class="mat-box-label">矩陣 B (3×3)</div>
            <div class="mat-grid-3">
              ${[0, 1, 2]
                .map((r) =>
                  [0, 1, 2]
                    .map(
                      (c) => `<input class="mat-input" data-mat="B" data-r="${r}" data-c="${c}" value="${escapeHtml(state.matB[r][c])}" aria-label="B(${r + 1},${c + 1})" />`
                    )
                    .join("")
                )
                .join("")}
            </div>
          </div>
          <div class="mat-op">=</div>
          <div class="mat-box">
            <div class="mat-box-label" style="color:var(--teal)">精確結果 A × B</div>
            <div class="mat-result-grid">
              ${C.flat().map((v) => `<div class="mat-out-cell">${escapeHtml(fracStr(v))}</div>`).join("")}
            </div>
          </div>
        </div>

        <div class="exe-trace">
          <h4>📟 CASIO fx-50FH II 實機輸入與輸出核對步驟（適用於 125B 獨立版 / 200B 二合一模式 0 / 269B 四合一模式 0）</h4>
          <div>1. 若使用二合一／四合一版，先輸入模式 <span class="exe-seq-pill">0 EXE</span></div>
          <div>2. 橫行輸入矩陣 A： <span class="exe-seq-pill">${escapeHtml(flatA)}</span></div>
          <div>3. 輸入 B 第 1 欄（直行！）<span class="exe-seq-pill">${escapeHtml(colB[0])}</span> ➔ 計數機應依序顯示：<span class="exe-seq-pill" style="color:#6ee7b7">${escapeHtml(colC[0])}</span></div>
          <div>4. 按 EXE 輸入 B 第 2 欄 <span class="exe-seq-pill">${escapeHtml(colB[1])}</span> ➔ 計數機應依序顯示：<span class="exe-seq-pill" style="color:#6ee7b7">${escapeHtml(colC[1])}</span></div>
          <div>5. 按 EXE 輸入 B 第 3 欄 <span class="exe-seq-pill">${escapeHtml(colB[2])}</span> ➔ 計數機應依序顯示：<span class="exe-seq-pill" style="color:#6ee7b7">${escapeHtml(colC[2])}</span></div>
          <div>6. 全部核對無誤即代表你的 3×3 矩陣乘法 Program 100% 正確！按 <span class="exe-seq-pill">AC</span> 結束。</div>
        </div>
      `;
    } else {
      const { M, det, adj, inv } = computeInv();
      const flatM = M.flat().map(fracStr).join(" → ");
      const adjRowSeq = adj.flat().map(fracStr).join(" → ");
      const invRowSeq = inv ? inv.flat().map(fracStr).join(" → ") : "矩陣為奇異矩陣 (det = 0)，逆矩陣不存在！";
      const invCols = inv ? [0, 1, 2].map((c) => [0, 1, 2].map((r) => fracStr(inv[r][c])).join(" → ")) : null;

      bodyHtml = `
        <div class="sim-controls">
          <button class="btn-sm" data-sim-preset="inv-webcal">載入 WebCal 經典例題 (det=40)</button>
          <button class="btn-sm" data-sim-preset="inv-random">🎲 隨機可逆 3×3 矩陣</button>
          <button class="btn-sm" data-sim-preset="inv-singular">測試奇異矩陣 (det=0)</button>
        </div>

        <div class="mat-workspace">
          <div class="mat-box">
            <div class="mat-box-label">輸入矩陣 A (3×3)</div>
            <div class="mat-grid-3">
              ${[0, 1, 2]
                .map((r) =>
                  [0, 1, 2]
                    .map(
                      (c) => `<input class="mat-input" data-mat="INV" data-r="${r}" data-c="${c}" value="${escapeHtml(state.matInv[r][c])}" aria-label="InvA(${r + 1},${c + 1})" />`
                    )
                    .join("")
                )
                .join("")}
            </div>
          </div>

          <div class="mat-box">
            <div class="mat-box-label">行列式 det(A)</div>
            <div style="font-family:var(--font-mono);font-size:1.75rem;font-weight:900;text-align:center;padding:24px 18px;color:${det.n === 0n ? "var(--crimson)" : "var(--indigo)"}">
              ${escapeHtml(fracStr(det))}
            </div>
            <div style="font-size:0.74rem;text-align:center;color:var(--text-muted)">${det.n === 0n ? "奇異矩陣（不可逆）" : "非奇異矩陣（可逆 ✓）"}</div>
          </div>

          <div class="mat-box">
            <div class="mat-box-label" style="color:var(--amber)">伴隨矩陣 adj(A)</div>
            <div class="mat-result-grid">
              ${adj.flat().map((v) => `<div class="mat-out-cell" style="background:var(--amber-soft);border-color:var(--amber-border);color:var(--amber)">${escapeHtml(fracStr(v))}</div>`).join("")}
            </div>
          </div>

          <div class="mat-box">
            <div class="mat-box-label" style="color:var(--teal)">精確分數逆矩陣 A⁻¹</div>
            ${
              inv
                ? `<div class="mat-result-grid">
                    ${inv.flat().map((v) => `<div class="mat-out-cell">${escapeHtml(fracStr(v))}</div>`).join("")}
                  </div>`
                : `<div style="padding:26px 14px;color:var(--crimson);font-weight:800;font-size:0.86rem;text-align:center">det(A) = 0<br/>計數機將會顯示 Math ERROR</div>`
            }
          </div>
        </div>

        <div class="exe-trace">
          <h4>📟 CASIO fx-50FH II 實機輸出核對步驟</h4>
          <div>1. 橫行輸入 A： <span class="exe-seq-pill">${escapeHtml(flatM)}</span></div>
          <div>2. 首先顯示行列式 det(A) = <span class="exe-seq-pill" style="color:#fde68a">${escapeHtml(fracStr(det))}</span></div>
          <div>3. <strong>【200B 二合一版（模式 1）或 118B 伴隨版】</strong> 續按 EXE 應逐行輸出 adj(A)：<br/>
            <span class="exe-seq-pill" style="color:#fde68a">${escapeHtml(adjRowSeq)}</span>
          </div>
          <div>4. <strong>【148B 分數直出逆矩陣版 (Abjoint_3)】</strong> 出現 D? 直接按 EXE，應逐行輸出 A⁻¹：<br/>
            <span class="exe-seq-pill" style="color:#6ee7b7">${escapeHtml(invRowSeq)}</span>
          </div>
          ${
            invCols
              ? `<div>5. <strong>【269B 四合一版（模式 1）】</strong> 輸入 (1,0,0) / (0,1,0) / (0,0,1) 應逐欄輸出 A⁻¹：<br/>
                  第 1 欄：<span class="exe-seq-pill" style="color:#6ee7b7">${escapeHtml(invCols[0])}</span>
                  第 2 欄：<span class="exe-seq-pill" style="color:#6ee7b7">${escapeHtml(invCols[1])}</span>
                  第 3 欄：<span class="exe-seq-pill" style="color:#6ee7b7">${escapeHtml(invCols[2])}</span>
                </div>`
              : ""
          }
        </div>
      `;
    }

    return `
      <div class="section-header">
        <div>
          <h2>🧮 3×3 矩陣乘法 &amp; 逆矩陣實機驗算器</h2>
          <p>剛將 3×3 矩陣 Program 輸入到你的 CASIO fx-50FH II？在這裡輸入任意 3×3 矩陣（支援分數與負數），即時核對計數機每個 [EXE] 輸出的精確結果，100% 杜絕打錯碼！</p>
        </div>
      </div>

      <div class="sim-card">
        <div class="sim-tabs">
          <button class="sim-tab-btn ${isMult ? "active" : ""}" data-sim-tab="mult">✖️ 3×3 矩陣乘法驗算 (A × B)</button>
          <button class="sim-tab-btn ${!isMult ? "active" : ""}" data-sim-tab="inv">🔄 3×3 逆矩陣 / 伴隨矩陣 / 行列式驗算 (A⁻¹)</button>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  /* ---------- 4 槽位 680 Bytes 裝機規劃器 ---------- */
  function renderPlannerView() {
    const { usedBytes, filledCount, pct, over } = getSlotStats();

    return `
      <div class="section-header">
        <div>
          <h2>💾 CASIO fx-50FH II 4 槽位 · 680 Bytes 裝機規劃器</h2>
          <p>fx-50FH II 共有 4 個程式位置（Prog 1–4），共享 680 Bytes 總記憶體。在這裡自由配置你的考場組合，或一鍵套用 HKDSE 推薦配裝！</p>
        </div>
        <button class="btn-sm" id="clearAllSlotsBtn">🗑️ 清空全部 4 槽</button>
      </div>

      <div class="planner-bar-card">
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px">
          <strong style="font-size:1.05rem">目前已配置：${filledCount} / 4 個槽位</strong>
          <span style="font-family:var(--font-mono);font-size:1.15rem;font-weight:900;color:${over ? "var(--crimson)" : "var(--indigo)"}">
            ${usedBytes} / 680 Bytes（${over ? `超載 ${usedBytes - 680} B ⚠️` : `尚餘 ${680 - usedBytes} B ✓`}）
          </span>
        </div>
        <div class="big-cap-track">
          <div class="big-cap-fill ${over ? "over" : ""}" style="width:${pct}%"></div>
        </div>
        <div style="font-size:0.8rem;color:var(--text-muted)">
          提示：各程式之間切換模式（如 Prog 1 用 REG Lin、Prog 2 用 COMP）完全互不衝突，計數機會自動為每個槽位記住專屬模式！
        </div>
      </div>

      <div class="slots-grid">
        ${[1, 2, 3, 4]
          .map((s) => {
            const pid = state.slots[s];
            const prog = pid ? PROGRAM_BY_ID[pid] : null;
            return `
              <div class="slot-card ${prog ? "filled" : ""}">
                <div class="slot-head">
                  <span class="slot-num">Prog ${s}</span>
                  ${prog ? `<span class="badge badge-mono">${prog.bytes} Bytes · ${escapeHtml(prog.mode)}</span>` : `<span class="badge badge-mono">空槽位</span>`}
                </div>
                <select class="slot-select" style="width:100%;padding:8px 10px;font-size:0.83rem" data-planner-slot="${s}">
                  <option value="">-- 選擇要裝入 Prog ${s} 的程式 --</option>
                  <optgroup label="🔥 延伸部分：3×3 矩陣與 M2/M1">
                    ${(window.EXTENDED_PROGRAMS || [])
                      .map((p) => `<option value="${p.id}" ${pid === p.id ? "selected" : ""}>[${p.bytes}B | ${p.mode}] ${escapeHtml(p.title)}</option>`)
                      .join("")}
                  </optgroup>
                  <optgroup label="📐 數學必修部分 (Core)">
                    ${(window.COMPULSORY_PROGRAMS || [])
                      .map((p) => `<option value="${p.id}" ${pid === p.id ? "selected" : ""}>[${p.bytes}B | ${p.mode}] ${escapeHtml(p.title)}</option>`)
                      .join("")}
                  </optgroup>
                </select>
                ${
                  prog
                    ? `<p style="margin:4px 0 6px;font-size:0.82rem;color:var(--text-secondary)">${escapeHtml(prog.summary)}</p>
                       <div style="display:flex;gap:8px;flex-wrap:wrap">
                         <button class="btn-sm" data-jump-prog="${prog.id}">查看程式碼與逐鍵網格 →</button>
                         <button class="btn-sm" data-copy-code="${escapeHtml(prog.code)}">📋 複製代碼</button>
                       </div>`
                    : `<p style="margin:4px 0;font-size:0.82rem;color:var(--text-muted)">從上方下拉選單挑選程式，或於下方套用一鍵配裝方案。</p>`
                }
              </div>
            `;
          })
          .join("")}
      </div>

      <div class="section-header">
        <div>
          <h2>🎯 HKDSE 考場推薦一鍵配裝方案</h2>
          <p>按你的選修組合（M2 矩陣 / 必修 Core / M1 統計）一鍵填入 4 個槽位，全部精算低於 680 Bytes！</p>
        </div>
      </div>

      <div class="preset-grid">
        ${(window.CALC_META.presets || [])
          .map((pr) => {
            const totalB = pr.programIds.reduce((acc, id) => acc + (PROGRAM_BY_ID[id]?.bytes || 0), 0);
            return `
              <div class="preset-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <span class="badge badge-violet">${escapeHtml(pr.badge)}</span>
                  <span class="badge badge-mono">總計 ${totalB} / 680 B</span>
                </div>
                <h4>${escapeHtml(pr.name)}</h4>
                <p>${escapeHtml(pr.desc)}</p>
                <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.5">
                  ${pr.programIds.map((id, idx) => `<div><strong>Prog ${idx + 1}:</strong> ${escapeHtml(PROGRAM_BY_ID[id]?.title || id)} (${PROGRAM_BY_ID[id]?.bytes || 0}B)</div>`).join("")}
                </div>
                <button class="btn-sm" style="margin-top:6px;background:var(--violet);color:#fff;border-color:var(--violet);justify-content:center" data-apply-preset="${pr.id}">⚡ 一鍵套用此 4 槽方案</button>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  /* ---------- 側欄導航渲染 ---------- */
  function renderSidebar() {
    const nav = document.getElementById("sidebarNav");
    if (!nav) return;
    let html = "";

    if (state.view === "extended") {
      const groups = [
        { key: "matrix3x3", title: "⭐ 3×3 矩陣核心" },
        { key: "matrix2x2", title: "2×2 矩陣與冪次" },
        { key: "m2-linear", title: "聯立三元與向量積" },
        { key: "m1-m2-calc", title: "二項式與微積分" },
        { key: "m1-stats", title: "M1 概率分佈" }
      ];
      groups.forEach((g) => {
        const items = (window.EXTENDED_PROGRAMS || []).filter((p) => p.category === g.key);
        if (!items.length) return;
        html += `<div class="side-group-title">${g.title}</div>`;
        items.forEach((p) => {
          const sl = findSlotForProgram(p.id);
          html += `
            <button class="side-item" data-jump-prog="${p.id}">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(p.title.replace(/（.*?）/g, ""))}</span>
              <span style="display:flex;gap:4px;align-items:center">
                ${sl ? `<span class="side-slot-chip">P${sl}</span>` : ""}
                <span class="side-item-bytes">${p.bytes}B</span>
              </span>
            </button>`;
        });
      });
    } else if (state.view === "compulsory") {
      const groups = [
        { key: "equations", title: "方程與多項式" },
        { key: "circles-centres", title: "四心・圓方程・坐標" },
        { key: "trig", title: "三角學與面積" },
        { key: "seq-num", title: "數列・變分・數論" }
      ];
      groups.forEach((g) => {
        const items = (window.COMPULSORY_PROGRAMS || []).filter((p) => p.category === g.key);
        if (!items.length) return;
        html += `<div class="side-group-title">${g.title}</div>`;
        items.forEach((p) => {
          const sl = findSlotForProgram(p.id);
          html += `
            <button class="side-item" data-jump-prog="${p.id}">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(p.title.replace(/（.*?）/g, ""))}</span>
              <span style="display:flex;gap:4px;align-items:center">
                ${sl ? `<span class="side-slot-chip">P${sl}</span>` : ""}
                <span class="side-item-bytes">${p.bytes}B</span>
              </span>
            </button>`;
        });
      });
    } else if (state.view === "specialkeys") {
      html += `<div class="side-group-title">符號分類快速跳轉</div>`;
      (window.SPECIAL_KEY_GROUPS || []).forEach((g) => {
        html += `<button class="side-item" data-scroll-id="keygroup-${g.id}"><span>${escapeHtml(g.title.split("（")[0])}</span><span class="side-item-bytes">${g.items.length}</span></button>`;
      });
    } else {
      html += `<div class="side-group-title">🔥 3×3 矩陣必裝直達</div>`;
      (window.EXTENDED_PROGRAMS || [])
        .filter((p) => p.category === "matrix3x3")
        .forEach((p) => {
          html += `<button class="side-item" data-jump-prog="${p.id}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(p.title.replace(/（.*?）/g, ""))}</span><span class="side-item-bytes">${p.bytes}B</span></button>`;
        });
      html += `<div class="side-group-title">📐 必修高頻精選</div>`;
      ["comp-quad-sim2", "comp-four-centre-circle", "comp-circle-line-1", "comp-sin-cos-area", "comp-cubic", "comp-as-gs"].forEach((id) => {
        const p = PROGRAM_BY_ID[id];
        if (p) {
          html += `<button class="side-item" data-jump-prog="${p.id}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(p.title.replace(/（.*?）/g, ""))}</span><span class="side-item-bytes">${p.bytes}B</span></button>`;
        }
      });
      html += `<div class="side-group-title">實用互動工具</div>`;
      html += `<button class="side-item" data-goto-view="specialkeys"><span>⌨️ 特殊符號按法大全</span></button>`;
      html += `<button class="side-item" data-goto-view="simulator"><span>🧮 3×3 矩陣驗算器</span></button>`;
      html += `<button class="side-item" data-goto-view="planner"><span>💾 4 槽位 680B 規劃器</span></button>`;
    }

    nav.innerHTML = html;
  }

  /* ---------- 主渲染入口 ---------- */
  function render() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
    const main = document.getElementById("mainContent");
    if (!main) return;

    if (state.view === "overview") main.innerHTML = renderOverview();
    else if (state.view === "extended") main.innerHTML = renderExtendedView();
    else if (state.view === "compulsory") main.innerHTML = renderCompulsoryView();
    else if (state.view === "specialkeys") main.innerHTML = renderSpecialKeysView();
    else if (state.view === "simulator") main.innerHTML = renderSimulatorView();
    else if (state.view === "planner") main.innerHTML = renderPlannerView();

    renderSidebar();
    updateCapacityWidgets();
  }

  function switchView(view, scrollTop = true) {
    state.view = view;
    render();
    closeMobileSidebar();
    if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToProgram(progId) {
    const p = PROGRAM_BY_ID[progId];
    if (!p) return;
    state.onlyStarred = false;
    if (p.part === "extended") {
      state.view = "extended";
      state.extFilter = "all";
    } else {
      state.view = "compulsory";
      state.compFilter = "all";
    }
    render();
    closeMobileSidebar();
    requestAnimationFrame(() => {
      const el = document.getElementById("prog-" + progId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        el.style.outline = "3px solid var(--indigo)";
        setTimeout(() => { el.style.outline = ""; }, 1600);
      }
    });
  }

  /* ---------- 全局即時搜尋 ---------- */
  function handleGlobalSearch(query) {
    const box = document.getElementById("searchResults");
    const q = query.trim().toLowerCase();
    if (!q) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }

    const progHits = ALL_PROGRAMS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.en.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.mode.toLowerCase().includes(q)
    ).slice(0, 8);

    const keyHits = [];
    (window.SPECIAL_KEY_GROUPS || []).forEach((g) => {
      g.items.forEach((it) => {
        if (it.sym.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || it.keys.join(" ").toLowerCase().includes(q)) {
          keyHits.push({ ...it, groupTitle: g.title });
        }
      });
    });

    if (!progHits.length && !keyHits.length) {
      box.innerHTML = `<div style="padding:12px;font-size:0.84rem;color:var(--text-muted)">找不到與「${escapeHtml(query)}」相關的程式或符號</div>`;
      box.hidden = false;
      return;
    }

    let html = "";
    keyHits.slice(0, 5).forEach((k) => {
      html += `
        <button class="search-item" data-search-sym="${escapeHtml(k.sym)}">
          <div>
            <div class="search-item-title">⌨️ 符號 <code>${escapeHtml(k.sym)}</code> → ${escapeHtml(k.keys.join(" "))}</div>
            <div class="search-item-sub">${escapeHtml(k.desc)}</div>
          </div>
          <span class="search-item-tag">按鍵指引</span>
        </button>`;
    });
    progHits.forEach((p) => {
      html += `
        <button class="search-item" data-search-prog="${p.id}">
          <div>
            <div class="search-item-title">${escapeHtml(p.title)}</div>
            <div class="search-item-sub">${p.bytes}B · ${escapeHtml(p.mode)} · ${escapeHtml(p.summary.slice(0, 48))}...</div>
          </div>
          <span class="search-item-tag">${p.part === "extended" ? "延伸/矩陣" : "必修"}</span>
        </button>`;
    });
    box.innerHTML = html;
    box.hidden = false;
  }

  /* ---------- 手機側欄開關 ---------- */
  function closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebarBackdrop")?.classList.remove("open");
  }

  /* ---------- 事件委派 ---------- */
  document.addEventListener("click", (e) => {
    const target = e.target;

    // 符號點擊 → 彈出按法視窗
    const symEl = target.closest("[data-sym]");
    if (symEl) {
      showKeyPopover(symEl.dataset.sym);
      return;
    }

    // 關閉符號視窗
    if (target.closest("#kpClose")) {
      document.getElementById("keyPopover").hidden = true;
      return;
    }

    // 分頁按鈕
    const tabBtn = target.closest(".tab-btn");
    if (tabBtn && tabBtn.dataset.view) {
      switchView(tabBtn.dataset.view);
      return;
    }

    // 快捷跳轉分頁
    const gotoBtn = target.closest("[data-goto-view]");
    if (gotoBtn) {
      switchView(gotoBtn.dataset.gotoView);
      return;
    }

    // 跳至特定程式
    const jumpBtn = target.closest("[data-jump-prog]");
    if (jumpBtn) {
      jumpToProgram(jumpBtn.dataset.jumpProg);
      return;
    }

    // 側欄捲動 ID
    const scrollBtn = target.closest("[data-scroll-id]");
    if (scrollBtn) {
      const el = document.getElementById(scrollBtn.dataset.scrollId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      closeMobileSidebar();
      return;
    }

    // 篩選按鈕
    const extF = target.closest("[data-ext-filter]");
    if (extF) {
      state.extFilter = extF.dataset.extFilter;
      render();
      return;
    }
    const compF = target.closest("[data-comp-filter]");
    if (compF) {
      state.compFilter = compF.dataset.compFilter;
      render();
      return;
    }
    if (target.closest("[data-toggle-star-filter]")) {
      state.onlyStarred = !state.onlyStarred;
      render();
      return;
    }

    // 收藏切換
    const starBtn = target.closest("[data-star-prog]");
    if (starBtn) {
      const id = starBtn.dataset.starProg;
      if (state.stars[id]) delete state.stars[id];
      else state.stars[id] = true;
      saveJSON(LS_STARS, state.stars);
      render();
      showToast(state.stars[id] ? "★ 已加入重點收藏" : "已取消收藏");
      return;
    }

    // 程式碼檢視模式切換（完整 vs 逐鍵網格）
    const cmBtn = target.closest("[data-code-mode]");
    if (cmBtn) {
      state.codeViewMode[cmBtn.dataset.codeMode] = cmBtn.dataset.mode;
      render();
      return;
    }

    // 重設逐鍵勾選
    const resetGridBtn = target.closest("[data-reset-grid]");
    if (resetGridBtn) {
      delete state.typedRows[resetGridBtn.dataset.resetGrid];
      saveJSON(LS_TYPED, state.typedRows);
      render();
      showToast("已重設此程式的逐鍵核對勾選");
      return;
    }

    // 一鍵複製程式碼
    const copyBtn = target.closest("[data-copy-code]");
    if (copyBtn) {
      const txt = copyBtn.dataset.copyCode;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast("✓ 已複製程式碼到剪貼簿！")).catch(() => showToast("請手動複製程式碼"));
      } else {
        const ta = document.createElement("textarea");
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("✓ 已複製程式碼到剪貼簿！");
      }
      return;
    }

    // 驗算器分頁與範例按鈕
    const simTab = target.closest("[data-sim-tab]");
    if (simTab) {
      state.simTab = simTab.dataset.simTab;
      render();
      return;
    }
    const simPre = target.closest("[data-sim-preset]");
    if (simPre) {
      const p = simPre.dataset.simPreset;
      const randInt = () => String(Math.floor(Math.random() * 11) - 5);
      if (p === "mult-webcal") {
        state.matA = [["1", "2", "3"], ["3", "2", "1"], ["4", "5", "6"]];
        state.matB = [["1", "2", "1"], ["3", "1", "3"], ["2", "1", "3"]];
      } else if (p === "mult-random") {
        state.matA = Array.from({ length: 3 }, () => Array.from({ length: 3 }, randInt));
        state.matB = Array.from({ length: 3 }, () => Array.from({ length: 3 }, randInt));
      } else if (p === "mult-identity") {
        state.matB = [["1", "0", "0"], ["0", "1", "0"], ["0", "0", "1"]];
      } else if (p === "inv-webcal") {
        state.matInv = [["2", "1", "3"], ["7", "4", "6"], ["8", "9", "7"]];
      } else if (p === "inv-random") {
        // 產生非奇異隨機整數矩陣
        for (let tries = 0; tries < 20; tries++) {
          state.matInv = Array.from({ length: 3 }, () => Array.from({ length: 3 }, randInt));
          if (computeInv().det.n !== 0n) break;
        }
      } else if (p === "inv-singular") {
        state.matInv = [["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"]];
      }
      render();
      return;
    }

    // 套用 4 槽位預設方案
    const presetBtn = target.closest("[data-apply-preset]");
    if (presetBtn) {
      const pr = (window.CALC_META.presets || []).find((x) => x.id === presetBtn.dataset.applyPreset);
      if (pr) {
        state.slots = {};
        pr.programIds.forEach((pid, idx) => { state.slots[idx + 1] = pid; });
        saveJSON(LS_SLOTS, state.slots);
        render();
        showToast(`✓ 已套用「${pr.name}」！`);
      }
      return;
    }

    if (target.closest("#clearAllSlotsBtn")) {
      state.slots = {};
      saveJSON(LS_SLOTS, state.slots);
      render();
      showToast("已清空全部 4 個槽位");
      return;
    }

    // 搜尋結果點擊
    const sp = target.closest("[data-search-prog]");
    if (sp) {
      document.getElementById("searchResults").hidden = true;
      document.getElementById("globalSearch").value = "";
      jumpToProgram(sp.dataset.searchProg);
      return;
    }
    const ss = target.closest("[data-search-sym]");
    if (ss) {
      const sym = ss.dataset.searchSym;
      document.getElementById("searchResults").hidden = true;
      document.getElementById("globalSearch").value = "";
      showKeyPopover(sym);
      return;
    }

    // 點擊空白處關閉搜尋框
    if (!target.closest("#searchWrap")) {
      const sr = document.getElementById("searchResults");
      if (sr) sr.hidden = true;
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    // 卡片槽位指派
    if (t.matches("[data-assign-prog]")) {
      assignProgramToSlot(t.dataset.assignProg, Number(t.value));
      render();
      return;
    }
    // 規劃器槽位更改
    if (t.matches("[data-planner-slot]")) {
      const slotNum = Number(t.dataset.plannerSlot);
      const pid = t.value;
      if (pid) assignProgramToSlot(pid, slotNum);
      else {
        delete state.slots[slotNum];
        saveJSON(LS_SLOTS, state.slots);
      }
      render();
      return;
    }
    // 逐鍵網格勾選
    if (t.matches("[data-grid-prog]")) {
      const pid = t.dataset.gridProg;
      const row = t.dataset.gridRow;
      state.typedRows[pid] = state.typedRows[pid] || {};
      if (t.checked) state.typedRows[pid][row] = true;
      else delete state.typedRows[pid][row];
      saveJSON(LS_TYPED, state.typedRows);
      render();
      return;
    }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "globalSearch") {
      handleGlobalSearch(t.value);
      return;
    }
    if (t.id === "specialKeyFilter") {
      state.keySearch = t.value;
      const pos = t.selectionStart;
      render();
      const inp = document.getElementById("specialKeyFilter");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      return;
    }
    if (t.matches(".mat-input")) {
      const which = t.dataset.mat;
      const r = Number(t.dataset.r);
      const c = Number(t.dataset.c);
      if (which === "A") state.matA[r][c] = t.value;
      else if (which === "B") state.matB[r][c] = t.value;
      else if (which === "INV") state.matInv[r][c] = t.value;
      // 保留焦點並重算結果
      const activeAttr = `[data-mat="${which}"][data-r="${r}"][data-c="${c}"]`;
      const selStart = t.selectionStart;
      render();
      const nextEl = document.querySelector(activeAttr);
      if (nextEl) {
        nextEl.focus();
        try { nextEl.setSelectionRange(selStart, selStart); } catch (err) {}
      }
    }
  });

  /* ---------- 頂部控制與快捷鍵初始化 ---------- */
  function init() {
    // Theme
    const savedTheme = localStorage.getItem(LS_THEME);
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem(LS_THEME, next); } catch (e) {}
    });

    document.getElementById("printBtn")?.addEventListener("click", () => window.print());
    document.getElementById("quickPlannerBtn")?.addEventListener("click", () => switchView("planner"));
    document.getElementById("brandLink")?.addEventListener("click", (e) => { e.preventDefault(); switchView("overview"); });

    document.getElementById("sideFilterStarBtn")?.addEventListener("click", () => {
      state.onlyStarred = true;
      if (state.view !== "extended" && state.view !== "compulsory") state.view = "extended";
      render();
      closeMobileSidebar();
    });

    // Mobile drawer
    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      document.getElementById("sidebar")?.classList.toggle("open");
      document.getElementById("sidebarBackdrop")?.classList.toggle("open");
    });
    document.getElementById("sidebarBackdrop")?.addEventListener("click", closeMobileSidebar);

    // Back to top
    const btt = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
      if (btt) btt.classList.toggle("show", window.scrollY > 360);
    }, { passive: true });
    btt?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Keyboard shortcuts: `/` focus search, `Escape` close popover/search
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
        e.preventDefault();
        document.getElementById("globalSearch")?.focus();
      } else if (e.key === "Escape") {
        document.getElementById("keyPopover").hidden = true;
        document.getElementById("searchResults").hidden = true;
        closeMobileSidebar();
      }
    });

    // Hash deep-link support (#extended, #compulsory, #specialkeys, #simulator, #planner)
    const h = (location.hash || "").replace(/^#/, "");
    if (["overview", "extended", "compulsory", "specialkeys", "simulator", "planner"].includes(h)) {
      state.view = h;
    }

    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
