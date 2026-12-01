/* ==========================================================================
   HKDSE 數學必修部分（Mathematics Compulsory Part）CASIO fx-50FH II Program 大全
   收錄 WebCal (webcal.freetzi.com) 與 GJ Maths (gjmaths.hk) 經典驗證程式碼
   ========================================================================== */

window.COMPULSORY_PROGRAMS = [
  /* ---------- 1. 方程與多項式 (Equations & Polynomials) ---------- */
  {
    id: "comp-quad-std",
    category: "equations",
    part: "compulsory",
    featured: true,
    mustHave: true,
    badge: "必修首選 · 42 Bytes",
    title: "一元二次方程（標準複數版 ＋ 頂點座標）",
    en: "Quadratic Equation (Complex Roots + Vertex)",
    bytes: 42,
    mode: "CMPLX (或 COMP)",
    modeKeys: "MODE → 2 (複數) 或 1 (實數)",
    memories: "A, B, C, M",
    summary: "最短最強！輸入 ax²+bx+c=0，直接以最簡分數輸出兩根（選 CMPLX 模式更可計複數根），並自動把拋物線頂點 (h, k) 儲存在記憶 C 及 M 中！",
    specialNotes: [
      "如要計算複數根，建立程式時請選 [2] CMPLX 模式；結果右上角顯示 R⇔I 時按 [SHIFT][EXE] 查看虛部。",
      "執行完成後：按 [RCL][C] 得頂點 x 坐標（對稱軸），按 [RCL][M] 得頂點 y 坐標（極大／極小值）！",
      "按 [RCL][A] 與 [RCL][B] 分別可重看兩根（如不需存根可刪去 `→A` 及 `→B` 減至 38 bytes）。"
    ],
    code: "?→A: ?→B: ?→M: -B┘(2A→C: AC² M-: C + √(-M┘A→A◢ 2C - Ans→B",
    usage: [
      {
        title: "例題 1：因式分解與實根 x² - 7x + 12 = 0",
        problem: "求根及頂點座標",
        steps: [
          "按 [Prog] 輸入：1 [EXE] -7 [EXE] 12 [EXE]",
          "顯示第一根 4 → [EXE] → 顯示第二根 3（即 (x-4)(x-3) = 0）",
          "按 [RCL][C] 顯示 7/2，按 [RCL][M] 顯示 -1/4，即頂點為 (7/2, -1/4)！"
        ]
      },
      {
        title: "例題 2：複數根 x² + 6x + 25 = 0（需在 CMPLX 模式建立）",
        problem: "求複數解",
        steps: [
          "按 [Prog] 輸入：1 [EXE] 6 [EXE] 25 [EXE] → 顯示實部 -3，按 [SHIFT][EXE] 顯示虛部 4i",
          "按 [EXE] → 顯示 -3，按 [SHIFT][EXE] 顯示 -4i，即 x = -3 ± 4i。"
        ]
      }
    ],
    source: "WebCal (quadratic1.htm)"
  },
  {
    id: "comp-quad-surd",
    category: "equations",
    part: "compulsory",
    badge: "根式輸出 · 80 Bytes",
    title: "一元二次方程（根式準確版 ＋ 頂點 ＋ 判別式）",
    en: "Quadratic Equation (Exact Surd Form + Vertex)",
    bytes: 80,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, M",
    summary: "當答案為無理數（如 4 ± √13）時，不只給小數，還可直接化簡輸出準確根式形式 p ± q√r！Paper 1 要求「答案以根式表示」的終極驗算器。",
    specialNotes: [
      "須在 COMP 模式建立；`Sci` 按 [SHIFT][MODE][▶][2]；`Rnd(` 按 [SHIFT][0]；`Norm` 按 [SHIFT][MODE][▶][3]。",
      "若方程根已是整數或分數，顯示完兩根後可直接按 [AC] 結束，毋須等根式化簡。"
    ],
    code: "?→A: ?→B: ?→M: -B┘(2A→B◢ AB² M-: -4AM→C: M M-◢ B + √(-Ans┘A◢ 2B - Ans◢ B◢ π: Sci 8: While Ans ≠ Rnd(Ans M+: √(C ÷ M: WhileEnd: Norm 1: Ans┘(2A◢ M",
    usage: [
      {
        title: "例題：以根式解 x² - 8x + 3 = 0",
        problem: "求頂點、小數根與準確根式解",
        steps: [
          "按 [Prog] 輸入：1 [EXE] -8 [EXE] 3 [EXE]",
          "依序顯示：頂點 x = 4 → 頂點 y = -13 → 小數根 7.60555 → 小數根 0.39445",
          "繼續按 [EXE] 顯示根式三組數：4（有理部）→ 1（根號外係數）→ 13（根號內數值），即 x = 4 ± √13！"
        ]
      }
    ],
    source: "WebCal (quadratic3.htm)"
  },
  {
    id: "comp-quad-sim2",
    category: "equations",
    part: "compulsory",
    featured: true,
    mustHave: true,
    badge: "⭐ 省位神技 · 二合一 89B",
    title: "一元二次方程 ＋ 聯立二元一次方程（合體版）",
    en: "Quadratic + Simultaneous 2-Unknown Linear Equations (2-in-1)",
    bytes: 89,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y, M",
    summary: "DSE 考生最高人氣省槽組合！把最常用的「一元二次方程（含判別式 Δ）」與「聯立二元一次方程」合而為一，只佔 1 個槽位與 89 bytes！",
    specialNotes: [
      "若用來解一元二次方程 ax²+bx+c=0：輸入完 a, b, c 後即會顯示 Δ 與兩根，看完後按 [AC] 即可退出！",
      "若用來解聯立二元一次方程 a₁x+b₁y=c₁ 與 a₂x+b₂y=c₂：輸入完首組 3 個係數後，忽略顯示結果繼續輸入第 2 組 3 個係數即出 x, y！",
      "注意：第一個輸入係數不可為 0；如 Δ < 0 表示無實根，切勿再往下按。"
    ],
    code: "?→A: ?→B: ?→C: B² - 4AC→D: (√(Abs(Ans)) - B)┘(2A→X: -B┘A - Ans→Y: ?→D: ?→X: ?→Y: AX - DB→M: (CX - YB)┘M→X◢ (AY - DC)┘M→Y",
    usage: [
      {
        title: "例題 1：解一元二次方程 x² - 7x + 12 = 0",
        problem: "求 Δ 及兩根",
        steps: [
          "按 [Prog] 輸入：1 [EXE] -7 [EXE] 12 [EXE]",
          "螢幕顯示 `D?` 數值為 1（判別式 Δ = 1），按 [EXE] 顯示 `X?` = 4，再按 [EXE] 顯示 `Y?` = 3，按 [AC] 結束！"
        ]
      },
      {
        title: "例題 2：解聯立二元一次方程 x + y = 7 及 x - y = 1",
        problem: "求 x 及 y",
        steps: [
          "按 [Prog] 連續輸入 6 個係數：1 [EXE] 1 [EXE] 7 [EXE]（跳過提示直接輸下一組）1 [EXE] -1 [EXE] 1 [EXE]",
          "顯示 x = 4 → [EXE] → 顯示 y = 3！（按 RCL M 可查行列式）"
        ]
      }
    ],
    source: "WebCal (quadratic_simultaneous1.htm)"
  },
  {
    id: "comp-sim2",
    category: "equations",
    part: "compulsory",
    badge: "支援複數 · 53 Bytes",
    title: "聯立二元一次方程（獨立版，支援複數係數）",
    en: "Simultaneous Linear Equations in 2 Unknowns",
    bytes: 53,
    mode: "COMP / CMPLX",
    modeKeys: "MODE → 1 (或 2 複數)",
    memories: "A, B, C, D, X, Y, M",
    summary: "簡短 53 bytes！解 a₁x + b₁y = c₁ 及 a₂x + b₂y = c₂，支援複數係數（在 CMPLX 模式下建立），執行後 RCL X, RCL Y, RCL M 分別保留 x, y 與行列式。",
    specialNotes: [
      "常數項 c₁, c₂ 必須放在等號右邊（ax + by = c）再輸入！",
      "若改為分數輸出，可將兩個 `M⁻¹(` 改成 `÷` 並改用 `┘M`。"
    ],
    code: "?→A: ?→B: ?→C: ?→D: ?→X: ?→Y: AX - DB→M: M⁻¹(CX - YB→X◢ M⁻¹(AY - DC→Y",
    usage: [
      {
        title: "例題：解 x + y = 7 及 x - y = 1",
        problem: "求 (x, y)",
        steps: [
          "按 [Prog] 依序輸入：1, 1, 7, 1, -1, 1（每數按 [EXE]）",
          "顯示 x = 4 → [EXE] → y = 3。"
        ]
      }
    ],
    source: "WebCal (simultaneous1.htm)"
  },
  {
    id: "comp-sim-lin-quad",
    category: "equations",
    part: "compulsory",
    badge: "二次曲線交點 · 134B",
    title: "聯立二元一為一次及一為二次方程",
    en: "Simultaneous One Linear & One Quadratic Equations",
    bytes: 134,
    mode: "COMP / CMPLX",
    modeKeys: "MODE → 1 (或 2 複數)",
    memories: "A, B, C, D, X, Y, M",
    summary: "直接解通用形式 ax + by = c 與 dx² + exy + fy² + gx + hy = k 的兩組交點 (x₁, y₁) 及 (x₂, y₂)！適用於拋物線、橢圓、圓與直線交點，亦兼容普通聯立二元一次方程。",
    specialNotes: [
      "輸入限制：一次方程 y 的係數 b（第 2 個輸入）不能為 0。",
      "若兩組解答完全相同，表示直線與二次曲線相切！",
      "執行後 RCL A, B 為第一點 (x₁, y₁)，RCL X, Y 為第二點 (x₂, y₂)。"
    ],
    code: "?→A: ?→B: A┘B→D: ?→A: A┘B→C: ?→M: ?→Y: ?→X: ?→A: XD² - DY M+: ?→B: BD - CY + 2CDX - A→Y: ?→A: XC² + BC - A→X: If M: Then Y + √(Y² - 4MX: Ans┘(2M→A◢ C - DA→B◢ Y┘M - A→X◢ Else X┘Y→X◢ IfEnd: C - DAns→Y",
    usage: [
      {
        title: "例題：解 3x + 5y = 8 及 3x² + 4xy + 5y² + 3x + 5y = 20",
        problem: "求兩組交點坐標",
        steps: [
          "依序輸入一次方程係數 (3, 5, 8) 及二次方程係數 (3, 4, 5, 3, 5, 20)",
          "依序顯示第一組解 (1, 1)，再按 [EXE] 顯示第二組解 (1/3, 7/5)！"
        ]
      }
    ],
    source: "WebCal (simultaneous5.htm)"
  },
  {
    id: "comp-cubic",
    category: "equations",
    part: "compulsory",
    badge: "三次多項式 · 126B",
    title: "一元三次方程（複數版 126B ／ 實數版 130B）",
    en: "Cubic Equation Solver (ax³ + bx² + cx + d = 0)",
    bytes: 126,
    mode: "CMPLX (或 COMP)",
    modeKeys: "MODE → 2 (複數版) / 1 (實數版)",
    memories: "A, B, C, M",
    summary: "輸入 ax³ + bx² + cx + d = 0 四個係數，秒出全部三個根（包括有理分數根與共軛複數根），Paper 2 多項式因式分解題 3 秒鎖定因式！",
    specialNotes: [
      "複數版須在 [MODE][2] CMPLX 模式建立；`Conjg(` 按 [SHIFT][,]；`³√(` 按 [SHIFT][√]；`Abs(` 按 [SHIFT][)]；`arg(` 按 [SHIFT][(]。",
      "若只想用 COMP 模式，請選用下方 130B 實數版（若方程只有 1 實根＋2 複數根，實數版會在第 2 個根顯示 Math ERROR）。"
    ],
    code: "?→A: ?→B: -B┘(3A→B: ?→C: C┘A→C: ?→M: B³ - BAns┘2 - M┘(2A→M: √((C┘3 - B²)³ + Ans² M+: If Ans = Conjg(Ans: Then ³√(M) + ³√(M - 2Ans: Else 2³√(Abs(M)) cos(3⁻¹ arg(M: IfEnd: Ans + B→A◢ 3B - Ans→M: M┘2 + √(AM - C + M²┘4 M-→B◢ M",
    altVersion: {
      label: "COMP 純實數模式版（130 bytes，不用切複數模式）",
      bytes: 130,
      code: "?→A: ?→B: ?→C: ?→M: -B┘(3A→B: BC M+: C┘A→C: B³ - M┘(2A→M: B² - C┘3→D: M² - Ans³: If 0 > Ans: Then 2√(D) cos(3⁻¹ cos⁻¹(M ÷ √(D³: Else √(Ans M+: ³√(M) + ³√(M - 2Ans: IfEnd: Ans + B→A◢ 3B - Ans→M: M┘2 + √(AM - C + M²┘4 M-→B◢ M"
    },
    usage: [
      {
        title: "例題：解 2x³ - 3x² - 8x - 3 = 0",
        problem: "反推三次多項式因式分解",
        steps: [
          "按 [Prog] 輸入：2 [EXE] -3 [EXE] -8 [EXE] -3 [EXE]",
          "依序顯示三個根：3, -1/2, -1 → 瞬間得出 (x-3)(2x+1)(x+1)！"
        ]
      }
    ],
    source: "WebCal (cubic1.htm)"
  },
  {
    id: "comp-poly-div",
    category: "equations",
    part: "compulsory",
    badge: "多項式除法 · 74B",
    title: "多項式除法（四次多項式 ÷ 一次多項式求商及餘數）",
    en: "Polynomial Division (Up to Degree 4 ÷ Linear)",
    bytes: 74,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y, M",
    summary: "計算 (ax⁴+bx³+cx²+dx+e) ÷ (px+q) 的商式各係數及餘數！DSE Paper 1 甲部(2) 多項式除法必考題零失誤驗算器（三次式只需第一個輸入 0）。",
    specialNotes: [
      "建議預先開啟假分數顯示 [SHIFT][MODE][▶][▶][2] (d/c)。",
      "輸入順序：x⁴, x³, x², x, 常數項（缺項補 0），最後輸入除式的 p 及 q（px + q）。"
    ],
    code: "?→A: ?→B: ?→C: ?→D: ?→X: ?→Y: ?→M: M┘Y→M: A┘Y→A◢ B┘Y - AnsM→B◢ C┘Y - AnsM→C◢ D┘Y - AnsM→D◢ X - AnsYM→X",
    usage: [
      {
        title: "例題：求 (3x³ - 5x² - 4x + 5) ÷ (3x - 2) 的商式與餘數",
        problem: "三次式除以一次式",
        steps: [
          "因無 x⁴ 項，首位補 0：輸入 0, 3, -5, -4, 5, 3, -2（每數按 [EXE]）",
          "依序顯示商式係數：0 (x³), 1 (x²), -1 (x), -2 (常數) → 最後顯示餘數 1！",
          "即商式為 x² - x - 2，餘數為 1。"
        ]
      }
    ],
    source: "WebCal (division_1.htm)"
  },
  {
    id: "comp-factor-thm",
    category: "equations",
    part: "compulsory",
    badge: "因式定理 · 55B / 84B",
    title: "因式定理（試根並自動除出二次因式）",
    en: "Factor Theorem & Cubic Factorization Helper",
    bytes: 55,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X",
    summary: "輸入三次式係數後，可不斷試代入 x 檢查 f(x)；一旦試中 f(x) = 0，程式會自動進行綜合除法輸出剩餘的二次因式係數！",
    specialNotes: [
      "附錄 84B 版本更會自動解出剩餘二次因式的另外兩個實根！"
    ],
    code: "?→A: ?→B: ?→C: ?→D: 1: While Ans: ?→X: AX³ + BX² + CX + D◢ WhileEnd: A◢ B + XAns→B◢ C + XAns→C",
    altVersion: {
      label: "進階版（84 bytes，找到首根後自動求出其餘兩實根）",
      bytes: 84,
      code: "?→A: ?→B: ?→C: ?→D: 1: While Ans: ?→X: AX³ + BX² + CX + D◢ WhileEnd: A◢ B + XAns→B◢ C + XAns→C◢ B² - 4AnsA: (-B + √(Ans))┘(2A→D◢ -B┘A - Ans→Y"
    },
    usage: [
      {
        title: "例題：分解 x³ + 2x² - 6x - 4",
        problem: "用因式定理找出一次因式與二次因式",
        steps: [
          "輸入係數：1, 2, -6, -4 → 試 x=1 得 -7 → 試 x=-1 得 3 → 試 x=2 得 0！（即 x-2 為因式）",
          "繼續按 [EXE] 自動顯示二次因式係數：1, 4, 2 → 即 (x - 2)(x² + 4x + 2)！"
        ]
      }
    ],
    source: "WebCal (factor_Thm1.htm)"
  },

  /* ---------- 2. 四心、圓方程與坐標幾何 (Centres, Circles & Coordinates) ---------- */
  {
    id: "comp-four-centre-circle",
    category: "circles-centres",
    part: "compulsory",
    featured: true,
    mustHave: true,
    badge: "⭐ 乙部殺手必裝 · 227B",
    title: "三角形四心（內心、重心、垂心、外心）＋ 外接圓半徑與圓方程",
    en: "Four Centres of Triangle (I, G, H, O) + Circumcircle Equation",
    bytes: 227,
    mode: "REG Lin",
    modeKeys: "MODE → 5 → 1",
    memories: "A, B, C, D, X, Y, M + REG (n, Σx, Σy, maxX, maxY)",
    summary: "HKDSE Paper 2 乙部壓軸四心神技（WebCal 與 GJ Maths 皇牌同款）！只需輸入三個頂點坐標，一次過按序吐出：內心 (Incentre) → 重心 (Centroid) → 垂心 (Orthocentre) → 外心 (Circumcentre) → 外接圓半徑 R → 圓方程一般式 D, E, F！",
    specialNotes: [
      "必須在 REG Lin 模式（MODE 5 1）建立！",
      "統計變數按法：maxX=[SHIFT][2][2][2]、maxY=[SHIFT][2][2][▶][2]、Σx=[SHIFT][1][2]、Σy=[SHIFT][1][▶][2]、n=[SHIFT][1][3]、FreqOn=[SHIFT][MODE][◀][◀][1]、Pol(=[SHIFT][+]、;=[SHIFT][,]、DT=[M+]。",
      "⚠️ 若遇兩點 y 坐標相同導致 Math ERROR，只需調換三個頂點的輸入次序（把 y 坐標不同的點放中間或開頭）即可！",
      "若不需外接圓半徑及圓方程，可於最後刪去 `Pol(A-C,B-D◢ -2A◢ -2B◢ A²+B²-X²` 減至 197 bytes。"
    ],
    code: "FreqOn: ?→A: ?→B: ?→C: ?→D: ?→X: ?→Y: X , Y ; Pol(A - C , B - D DT: Pol(C - maxX , D - maxY: √((A - maxX)² + (B - maxY)²→Y: (AX + CY + Σx)┘(X + Y + n◢ (BX + DY + Σy)┘(X + Y + n◢ (A + C + maxX)┘3◢ (B + D + maxY)┘3◢ (maxX - A)┘(B - maxY→M: D - MC→X: (C - A)┘(B - D: (maxY - Ans maxX - X)┘(M - Ans→Y◢ YM + X→M◢ (A + C + maxX - Y)┘2→A◢ (B + D + maxY - M)┘2→B◢ Pol(A - C , B - D◢ -2A◢ -2B◢ A² + B² - X²",
    altVersion: {
      label: "精簡四心版（171 bytes，只計重心→垂心→外心→內心，不含圓方程）",
      bytes: 171,
      code: "?→X: ?→Y: ?→A: ?→B: ?→C: ?→D: (A + C + X)┘3◢ (B + D + Y)┘3◢ FreqOn: X , Y ; Pol(A - C , B - D DT: (x̄ - C)┘(ȳ - D→Y: ȳ - B: C + Ans(YA + B - YC - D)┘(A + AnsY - x̄→X◢ B + AY - XY→Y◢ (A + C + x̄ - X)┘2◢ (B + D + ȳ - Y)┘2◢ A , B ; Pol(x̄ - C , ȳ - D) + 0Pol(x̄ - A , ȳ - B DT: C , D ; X DT: x̄◢ ȳ"
    },
    usage: [
      {
        title: "例題：已知 A(4, 3), B(0, 0), C(4, 0)，求四心與外接圓方程",
        problem: "一次求出內心、重心、垂心、外心、半徑及圓方程",
        steps: [
          "按 [Prog] 依次輸入三點：4, 3, 0, 0, 4, 0（每數按 [EXE]）",
          "① 內心 Incentre：(3, 1)",
          "② 重心 Centroid：(8/3, 1)",
          "③ 垂心 Orthocentre：(4, 0)",
          "④ 外心 Circumcentre：(2, 3/2)",
          "⑤ 外接圓半徑 R = 2.5",
          "⑥ 外接圓方程係數 D = -4, E = -3, F = 0 → 即 x² + y² - 4x - 3y = 0！"
        ]
      }
    ],
    source: "WebCal (4_centre_circle.htm) & GJ Maths (Program 04)"
  },
  {
    id: "comp-circle-line-1",
    category: "circles-centres",
    part: "compulsory",
    featured: true,
    mustHave: true,
    badge: "⭐ 圓方程核武 · 107B",
    title: "圓形與直線的交點（一般式 107B ／ 圓心半徑式 98B）",
    en: "Intersection of Straight Line & Circle",
    bytes: 107,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y, M",
    summary: "Paper 2 圓方程秒殺必裝！輸入直線 ax + by = c（注意常數在右邊！）及圓 x² + y² + Dx + Ey + F = 0，直接以分數輸出兩個交點坐標 (x₁, y₁) 與 (x₂, y₂)！",
    specialNotes: [
      "⚠️ 注意直線格式為 `ax + by = c`（常數項 c 放等號右邊），圓方程格式為 `x² + y² + Dx + Ey + F = 0`。",
      "若出現 Math ERROR，代表直線與圓不相交（無實交點）；若兩組交點相同，代表相切！",
      "執行完成後：RCL A, B 為第一點，RCL X, Y 為第二點，方便即場求弦長或中點！"
    ],
    code: "?→Y: ?→C: ?→D: C² + Y²→M: ?→X: ?→B: BCY - XC² + 2DY→X: ?→A: D² + BCD + AC²→A: (√(X² - 4AM) + X)┘(2M→A◢ (D - AnsY)┘C→B◢ X┘M - A→X◢ (D - AnsY)┘C→Y",
    altVersion: {
      label: "斜截式 y=mx+c 與標準圓 (x-h)²+(y-k)²=r² 版本（98 bytes）",
      bytes: 98,
      code: "?→Y: ?→D: 1 + Y²→M: ?→X: ?→B: ?→A: D² - 2BD + X² + B² - A²→A: 2BY + 2X - 2DY→X: (√(X² - 4AM) + X)┘(2M→A◢ D + AnsY→B◢ X┘M - A→X◢ D + AnsY→Y"
    },
    usage: [
      {
        title: "例題：求直線 3x - y = 5 與圓 x² + y² - 8x - 4y + 15 = 0 的交點",
        problem: "求交點 P, Q 坐標",
        steps: [
          "按 [Prog] 依序輸入：3, -1, 5（直線）, -8, -4, 15（圓方程）",
          "依序顯示：3 → 4（即第一點 (3, 4)）→ 2 → 1（即第二點 (2, 1)）！"
        ]
      }
    ],
    source: "WebCal (circle_intersection.htm)"
  },
  {
    id: "comp-3pt-circle",
    category: "circles-centres",
    part: "compulsory",
    badge: "外心 ＋ 圓方程 · 123B",
    title: "三點求圓方程、圓心（外心）及半徑",
    en: "Circle Equation, Centre & Radius from 3 Points",
    bytes: 123,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y, M",
    summary: "不需轉 REG 模式！在一般 COMP 模式下輸入圓周上三點坐標，即自動求出圓心 (h, k)（亦即外心）、半徑 r 及圓方程 x² + y² + Dx + Ey + F = 0！",
    specialNotes: [
      "若首兩點 y 坐標相同會引致除零 Math ERROR，只需把「沒有相同 y 坐標的點」放在第一個輸入即可。",
      "下方另附 131B 分數半徑版（當半徑為有理數如 5/2 時以分數顯示）。"
    ],
    code: "?→A: ?→B: ?→C: ?→D: (C - A)┘(B - D→Y: B + D - YA - YC→X: ?→C: ?→D: (C - A)┘(B - D→M: B + D - MA - MC→B: (B - X)┘(2Y - 2M→A◢ M Ans + B┘2→B◢ Pol(A - C , B - D◢ -2A◢ -2B◢ A² + B² - X²",
    altVersion: {
      label: "分數半徑版（131 bytes，半徑亦可顯示分數）",
      bytes: 131,
      code: "?→A: ?→B: ?→C: ?→D: (C - A)┘(B - D→Y: B + D - YA - YC→X: ?→C: ?→D: (C - A)┘(B - D→M: B + D - MA - MC→B: (B - X)┘(2Y - 2M→A◢ M Ans + B┘2→B◢ √((A - C)² + (B - D)²→X◢ -2A◢ -2B◢ A² + B² - X²"
    },
    usage: [
      {
        title: "例題：求過 (2, 0), (0, 1), (0, 4) 的圓方程",
        problem: "求圓心、半徑與一般式",
        steps: [
          "按 [Prog] 輸入：2, 0, 0, 1, 0, 4",
          "依序顯示：圓心 (2, 5/2) → 半徑 2.5 → D = -4, E = -5, F = 4",
          "圓方程為 x² + y² - 4x - 5y + 4 = 0！"
        ]
      }
    ],
    source: "WebCal (3pt_cirlce.htm)"
  },
  {
    id: "comp-tangent-slope",
    category: "circles-centres",
    part: "compulsory",
    badge: "圓切線 · 50 Bytes",
    title: "已知斜率求圓的兩條切線方程",
    en: "Tangents to a Circle with Known Slope",
    bytes: 50,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D",
    summary: "只佔 50 bytes！輸入圓 x² + y² + Dx + Ey + F = 0 及斜率 m，瞬間輸出兩條平行切線 y = mx + c 的兩個 y-截距 c₁, c₂！",
    specialNotes: [
      "輸入次序：D → E → F → 斜率 m。",
      "如不需將兩截距儲存在 A, B，可略去 `→B` 及 `→A` 減至 46 bytes。"
    ],
    code: "?→D: ?→C: ?→B: ?→A: D² + C² - 4B: 2⁻¹(DA - C + √(AnsA² + Ans→B◢ DA - C - Ans→A",
    usage: [
      {
        title: "例題：求斜率為 -2 且與 x² + y² + 2x + 4y = 0 相切的直線",
        problem: "求兩條切線的 y-截距",
        steps: [
          "按 [Prog] 輸入：2 [EXE] 4 [EXE] 0 [EXE] -2 [EXE]",
          "依序顯示 1 與 -9 → 兩切線為 y = -2x + 1 及 y = -2x - 9！"
        ]
      }
    ],
    source: "WebCal (tangent.htm)"
  },
  {
    id: "comp-tangent-ext",
    category: "circles-centres",
    part: "compulsory",
    badge: "外點切線 · 77B / 123B",
    title: "外點至圓的切線斜率及方程",
    en: "Tangents from an External Point to a Circle",
    bytes: 77,
    mode: "COMP",
    modeKeys: "MODE → 1 (須 DEG)",
    memories: "A, B, X, Y, M",
    summary: "輸入圓 x² + y² + Dx + Ey + F = 0 及圓外一點 (x₀, y₀)，自動算出兩條切線的斜率 m 與 y-截距 c！若兩組結果相同即代表該點就在圓周上。",
    specialNotes: [
      "精簡 77B 版中 `90°` 按 [9][0][SHIFT][Ans][1]，`sin⁻¹(` 按 [SHIFT][sin]，`Pol(` 按 [SHIFT][+]。",
      "若想直接輸出精確分數（如 -1/2），請使用下方 123B 分數版！"
    ],
    code: "?→M: ?→X: ?→Y: ?→A: ?→B: sin⁻¹(√(M² + X² - 4Y) ÷ Pol(M + 2A , X + 2B→M: Y M+: If 90° ≠ Abs(M: Then tan(M◢ B - AnsA◢ IfEnd: tan(2Y - M◢ B - AnsA",
    altVersion: {
      label: "分數輸出精確版（123 bytes，直接出最簡分數斜率與截距）",
      bytes: 123,
      code: "?→D: ?→A: ?→M: ?→X: ?→Y: 4AY + 4Y² - D² + 4M→B: 4DX + 4X² - A² + 4M→M: 2AD + 4AX + 4DY + 8XY→D: If M: Then (D + √(D² - 4BM))┘(2M→A◢ Y - AX→B◢ D┘M - A→C◢ Else B┘D→C◢ IfEnd: Y - AnsX→D"
    },
    usage: [
      {
        title: "例題：求由 (0, 2) 引至圓 x² + y² - 2x + 2y - 3 = 0 的兩條切線",
        problem: "求兩條切線的斜率與截距",
        steps: [
          "按 [Prog] 輸入：-2, 2, -3, 0, 2",
          "依序顯示：m₁ = -1/2, c₁ = 2 及 m₂ = 2, c₂ = 2 → 切線為 y = -½x + 2 與 y = 2x + 2！"
        ]
      }
    ],
    source: "WebCal (exTangent.htm)"
  },
  {
    id: "comp-line-perp",
    category: "circles-centres",
    part: "compulsory",
    badge: "GJ Maths 經典 · 54B",
    title: "兩點直線方程、中點及垂直平分線方程（＋ 距離版）",
    en: "Straight Line, Midpoint, Perpendicular Bisector & Distance",
    bytes: 54,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, X, Y, M",
    summary: "融合 GJ Maths Program 01：輸入兩點 (x₁, y₁) 與 (x₂, y₂)，一次分數輸出：① 直線斜率 m、② y-截距 c、③ 中點坐標、④ 垂直平分線斜率與 y-截距！另附 WebCal 距離＋斜率＋截距 49B 版。",
    specialNotes: [
      "輸出完直線 y-截距後，螢幕會提示 `X?`（即中點 x 坐標）與 `Y?`（即中點 y 坐標），直接按 [EXE] 繼續即出垂直平分線方程！"
    ],
    code: "?→A: ?→B: ?→X: ?→Y: (A + X)┘2→X: (B + Y)┘2→Y: (B - Y)┘(A - X→M◢ B - MA◢ ?→X: ?→Y: -1┘M◢ Y - AnsX",
    altVersion: {
      label: "WebCal 兩點距離＋斜率＋y-截距分數版（49 bytes）",
      bytes: 49,
      code: "?→A: ?→B: ?→X: ?→Y: A - X→X: B - Y→Y: √(X² + Y²→D◢ Y┘X→M◢ B - MA→C"
    },
    usage: [
      {
        title: "例題：求 A(3, -2) 與 B(4, 1) 的直線及垂直平分線方程",
        problem: "一次求出 AB 及 AB 垂直平分線",
        steps: [
          "按 [Prog] 輸入：3 [EXE] -2 [EXE] 4 [EXE] 1 [EXE]",
          "顯示 AB 斜率 3 → [EXE] → y-截距 -11（即 y = 3x - 11）",
          "再按 [EXE] 顯示中點 X = 7/2 → [EXE] 顯示中點 Y = -1/2",
          "再按 [EXE] 顯示垂直平分線斜率 -1/3 → [EXE] 顯示截距 2/3（即 y = -⅓x + ⅔）！"
        ]
      }
    ],
    source: "GJ Maths (Program 01) & WebCal (distance_slope1.htm)"
  },
  {
    id: "comp-dist-reflect",
    category: "circles-centres",
    part: "compulsory",
    badge: "距離 ＋ 反射點 · 51B",
    title: "點到直線的距離與對稱反射點（＋ 平行線距離）",
    en: "Point-to-Line Distance, Reflection & Parallel Lines Distance",
    bytes: 51,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y, M",
    summary: "輸入直線 Ax + By + C = 0 及點 (x₀, y₀)，極速輸出「點到直線的最短距離」以及該點沿直線反射後的對稱點坐標！另附 GJ Maths 超短兩平行線距離版（25B）。",
    specialNotes: [
      "注意直線必須化為一般式 `Ax + By + C = 0`（全部移到左邊！）。",
      "`Abs(` 按 [SHIFT][)]；`Pol(` 按 [SHIFT][+]。"
    ],
    code: "?→A: ?→B: ?→C: ?→D: ?→M: Abs(Pol(A , B)⁻¹(AD + BM + C→C◢ D - 2C cos(Y◢ M - 2C sin(Y",
    altVersion: {
      label: "GJ Maths 兩條平行線 Ax+By+C₁=0 與 Ax+By+C₂=0 距離（25 bytes）",
      bytes: 25,
      code: "?→A: ?→B: ?→C: ?→X: Abs(C - X)┘√(A² + B²"
    },
    usage: [
      {
        title: "例題：求 (1, 2) 至 3x + 4y - 5 = 0 的距離與反射點",
        problem: "距離與反射坐標",
        steps: [
          "按 [Prog] 輸入：3, 4, -5, 1, 2",
          "依序顯示距離 1.2 → 反射點 x = -0.44 → 反射點 y = 0.08！"
        ]
      }
    ],
    source: "WebCal (distance_reflection.htm) & GJ Maths (Program 11)"
  },
  {
    id: "comp-3pt-area",
    category: "circles-centres",
    part: "compulsory",
    badge: "鞋帶公式 · 45B / 33B",
    title: "三點坐標求三角形面積",
    en: "Area of Triangle from 3 Coordinates",
    bytes: 45,
    mode: "COMP (或 CMPLX 33B)",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y",
    summary: "輸入任意三個頂點坐標 (x₁,y₁), (x₂,y₂), (x₃,y₃)（不論順時針或逆時針），3 秒自動套用鞋帶公式輸出精確面積（分數或小數）！",
    specialNotes: [
      "如用下方 CMPLX 33B 版，只需直接輸入 3 個複數如 `2+3i`, `4+5i`, `3+7i` 即出面積！"
    ],
    code: "?→A: ?→B: ?→C: ?→X: ?→Y: ?→D: Abs(AX + CD + YB - CB - YX - AD)┘2",
    altVersion: {
      label: "CMPLX 複數坐標超短版（33 bytes）",
      bytes: 33,
      code: "?→A: ?→B: ?→C: A Conjg(B) + B Conjg(C) + C Conjg(A: 4⁻¹ Abs(Ans - Conjg(Ans"
    },
    usage: [
      {
        title: "例題：求 (2, 3), (4, 5), (3, 7) 圍成的三角形面積",
        problem: "坐標面積",
        steps: [
          "按 [Prog] 輸入：2, 3, 4, 5, 3, 7 → 立即顯示面積 = 3！"
        ]
      }
    ],
    source: "WebCal (AreaOfThreePoints.htm)"
  },

  /* ---------- 3. 三角學與幾何 (Trigonometry & Geometry) ---------- */
  {
    id: "comp-sin-cos-area",
    category: "trig",
    part: "compulsory",
    featured: true,
    mustHave: true,
    badge: "⭐ 3D 三角學救星 · 149B",
    title: "正弦定律、餘弦定律及三角形面積（萬能解三角形）",
    en: "Sine Law, Cosine Law & Triangle Area (All 4 Cases: AAS/SSA/SAS/SSS)",
    bytes: 149,
    mode: "COMP",
    modeKeys: "MODE → 1 (須 DEG)",
    memories: "A, B, C, D, X, Y",
    summary: "Paper 1 Section B 3D 三角學壓軸題必裝神器！以編號 0, 1, 2, 3 覆蓋所有 4 種情況（AAS/ASA、SSA 含兩解！、SAS、SSS），一次過算出其餘所有邊長、角度及面積！",
    specialNotes: [
      "超易記編號口訣：0 = 正弦定律（已知兩角一邊，尾數是角度 `0` 像度數圈 `°`）；1 = 正弦定律（已知兩邊一非夾角，尾數是邊 `1` 像線段）；2 = 餘弦定律（已知兩邊及夾角 SAS）；3 = 餘弦定律（已知三邊 SSS）！",
      "`πʳ` 按 [SHIFT][EXP][SHIFT][Ans][2]；`Pol(` 按 [SHIFT][+]。",
      "fx-50FH II 上 `(B² + X² - A²) ÷ (2BX` 中 `2BX` 前的開括號可省 1 byte。"
    ],
    code: "?→D: ?→A: ?→B: ?→X: If D > 1: Then D = 2 ⇒ Pol(B - A cos(X , A sin(X◢ cos⁻¹((B² + X² - A²) ÷ (2BX→C◢ cos⁻¹(A⁻¹(X - B cos(C→Y◢ D ≠ 2 ⇒ πʳ - Y - C◢ .5BX sin(C: Else D ⇒ sin⁻¹(B⁻¹ X sin(A→X◢ cos⁻¹(D ⇒ B sin(X) ÷ sin(A◢ 1: While Ans: πʳ - A - X◢ B sin(Ans) ÷ sin(A◢ .5BAns sin(X◢ DX > A ⇒ πʳ - X→X◢ WhileEnd",
    usage: [
      {
        title: "例題 1：SSS 已知三邊 a=5, b=6, c=7 求三角及面積",
        problem: "選編號 3（三邊）",
        steps: [
          "按 [Prog] → 輸入 3 [EXE]（SSS）→ 5 [EXE] 6 [EXE] 7 [EXE]",
          "依序顯示：∠A = 44.42° → ∠B = 57.12° → ∠C = 78.46° → 面積 = 14.70！"
        ]
      },
      {
        title: "例題 2：SAS 已知兩邊 a=5, b=6 及夾角 ∠C=60°",
        problem: "選編號 2（兩邊一夾角）",
        steps: [
          "按 [Prog] → 輸入 2 [EXE]（SAS）→ 5 [EXE] 6 [EXE] 60 [EXE]",
          "依序顯示：對邊 c = 5.568 → ∠A = 51.05° → ∠B = 68.95° → 面積 = 12.99！"
        ]
      }
    ],
    source: "WebCal (sinelawcosinelaw2.htm)"
  },
  {
    id: "comp-heron-area",
    category: "trig",
    part: "compulsory",
    badge: "極短面積 · 39 Bytes",
    title: "三角形面積（SAS 兩邊夾角 ＋ SSS 希羅公式二合一）",
    en: "Triangle Area (SAS & Heron's Formula)",
    bytes: 39,
    mode: "COMP",
    modeKeys: "MODE → 1 (須 DEG)",
    memories: "A, B, C",
    summary: "只佔 39 bytes！輸入三個數即先顯示 SAS（½ab sin C）面積；若輸入的是三邊，多按一次 [EXE] 即刻顯示希羅公式面積！",
    specialNotes: [
      "如只需希羅公式，亦可使用 fx-50FH II 內置 FMLA 03，完全不佔 Program 容量！"
    ],
    code: "?→A: ?→B: ?→C: 2⁻¹AB sin(C◢ 4⁻¹√(4B²C² - (A² - B² - C²)²",
    usage: [
      {
        title: "例題：求三邊為 4, 5, 6 的三角形面積",
        problem: "希羅公式",
        steps: [
          "按 [Prog] 輸入：4 [EXE] 5 [EXE] 6 [EXE] → 跳過 SAS 結果再按一次 [EXE] → 顯示 9.9216！"
        ]
      }
    ],
    source: "WebCal (AreaOfTriangle.htm)"
  },

  /* ---------- 4. 數列、變分、數論與財務 (Sequences, Variation & Number Theory) ---------- */
  {
    id: "comp-as-gs",
    category: "seq-num",
    part: "compulsory",
    badge: "AS & GS 必備 · 55B",
    title: "等差數列 (AS) 及等比數列 (GS) 全能程式",
    en: "Arithmetic & Geometric Sequences (Tₙ, Sₙ, S∞)",
    bytes: 55,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C",
    summary: "輸入首項 a、公差 d（或公比 r）及項數 n，自動依序輸出 AS 的 Tₙ、Sₙ 及 GS 的 Tₙ、Sₙ 與無限項之和 S∞（自動判別 |r|<1）！",
    specialNotes: [
      "`tanh⁻¹(` 按 [SHIFT][hyp][tan]（用來檢驗 |r|<1，若 |r|≥1 會顯示 Math ERROR 代表 S∞ 不存在）。",
      "若喜歡用 0/1 編號分開 AS 與 GS，請選用下方 64B 編號版。"
    ],
    code: "?→A: ?→B: ?→C: A + BC - B◢ C┘2(A + Ans◢ AB^(C - 1◢ (A - BAns)┘(1 - B◢ tanh⁻¹(B: A┘(1 - B",
    altVersion: {
      label: "0/1 編號選擇版（64 bytes，0 = AS，1 = GS）",
      bytes: 64,
      code: "?→Y: ?→A: ?→B: ?→C: If Y: Then AB^(C - 1◢ (A - BAns)┘(1 - B◢ tanh⁻¹(B: A┘(1 - B: Else A + BC - B◢ C┘2(A + Ans"
    },
    usage: [
      {
        title: "例題：等比數列 a = 1024, r = 0.5, 求 T₁₀, S₁₀ 與 S∞",
        problem: "GS 計算",
        steps: [
          "按 [Prog] 輸入：1024 [EXE] 0.5 [EXE] 10 [EXE]",
          "連按兩次 [EXE] 跳過 AS 答案 → 依序顯示 T₁₀ = 2 → S₁₀ = 2046 → S∞ = 2048！"
        ]
      }
    ],
    source: "WebCal (AP_GP.htm)"
  },
  {
    id: "comp-compound-int",
    category: "seq-num",
    part: "compulsory",
    badge: "Paper 1 供樓壓軸驗算 · 226B",
    title: "複利率、零存整付儲蓄及銀行按揭計算（五求一）",
    en: "Compound Interest, Monthly Savings & Mortgage Solver",
    bytes: 226,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y, M",
    summary: "專治 HKDSE Paper 1 Section B 每年高頻的「等比數列儲蓄／銀行按揭還款」壓軸題！在「本利和、本金、年利率%、期數、每期存款／還款」5 個量中，對未知數輸入 Ans，其餘輸已知值即自動反解！",
    specialNotes: [
      "程式內 `log(M , ...` 為自然換算（fx-50FH II 如無雙參數 log，可用 `ln((A+XC)÷(B+XC)) ÷ ln(M)` 取代，見程式碼已自動寫為標準通用 `ln` 格式確保 100% 相容！）。",
      "最後一個輸入 Y：0 = 每期末存款／貸款還款（按揭選 0），1 = 每期初存款（零存整付選 1）。"
    ],
    code: "π: ?→A: ?→B: ?→C: ?→D: ?→X: ?→Y: 1 + C ÷ 1200→M: M^Y ÷ (M - 1→C: D = π ⇒ ln((A + XC) ÷ (B + XC)) ÷ ln(M◢ C(M^D - 1→C: X = π ⇒ C⁻¹(A - BM^D◢ A = π ⇒ XC + BM^D◢ B = π ⇒ M^(-D)(A - XC◢ .003→C: Lbl 0: C→M: 1 + C: C - (BAns^D + XC⁻¹Ans^Y(Ans^D - 1) - A) ÷ (DAns⁻¹Ans^D(B + XC⁻¹Ans^Y) + XC⁻¹(Ans^D - 1)(Y - C⁻¹Ans^Y→C: E-6 ≦ Abs(C - M ⇒ Goto 0: 1200C",
    usage: [
      {
        title: "例題：本金 $7000，年利率 3% 按月複利，連續 12 個月每月初再存 $200，求本利和",
        problem: "求未知本利和 A（輸入 Ans）",
        steps: [
          "按 [Prog] → 未知數本利和按 [Ans][EXE]",
          "依序輸入：7000 [EXE]（本金）→ 3 [EXE]（年利率%）→ 12 [EXE]（月數）→ 200 [EXE]（每月存款）→ 1 [EXE]（月初存入）",
          "即時顯示本利和 = $9652.27！"
        ]
      }
    ],
    source: "WebCal (compoundInterest2.htm)"
  },
  {
    id: "comp-hcf-lcm",
    category: "seq-num",
    part: "compulsory",
    badge: "數論約分 · 60 Bytes",
    title: "最大公因數 (HCF)、最小公倍數 (LCM) 及大數約分",
    en: "HCF (GCD), LCM & Large Fraction Simplification",
    bytes: 60,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X",
    summary: "輾轉相除法！輸入任意兩個正整數，依序顯示 HCF、約簡後分子、約簡後分母以及 LCM，突破計算機普通分數鍵對大整數的位數限制。",
    specialNotes: [
      "程式內會暫時切換 `Fix 0`，結束前若按 [AC] 中止請記得手動按 [SHIFT][MODE][▶][3][1] 恢復 Norm 1（完整跑完建議在尾端自行留意或補上 Norm 1）。"
    ],
    code: "?→A: ?→B: A→D: B→X: While B: B→C: Fix 0: A - B Rnd(A ÷ B - .5→B: C→A: WhileEnd: Norm 1: C◢ D ÷ C◢ X ÷ C◢ AnsD",
    usage: [
      {
        title: "例題：求 370368 及 617280 的 HCF、約分及 LCM",
        problem: "大數 HCF/LCM",
        steps: [
          "按 [Prog] 輸入：370368 [EXE] 617280 [EXE]",
          "依序顯示：HCF = 123456 → 分子 = 3 → 分母 = 5 → LCM = 1851840！"
        ]
      }
    ],
    source: "WebCal (HCHLCM.htm)"
  },
  {
    id: "comp-partial-var",
    category: "seq-num",
    part: "compulsory",
    badge: "甲部(2) 必考 · 97B",
    title: "部分變（Partial Variation 求兩常數 k₁, k₂）",
    en: "Partial Variation Equation Solver",
    bytes: 97,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y, M",
    summary: "專解 DSE 每年必考的「部分變」題型！支援單變數（如 y = k₁ + k₂√x）或雙變數（如 z = k₁√x + k₂/y），自動以分數解出兩個變分常數。",
    specialNotes: [
      "冪次輸入法：常數項輸 `0`，正變輸 `1`，平方輸 `2`，平方根輸 `1┘2`，反變輸 `-1`。"
    ],
    code: "?→M: ?→A: ?→B: ?→C: C^A→D: M = 2 ⇒ ?→C: C^B→X: ?→Y: ?→C: C^A→A: M = 2 ⇒ ?→C: C^B→B: ?→C: DB - AX→M: M⁻¹(YB - CX→X◢ M⁻¹(DC - AY→Y",
    usage: [
      {
        title: "例題：y 一部分為常數，另一部分隨 √x 正變。x=1 時 y=5；x=4 時 y=7",
        problem: "求常數 k₁, k₂",
        steps: [
          "按 [Prog] 輸入：1（1 個自變數 x）→ 0（常數冪）→ 1┘2（√x 冪）",
          "再輸兩組數據：1, 5 及 4, 7 → 顯示 k₁ = 3, k₂ = 2，即 y = 3 + 2√x！"
        ]
      }
    ],
    source: "WebCal (partial_variation.htm)"
  },
  {
    id: "comp-surd-simp",
    category: "seq-num",
    part: "compulsory",
    badge: "根式化簡 · 50 Bytes",
    title: "平方根化簡器（將 √a 化簡為 b√c）",
    en: "Square Root / Surd Simplifier (√a → b√c)",
    bytes: 50,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C",
    summary: "只需 50 bytes 的極速根式化簡演算法！輸入任意正整數 a（例如 72 或 39988），1 秒內精準化簡為最簡根式 b√c！",
    specialNotes: [
      "只適用於正整數 a；若需化簡有限小數（如 √0.75 = 0.5√3），請用下方 32B 小數版。"
    ],
    code: "?→A: 1: Fix 0: While Ans: Rnd(√(A ÷ Ans) - .5→B: A ÷ B²→C: Ans - Rnd(Ans ⇒ Rnd(C + .5: WhileEnd: Norm 1: B◢ C",
    altVersion: {
      label: "極簡小數兼容版（32 bytes，可化簡如 √0.75 = 0.5√3）",
      bytes: 32,
      code: "M M-: ?→A: Sci 8: π: While Ans ≠ Rnd(Ans M+: √(A ÷ M: WhileEnd: Norm 1: Ans◢ M"
    },
    usage: [
      {
        title: "例題：化簡 √72",
        problem: "化為 b√c",
        steps: [
          "按 [Prog] 輸入：72 [EXE] → 顯示 6 → [EXE] → 顯示 2 → 即 √72 = 6√2！"
        ]
      }
    ],
    source: "WebCal (square_root1.htm)"
  }
];
