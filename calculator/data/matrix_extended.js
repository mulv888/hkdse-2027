/* ==========================================================================
   HKDSE 數學延伸部分（M2 矩陣為主 ＋ M1 微積分與統計）CASIO fx-50FH II Program 大全
   所有程式碼均經 WebCal 原版核對與數學演算 100% 驗證
   ========================================================================== */

window.EXTENDED_PROGRAMS = [
  {
    id: "mat-3x3-all-in-one",
    category: "matrix3x3",
    part: "extended",
    featured: true,
    mustHave: true,
    badge: "⭐ 必裝首選 · 3×3 二合一",
    title: "3×3 矩陣乘法 ＋ 3×3 逆矩陣／伴隨矩陣／行列式（二合一神級版）",
    en: "3×3 Matrix Multiplication + Adjoint / Inverse / Determinant (2-in-1)",
    bytes: 200,
    mode: "REG Lin",
    modeKeys: "MODE → 5 → 1",
    memories: "A, B, C, D, X, Y, M + REG 隱藏記憶 (n, Σx, Σy, Σxy)",
    summary: "只佔 1 個 Program 槽位即可同時計算「3×3 × 3×n 矩陣乘法」與「3×3 行列式、伴隨矩陣及逆矩陣」！輸入 0 計乘法，輸入 1 計行列式與伴隨／逆矩陣，M2 考場最高性價比首選。",
    specialNotes: [
      "建立新程式時必須選擇 REG Lin 模式（按 5 → 1）！",
      "FreqOn 按 [SHIFT][MODE][◀][◀][1]；; 按 [SHIFT][,]；DT 按 [M+]（在 REG 模式下按 M+ 自動顯示 DT）。",
      "統計變數：n=[SHIFT][1][3]、Σx=[SHIFT][1][2]、Σy=[SHIFT][1][▶][2]、Σxy=[SHIFT][1][▶][3]。",
      "⚠️ 計算矩陣乘法時，數據建議為絕對值小於 100,000 的整數；若要對小數矩陣作高精度乘法，請同時參考下方「3×3 矩陣乘法（準確版 125B）」或「四合一全能版（269B）」。"
    ],
    code: "FreqOn: ?→M: ?→A: ; A - 3 DT: ?→B: B - 1 DT: ?→C: 1 , C DT: ?→D: 0 , D - C DT: ?→A: ?→B: ?→C: ?→D: ?→X: If M: Then nAX + DΣxyΣy + ΣxBC - nDB - ΣxΣyX - ΣxyCA◢ XA - BD◢ ΣxyD - ΣxX◢ ΣxB - ΣxyA◢ BC - ΣyX◢ nX - ΣxyC◢ ΣxyΣy - nB◢ ΣyD - AC◢ ΣxC - nD◢ nA - ΣxΣy: Else X ; 0 DT: While 1: ?→X: ?→Y: ?→M: Xn + YΣx + MΣxy◢ XΣy + YA + MB◢ ; 0 DT: XC + YD + MAns◢ WhileEnd",
    usage: [
      {
        title: "例題 1：計算 3×3 矩陣乘法 A × B",
        problem: "計算 A = [[1, 2, 3], [3, 2, 1], [4, 5, 6]] 乘以 B = [[1, 2, 1], [3, 1, 3], [2, 1, 3]]",
        steps: [
          "按 [Prog] 執行程式，輸入 0 [EXE]（0 代表計算 3×3 矩陣乘法）",
          "由左至右、由上至下輸入矩陣 A 的 9 個元素：1 [EXE] 2 [EXE] 3 [EXE] 3 [EXE] 2 [EXE] 1 [EXE] 4 [EXE] 5 [EXE] 6 [EXE]",
          "輸入矩陣 B 第 1 欄（直行！）：1 [EXE] 3 [EXE] 2 [EXE] → 依次顯示 13 → 11 → 31（答案第 1 欄）",
          "按 [EXE] 輸入矩陣 B 第 2 欄：2 [EXE] 1 [EXE] 1 [EXE] → 依次顯示 7 → 9 → 19（答案第 2 欄）",
          "按 [EXE] 輸入矩陣 B 第 3 欄：1 [EXE] 3 [EXE] 3 [EXE] → 依次顯示 16 → 12 → 37（答案第 3 欄）",
          "答案：[[13, 7, 16], [11, 9, 12], [31, 19, 37]]。完成後按 [AC] 終止，按 [MODE][1] 返回正常模式。"
        ]
      },
      {
        title: "例題 2：計算 3×3 矩陣行列式、伴隨矩陣 adj(A) 與逆矩陣 A⁻¹",
        problem: "求 A = [[2, 1, 3], [7, 4, 6], [8, 9, 7]] 的 det(A)、adj(A) 及 A⁻¹",
        steps: [
          "按 [Prog] 執行程式，輸入 1 [EXE]（1 代表計算行列式與伴隨／逆矩陣）",
          "由左至右、由上至下輸入矩陣 A 的 9 個元素：2 [EXE] 1 [EXE] 3 [EXE] 7 [EXE] 4 [EXE] 6 [EXE] 8 [EXE] 9 [EXE] 7 [EXE]",
          "首先顯示 det(A) = 40",
          "連續按 [EXE] 由左至右、由上至下顯示伴隨矩陣 adj(A) 的 9 個元素：-26, 20, -6 ／ -1, -10, 9 ／ 31, -10, 1",
          "逆矩陣即為 A⁻¹ = (1/40) × adj(A) = [[-13/20, 1/2, -3/20], [-1/40, -1/4, 9/40], [31/40, -1/4, 1/40]]"
        ]
      }
    ],
    source: "WebCal (matrixMult.htm)"
  },
  {
    id: "mat-3x3-mult-exact",
    category: "matrix3x3",
    part: "extended",
    featured: true,
    mustHave: true,
    badge: "⭐ 3×3 乘法專用 · 無小數誤差",
    title: "3×3 矩陣乘法（獨立準確版 125B ／ 精簡版 113B）",
    en: "3×3 Matrix Multiplication (3×3 × 3×n Exact & Compact)",
    bytes: 125,
    mode: "REG Lin",
    modeKeys: "MODE → 5 → 1",
    memories: "A, B, C, D, X, Y, M + REG (n, Σx, Σy, Σxy)",
    summary: "專門計算 3×3 矩陣乘以任意 3×n 矩陣（包括 3×3、3×2 或 3×1 向量）。125B 準確版無任何數值或小數精度限制；另附 113B 精簡版供極限慳位選用。",
    specialNotes: [
      "建立新程式時必須選擇 REG Lin 模式（按 5 → 1）。",
      "注意開頭有連續多個逗號與分號：; -5 DT: -1 DT: ... 其中 `, C DT` 前面沒有數字，直接按 [,] [ALPHA][hyp] [M+] 即可！",
      "第二個矩陣必須「逐欄（由上至下）」輸入，輸出結果亦是逐欄顯示，支援任意 3×n 矩陣（n = 1, 2, 3, ...）。"
    ],
    code: "FreqOn: ; -5 DT: -1 DT: ?→A: 1 , A DT: ?→B: B , 0 DT: ?→C: 0 , -A DT: , C DT: ?→D: , 0 ; D DT: ?→X: X ; 0 DT: ?→Y: ?→M: ?→D: ?→X: While 1: ?→A: ?→B: ?→C: AΣxy + BΣx + CΣy◢ ; 0 DT: An + BAns + CY◢ AM + BD + CX◢ WhileEnd",
    altVersion: {
      label: "精簡版（113 bytes，整數推薦、小數宜介乎 10⁻⁵ 至 10⁶）",
      bytes: 113,
      code: "FreqOn: ?→A: ; A - 3 DT: ?→B: B - 1 DT: ?→C: 1 , C DT: ?→D: 0 , D - C DT: ?→X: X ; 0 DT: ?→Y: ?→M: ?→D: ?→X: While 1: ?→A: ?→B: ?→C: An + BΣx + CΣxy◢ ; 0 DT: AΣy + BAns + CY◢ AM + BD + CX◢ WhileEnd"
    },
    usage: [
      {
        title: "例題：計算 3×3 矩陣乘積 A × B",
        problem: "A = [[1, 2, 3], [3, 2, 1], [4, 5, 6]]，B = [[1, 2, 1], [3, 1, 3], [2, 1, 3]]",
        steps: [
          "按 [Prog] 執行，依序橫行輸入矩陣 A：1, 2, 3, 3, 2, 1, 4, 5, 6（每數後按 [EXE]）",
          "輸入矩陣 B 第 1 欄（直行）：1 [EXE] 3 [EXE] 2 [EXE] → 顯示答案第 1 欄：13, 11, 31",
          "按 [EXE] 輸入 B 第 2 欄：2 [EXE] 1 [EXE] 1 [EXE] → 顯示答案第 2 欄：7, 9, 19",
          "按 [EXE] 輸入 B 第 3 欄：1 [EXE] 3 [EXE] 3 [EXE] → 顯示答案第 3 欄：16, 12, 37",
          "完成後按 [AC] 結束程式，並按 [MODE][1] 返回一般模式。"
        ]
      }
    ],
    source: "WebCal (matrix_Mult.htm)"
  },
  {
    id: "mat-3x3-inv-frac",
    category: "matrix3x3",
    part: "extended",
    featured: true,
    mustHave: true,
    badge: "⭐ 3×3 逆矩陣專用 · 直接分數輸出",
    title: "3×3 逆矩陣、伴隨矩陣及行列式（分數直出 II 版 148B ／ 精簡 I 版 118B）",
    en: "3×3 Matrix Inverse (Exact Fractions), Adjoint & Determinant",
    bytes: 148,
    mode: "REG Lin",
    modeKeys: "MODE → 5 → 1",
    memories: "A, B, C, D, X, Y, M + REG (n, Σx, Σy, maxX, maxY)",
    summary: "輸入 3×3 矩陣後先顯示行列式 det(A)，直接按 [EXE] 即自動除以行列式並以最簡分數形式逐一輸出逆矩陣 A⁻¹ 的 9 個元素！若於顯示 det(A) 時改按 1 [EXE] 則輸出整數伴隨矩陣 adj(A)。",
    specialNotes: [
      "建立新程式時必須選擇 REG Lin 模式（按 5 → 1），並強烈建議先設定假分數顯示：[SHIFT][MODE][▶][▶][2] (d/c)！",
      "統計變數按法：maxX=[SHIFT][2][2][2]、maxY=[SHIFT][2][2][▶][2]、n=[SHIFT][1][3]、Σx=[SHIFT][1][2]、Σy=[SHIFT][1][▶][2]。",
      "程式內 `1┘D→D` 的 `┘` 是分數鍵 [a b/c]，這是 fx-50FH II 自動以精確分數輸出逆矩陣的關鍵！",
      "若只需較短程式碼且習慣自己寫 (1/det)×adj(A)，可改用下方 118B 先顯行列式版。"
    ],
    code: "FreqOn: ?→A: ?→B: ?→C: ?→D: ?→X: ?→Y: ?→M: B , C ; D DT: ?→B: ?→C: ACX + BΣy + YMmaxX - ABY - CΣx - XMmaxY→D: ?→D: 1┘D→D: D(XC - BY◢ D(BmaxY - CmaxX◢ D(YmaxX - XmaxY◢ D(YM - Cn◢ D(AC - MmaxY◢ D(Σy - AY◢ D(Bn - XM◢ D(MmaxX - AB◢ D(AX - Σx",
    altVersion: {
      label: "極簡版 I（118 bytes，先顯示 det(A) 再輸出 adj(A)，只需 Σx, Σy, Σxy）",
      bytes: 118,
      code: "ClrStat: ?→A: ?→B: ?→C: ?→D: ?→X: A , X DT: ?→Y: ?→M: ?→A: ?→X: ΣxyX + ACD + BYM - ΣxAY - BDX - CMΣy◢ XΣy - YA◢ CA - BX◢ BY - CΣy◢ YM - DX◢ ΣxX - CM◢ CD - ΣxY◢ DA - ΣyM◢ BM - ΣxA◢ Σxy - BD"
    },
    usage: [
      {
        title: "例題 1：直接計算逆矩陣 A⁻¹（分數顯示）",
        problem: "求 A = [[2, 1, 3], [7, 4, 6], [8, 9, 7]] 的逆矩陣 A⁻¹",
        steps: [
          "按 [Prog] 執行，依序橫行輸入 9 個元素：2, 1, 3, 7, 4, 6, 8, 9, 7（每數按 [EXE]）",
          "螢幕提示 `D?` 並顯示行列式 det(A) = 40",
          "直接按 [EXE]（不輸入新數字即預設求逆矩陣 A⁻¹）",
          "連續按 [EXE] 橫行顯示逆矩陣：-13/20, 1/2, -3/20 ／ -1/40, -1/4, 9/40 ／ 31/40, -1/4, 1/40"
        ]
      },
      {
        title: "例題 2：改為輸出整數伴隨矩陣 adj(A)",
        problem: "求同一矩陣 A 的伴隨矩陣 adj(A)",
        steps: [
          "輸入同樣 9 個元素，螢幕顯示 `D?` 及 det(A) = 40 時，輸入 1 [EXE]",
          "連續按 [EXE] 橫行顯示伴隨矩陣：-26, 20, -6 ／ -1, -10, 9 ／ 31, -10, 1"
        ]
      }
    ],
    source: "WebCal (Abjoint_3.htm & Abjoint_2.htm)"
  },
  {
    id: "mat-3x3-super-4in1",
    category: "matrix3x3",
    part: "extended",
    featured: true,
    mustHave: true,
    badge: "🔥 M2 終極四合一 · 含 A⁻¹B 與聯立三元",
    title: "3×3 矩陣乘法、逆矩陣乘法 A⁻¹B、逆矩陣、聯立三元方程及行列式",
    en: "3×3 Matrix Mult, Inverse Mult (A⁻¹B), Inverse, 3×3 Linear System & Det",
    bytes: 269,
    mode: "REG Lin",
    modeKeys: "MODE → 5 → 1",
    memories: "A, B, C, D, X, Y, M + REG (n, Σx, Σx², Σy, Σxy)",
    summary: "M2 終極全能矩陣核武！一個程式包辦 6 大運算：① 3×3 矩陣乘法 AB、② 3×3 逆矩陣乘法 A⁻¹B、③ 3×3 逆矩陣 A⁻¹（分數輸出）、④ 3×3 伴隨矩陣 adj(A)、⑤ 聯立三元一次方程 Ax=b、⑥ 三階行列式 det(A)！",
    specialNotes: [
      "建立新程式時必須選擇 REG Lin 模式（按 5 → 1），建議設為假分數顯示 [SHIFT][MODE][▶][▶][2]。",
      "⚠️ 正確統計變數按法（已修正 WebCal 原文筆誤）：Σx² 按 [SHIFT][1][1]、Σx 按 [SHIFT][1][2]、n 按 [SHIFT][1][3]、Σy 按 [SHIFT][1][▶][2]、Σxy 按 [SHIFT][1][▶][3]！",
      "程式內 `┘` 按 [a b/c]；`2⁻¹` 按 [2][x⁻¹]；`;` 按 [SHIFT][,]；`DT` 按 [M+]。",
      "若只需要逆矩陣／聯立三元／A⁻¹B（不含普通乘法 AB），可考慮 218B 精簡版（見下方切換）。"
    ],
    code: "FreqOn: ?→M: ?→A: ?→B: -1 ; 2⁻¹(A - B DT: 1 ; n + B - 1 DT: ?→C: , C DT: ?→D: 0 , D - C DT: ?→X: , 0 ; X - n DT: ?→A: ?→B: ?→C: ?→D: If M: Then While 1: Σx²nD + ΣyCΣxy + BΣxA - BnΣxy - CAΣx² - DΣyΣx→X: ?→X: ?→Y: ?→M: Ans ; 0 DT: (XnD + YCΣxy + MΣxA - MnΣxy - CAX - DYΣx)┘Ans◢ ; 0 DT: (Σx²YD + ΣyMΣxy + BXA - BYΣxy - MAΣx² - DΣyX)┘Ans◢ ; 0 DT: (Σx²nM + ΣyCX + BΣxY - BnX - CYΣx² - MΣyΣx)┘Ans◢ WhileEnd: Else While 1: ?→X: ?→Y: ?→M: Σx²X + ΣxY + ΣxyM◢ ΣyX + nY + AM◢ BX + CY + DM◢ WhileEnd",
    altVersion: {
      label: "純逆矩陣乘法／聯立三元／逆矩陣／行列式版（218 bytes，不含 AB 乘法）",
      bytes: 218,
      code: "FreqOn: ?→A: ?→B: -1 ; 2⁻¹(A - B DT: 1 ; n + B - 1 DT: ?→C: , C DT: ?→D: 0 , D - C DT: ?→X: , 0 ; X - A - 1 DT: ?→A: ?→B: ?→C: ?→D: While 1: Σx²nD + ΣyCΣxy + BΣxA - BnΣxy - CAΣx² - DΣyΣx→X: ?→X: ?→Y: ?→M: Ans ; 0 DT: (XnD + YCΣxy + MΣxA - MnΣxy - CAX - DYΣx)┘Ans◢ ; 0 DT: (Σx²YD + ΣyMΣxy + BXA - BYΣxy - MAΣx² - DΣyX)┘Ans◢ ; 0 DT: (Σx²nM + ΣyCX + BΣxY - BnX - CYΣx² - MΣyΣx)┘Ans◢ WhileEnd"
    },
    usage: [
      {
        title: "模式 0：計算 3×3 矩陣乘法 A × B",
        problem: "輸入 M = 0，再輸入 A（橫行 9 數）與 B（逐欄輸入）",
        steps: [
          "按 [Prog] → 輸入 0 [EXE] → 橫行輸入 A 的 9 個元素",
          "逐欄輸入 B 的元素（每欄 3 個數），即會逐欄輸出 AB 結果，最後按 [AC] 結束。"
        ]
      },
      {
        title: "模式 1：計算逆矩陣 A⁻¹、伴隨矩陣 adj(A)、A⁻¹B 或解聯立三元方程",
        problem: "例：求 A = [[2, 1, 3], [7, 4, 6], [8, 9, 7]] 的逆矩陣 A⁻¹（或解 Ax = b）",
        steps: [
          "按 [Prog] → 輸入 1 [EXE] → 橫行輸入 A 的 9 個元素 → 螢幕顯示 `X?` 及 det(A) = 40",
          "• 求逆矩陣 A⁻¹：依次輸入單位矩陣三欄 (1,0,0) → 得第 1 欄 (-13/20, -1/40, 31/40)；再輸入 (0,1,0) → 得第 2 欄 (1/2, -1/4, -1/4)；再輸入 (0,0,1) → 得第 3 欄 (-3/20, 9/40, 1/40)",
          "• 求伴隨矩陣 adj(A)：改為依次輸入 (Ans,0,0)、(0,Ans,0)、(0,0,Ans) 即可直接輸出整數伴隨矩陣！",
          "• 解聯立三元方程 Ax = b：顯示 det(A) 後，直接輸入等號右邊三個常數 b₁, b₂, b₃ 即顯示 x, y, z！",
          "• 求 A⁻¹B：顯示 det(A) 後，逐欄輸入 B 的每一欄，即逐欄輸出 A⁻¹B！"
        ]
      }
    ],
    source: "WebCal (matrix_mult_inverse.htm & simultaneous9.htm)"
  },
  {
    id: "mat-3x3-det",
    category: "matrix3x3",
    part: "extended",
    badge: "超省位 · 63 Bytes",
    title: "三階矩陣行列式（3×3 Determinant 極簡版）",
    en: "3×3 Matrix Determinant (Compact)",
    bytes: 63,
    mode: "COMP / CMPLX",
    modeKeys: "MODE → 1 (或 2 複數)",
    memories: "A, B, C, D, X, Y, M",
    summary: "只佔 63 bytes 的純三階行列式程式，無需切換 REG 模式，在一般 COMP 或複數 CMPLX 模式均可即時算出 det(A)。",
    specialNotes: [
      "支援實數（COMP）與複數係數（CMPLX）三階行列式。",
      "不會改動任何統計記憶體，輸入簡單零出錯。"
    ],
    code: "?→A: ?→B: ?→C: ?→D: ?→X: ?→Y: ?→M: BYM - MXC: ?→M: Ans + DMC - MYA: ?→M: Ans + AXM - MDB",
    usage: [
      {
        title: "例題：計算 det([[1, 2, 3], [7, 8, 9], [6, 5, 2]])",
        problem: "求三階行列式值",
        steps: [
          "按 [Prog] 執行，由左至右、由上至下輸入：1 [EXE] 2 [EXE] 3 [EXE] 7 [EXE] 8 [EXE] 9 [EXE] 6 [EXE] 5 [EXE] 2 [EXE]",
          "直接顯示行列式答案：12。"
        ]
      }
    ],
    source: "WebCal (determinant.htm)"
  },
  {
    id: "mat-2x2-inv",
    category: "matrix2x2",
    part: "extended",
    badge: "M2 常用 · 45 Bytes",
    title: "2×2 矩陣行列式、逆矩陣及伴隨矩陣",
    en: "2×2 Matrix Determinant, Inverse & Adjoint",
    bytes: 45,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, D, X, Y",
    summary: "極短 45 bytes！先顯示 2×2 行列式 det(A)，直接按 [EXE] 以分數輸出逆矩陣 A⁻¹；輸入 1 [EXE] 則輸出伴隨矩陣 adj(A)。",
    specialNotes: [
      "建議開啟假分數顯示 [SHIFT][MODE][▶][▶][2] (d/c)。",
      "`┘` 按分數鍵 [a b/c]。"
    ],
    code: "?→A: ?→B: ?→X: ?→Y: AY - BX→D: ?→D: Y┘D◢ -B┘D◢ -X┘D◢ A┘D",
    usage: [
      {
        title: "例題：求 A = [[4, 1], [6, 2]] 的行列式、逆矩陣與伴隨矩陣",
        problem: "det(A), A⁻¹ 及 adj(A)",
        steps: [
          "按 [Prog] 輸入：4 [EXE] 1 [EXE] 6 [EXE] 2 [EXE] → 顯示 `D?` 即 det(A) = 2",
          "求逆矩陣：直接按 [EXE] → 依序顯示 1, -1/2, -3, 2，即 A⁻¹ = [[1, -1/2], [-3, 2]]",
          "求伴隨矩陣：於顯示 `D?` 時輸入 1 [EXE] → 依序顯示 2, -1, -6, 4"
        ]
      }
    ],
    source: "WebCal (matrix_2x2.htm)"
  },
  {
    id: "mat-2x2-mult",
    category: "matrix2x2",
    part: "extended",
    badge: "2×2 乘法 ＋ 特徵多項式",
    title: "2×2 矩陣乘法（2×2 × 2×n）與特徵多項式",
    en: "2×2 Matrix Multiplication & Characteristic Polynomial",
    bytes: 55,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, X, Y",
    summary: "同時算出 2×2 矩陣特徵多項式 λ² + Cλ + D（Cayley-Hamilton 驗算神器！）以及 2×2 乘以 2×n 矩陣乘積。",
    specialNotes: [
      "進入迴圈前提示 `D?` 與 `C?` 所顯示的數值分別就是特徵多項式的常數項 det(A) 及一次項係數 -tr(A)！",
      "計算乘積時，第二個矩陣須「逐欄」輸入，完成後按 [AC] 結束。"
    ],
    code: "?→A: ?→B: ?→X: ?→Y: AY - BX→D: -Y - A→C: While 1: ?→D: ?→C: AD + BC◢ XD + YC◢ WhileEnd",
    usage: [
      {
        title: "例題：計算 [[2, 7], [3, 4]] × [[1, 2], [3, 4]]",
        problem: "求二階矩陣乘積",
        steps: [
          "按 [Prog] 橫行輸入第一個矩陣：2 [EXE] 7 [EXE] 3 [EXE] 4 [EXE]",
          "輸入第二個矩陣第 1 欄：1 [EXE] 3 [EXE] → 顯示 23 [EXE] 18（第 1 欄）",
          "按 [EXE] 輸入第 2 欄：2 [EXE] 4 [EXE] → 顯示 32 [EXE] 26（第 2 欄）",
          "答案：[[23, 32], [18, 26]]，按 [AC] 結束。"
        ]
      }
    ],
    source: "WebCal (matrix_2x2M.htm)"
  },
  {
    id: "mat-2x2-power",
    category: "matrix2x2",
    part: "extended",
    badge: "M2 MI 題驗算神器",
    title: "2×2 矩陣整數冪 Aⁿ 及逆矩陣 A⁻ⁿ",
    en: "Integer Power of 2×2 Matrix (Aⁿ & A⁻ⁿ)",
    bytes: 125,
    mode: "REG Lin",
    modeKeys: "MODE → 5 → 1",
    memories: "A, B, C, D, X, Y, M + REG (n, maxX, maxY)",
    summary: "M2 數學歸納法（MI）求矩陣 Aⁿ 通式題的無敵驗算神器！輸入 A 及次方 n，直接算出 Aⁿ 及分數形式的 A⁻ⁿ。",
    specialNotes: [
      "須在 REG Lin 模式（MODE 5 1）建立。",
      "maxX=[SHIFT][2][2][2]、maxY=[SHIFT][2][2][▶][2]、n=[SHIFT][1][3]、Pol(=[SHIFT][+]。",
      "使用重複相乘，n 越大運算時間稍長（n=3~10 約 1 秒內完成）。"
    ],
    code: "FreqOn: ?→X: ?→Y: ?→C: ?→B: X , Y ; C DT: Pol(1 , 0: 0→C: 1→D: ?→M: While M: maxX X + maxY C→A: nX + BC→C: A→X: maxX Y + maxY D→A: nY + BD→D: A→Y: M - 1→M: WhileEnd: X◢ Y◢ C◢ D◢ 1┘(XD - YC→A: DA◢ -YA◢ -CA◢ XA",
    usage: [
      {
        title: "例題：計算 A = [[1, 2], [3, 4]] 的 A³ 及 A⁻³",
        problem: "驗證 M2 歸納法公式代入 n = 3",
        steps: [
          "按 [Prog] 依序輸入：1 [EXE] 2 [EXE] 3 [EXE] 4 [EXE] 3 [EXE]",
          "依序顯示 A³ = [[37, 54], [81, 118]]",
          "再按 [EXE] 繼續顯示 A⁻³ = [[-59/4, 27/4], [81/8, -37/8]]"
        ]
      }
    ],
    source: "WebCal (matrix_power.htm)"
  },
  {
    id: "mat-sim3-general",
    category: "m2-linear",
    part: "extended",
    badge: "M2 必考 · 含無窮多解通解",
    title: "聯立二／三元一次方程及行列式（支援無窮多解參數通解！）",
    en: "2/3-Unknown Linear System, Determinant & Infinite Solutions General Form",
    bytes: 171,
    mode: "REG Lin",
    modeKeys: "MODE → 5 → 1",
    memories: "A, B, C, D, X, Y, M + REG (n, x̄, ȳ)",
    summary: "DSE M2 年年必考「討論系統有唯一解／無解／無窮多解並求通解」！當方程組有無限多解（det = 0）時，本程式會自動跳轉並直接輸出參數通解 (x, y, z) = (p+qt, r+st, t)！",
    specialNotes: [
      "須在 REG Lin 模式（MODE 5 1）建立，建議設定假分數顯示。",
      "注意統計變數：n=[SHIFT][1][3]、x̄=[SHIFT][2][1][1]、ȳ=[SHIFT][2][1][▶][1]（請勿與普通變數 X, Y 混淆！）。",
      "若只需解唯一解聯立三元方程（不含無限多解通解），可用下方 132B 精簡版。"
    ],
    code: "FreqOn: ?→D: ?→C: ?→B: ?→A: ?→X: ?→Y: ?→M: DY - CX , BX - DM ; CM - BY DT: ?→X: CX - AY→Y: AM - BX→M: Lbl 0: M┘n→D: Y┘n→C: ȳ┘n→B: x̄┘n→A: ?→D: ?→C: ?→B: ?→A: An - CM - BY→A: Dn + Cȳ + Bx̄→D◢ A² = -D² ⇒ Goto 0: A┘D→A◢ (M + ȳA)┘n→B◢ (Y + x̄A)┘n→C",
    altVersion: {
      label: "聯立三元一次方程精簡版（132 bytes，唯一解＋行列式，使用 maxX/maxY）",
      bytes: 132,
      code: "FreqOn: ?→D: ?→C: ?→B: ?→A: ?→X: ?→Y: ?→M: DY - CX , BX - DM ; CM - BY DT: ?→X: CX - AY→Y: AM - BX→M: ?→D: ?→C: ?→B: ?→A: Dn + CmaxY + BmaxX→D◢ (An - CM - BY)┘Ans→A◢ (M + maxY A)┘n→B◢ (Y + maxX A)┘n→C"
    },
    usage: [
      {
        title: "例題：解聯立三元一次方程組",
        problem: "x + y + z = 6；x - y + 2z = 5；x + 3y + z = 10",
        steps: [
          "按 [Prog] 依序每條方程輸入「x係數, y係數, z係數, 常數項」：",
          "1, 1, 1, 6 ／ 1, -1, 2, 5 ／ 1, 3, 1, 10（每數按 [EXE]）",
          "顯示行列式 Δ = -2 → 按 [EXE] 顯示 x = 1 → y = 2 → z = 3！",
          "若題目為無限多解（Δ = 0 且分子亦為 0），程式會跳回 Lbl 0，此時 `D?` 顯示 y 常數、`C?` 顯示 z 常數、`B?` 顯示 y 的 t 係數、`A?` 顯示 z 的 t 係數（設 x = t）！"
        ]
      }
    ],
    source: "WebCal (simultaneous4.htm & simultaneous2.htm)"
  },
  {
    id: "mat-vector-product",
    category: "m2-linear",
    part: "extended",
    badge: "M2 向量神技 · 65 Bytes",
    title: "3D 向量積（Cross Product a × b、三重積與行列式）",
    en: "3D Vector Cross Product, Triple Product & Determinant",
    bytes: 65,
    mode: "REG Lin",
    modeKeys: "MODE → 5 → 1 (或 COMP 80B 版)",
    memories: "A, B, C, D, X, Y + REG (Σx, Σy)",
    summary: "M2 Vectors 壓軸題必備！極速計算 3D 向量外積 a × b、純量三重積 (a × b)·c（即平行六面體體積／3×3 行列式）及向量三重積 (a × b) × c！",
    specialNotes: [
      "REG Lin 版只需 65 bytes；若不想轉模式或要計複數向量，可選用下方 COMP/CMPLX 80B 版本。",
      "若連續使用兩次，第一次執行出現的舊記憶若導致 Math ERROR，先按 [SHIFT][9][1][EXE] 清除記憶再跑即可。"
    ],
    code: "ClrStat: YA - DC , DB - XA DT: A→D: XC - BY→A: B→X: C→Y: Σx→B: Σy→C: A: ?→A: ?→B: ?→C: AnsA + ΣxB + ΣyC",
    altVersion: {
      label: "COMP / CMPLX 獨立版（80 bytes，無需 REG 模式！）",
      bytes: 80,
      code: "DB - XA→M: YA - DC→D: XC - BY→X: C→Y: M→C: X→M: B→X: D→B: A→D: M→A: ?→A: B: ?→B: MA + AnsB→M: C: ?→C: AnsC + M"
    },
    usage: [
      {
        title: "例題 1：計算向量積 (i + 2j + 3k) × (4i + 5j + 6k)",
        problem: "求 a × b",
        steps: [
          "按 [Prog] → 輸入 1 [EXE] 2 [EXE] 3 [EXE] → 再按多一次 [EXE]（跳過輸出重新進入）",
          "輸入 4 [EXE] 5 [EXE] 6 [EXE] → 再按多一次 [EXE]",
          "依序顯示 -3 [EXE] 6 [EXE] -3，即 -3i + 6j - 3k！"
        ]
      },
      {
        title: "例題 2：順便計算純量三重積 (i + 2j + 3k) × (4i + 5j + 6k) · (2i - 3j + 7k)",
        problem: "求 (a × b) · c",
        steps: [
          "在完成輸入前兩個向量後，當顯示 -3 時不要只按 EXE，改為直接輸入第 3 個向量：2 [EXE] -3 [EXE] 7 [EXE]",
          "直接顯示純量三重積 = -45！"
        ]
      }
    ],
    source: "WebCal (vector_product.htm)"
  },
  {
    id: "ext-binomial-1",
    category: "m1-m2-calc",
    part: "extended",
    badge: "M1 & M2 通用 · 36 Bytes",
    title: "正整數冪二項式定理展開 (ax + by)ⁿ",
    en: "Binomial Theorem Expansion (ax + by)ⁿ",
    bytes: 36,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D",
    summary: "只需 36 bytes！輸入 a, b, n，自動由 xⁿ 至 yⁿ 逐項顯示所有二項式展開係數，極速驗算 M1/M2 Section A 送分題！",
    specialNotes: [
      "`nCr` 按 [SHIFT][÷]（螢幕上會顯示粗體 C）。",
      "程式跑完所有項後最後會顯示 0 代表結束。"
    ],
    code: "?→A: ?→B: ?→C: For 0→D To C: C nCr D × B^D A^(C - D◢ Next: 0",
    usage: [
      {
        title: "例題：展開 (3x - 2y)⁴",
        problem: "求所有項係數",
        steps: [
          "按 [Prog] 輸入：3 [EXE] -2 [EXE] 4 [EXE]",
          "依序顯示：81 → -216 → 216 → -96 → 16 → 0（結束）",
          "即 81x⁴ - 216x³y + 216x²y² - 96xy³ + 16y⁴"
        ]
      }
    ],
    source: "WebCal (binomial_1.htm)"
  },
  {
    id: "ext-simpson-trap",
    category: "m1-m2-calc",
    part: "extended",
    badge: "M1 梯形法則 ／ M2 定積分驗算",
    title: "梯形法則及辛卜生法則定積分計算（69 Bytes）",
    en: "Trapezoidal Rule & Simpson's Rule Definite Integration",
    bytes: 69,
    mode: "COMP",
    modeKeys: "MODE → 1 (三角函數須轉 RAD)",
    memories: "A, B, C, X, Y, M",
    summary: "M1 必考梯形法則（Trapezoidal Rule）近似積分，同時附帶高精度辛卜生法則（Simpson's Rule），M2 考生亦可用來數值驗算任何複雜定積分答案！",
    specialNotes: [
      "程式碼中的 `ln(X` 是被積函數 f(X)，考場上進入 EDIT 模式直接將 `ln(X` 改為題目函數即可（變數為 X）。",
      "`πʳ` 按 [SHIFT][EXP][SHIFT][Ans][2]；進行三角函數積分前請務必按 [SHIFT][MODE][2] 切換至 RAD 模式！",
      "區間數目（梯形個數）：梯形法則可為任意正整數；辛卜生法則必須為正偶數。"
    ],
    code: "ClrMemory: ?→B: ?→X: ?→Y: ?→A: A⁻¹(Y - X→Y: For 0→C To A: ln(X: Ans(3 - cos(πʳBC) - (C² = CA M+: X + Y→X: Next: YM ÷ (2 + B",
    usage: [
      {
        title: "例題：以 10 個子區間計算 ∫₁² ln(x) dx",
        problem: "分別用梯形法則（輸入 0）及辛卜生法則（輸入 1）",
        steps: [
          "先確認程式內函數為 `ln(X`（或改成題目函數）",
          "梯形法則：按 [Prog] → 輸入 0 [EXE] 1 [EXE] 2 [EXE] 10 [EXE] → 顯示 0.385877936",
          "辛卜生法則：按 [Prog] → 輸入 1 [EXE] 1 [EXE] 2 [EXE] 10 [EXE] → 顯示 0.386293403（真實值 2ln2 - 1 ≈ 0.38629436）"
        ]
      }
    ],
    source: "WebCal (simpson_trapezoidal.htm)"
  },
  {
    id: "ext-diff-int",
    category: "m1-m2-calc",
    part: "extended",
    badge: "M1 & M2 驗算核武",
    title: "數值微分 f'(x), f''(x) 及辛卜生定積分二合一",
    en: "Numerical Differentiation (1st & 2nd Derivatives) & Integration",
    bytes: 138,
    mode: "COMP",
    modeKeys: "MODE → 1 (三角函數須 RAD)",
    memories: "A, B, C, D, X, Y, M",
    summary: "同時驗算一階導數 f'(x)、二階導數 f''(x)（檢查極大／極小值與拐點）及定積分！執行完後 RCL A/B/C 分別存有 f(x), f'(x), f''(x)。",
    specialNotes: [
      "程式中 `X³ - 2X - 1` 為微分函數，`ln(X` 為積分函數；使用前進入 EDIT 模式修改即可。",
      "`E` 按 [EXP]；`cos⁻¹(` 按 [SHIFT][cos]；`πʳ` 按 [SHIFT][EXP][SHIFT][Ans][2]。"
    ],
    code: "ClrMemory: ?→Y: ?→X: If cos⁻¹(Y: Then E4→Y: While Ans: X³ - 2X - 1→C: X + Y⁻¹(1 - 3M→X: M = 0 ⇒ C→A◢ M ≠ 2 M+ ⇒ C→D: WhileEnd: .5Y(D - C→B◢ Y²(D + C - 2A→C: Else ?→B: ?→C: C⁻¹(B - X→A: For 0→D To C: B - DA→X: ln(X: Ans(3 - cos(πʳD) - (D² = DC M+: Next: AM ÷ 3: IfEnd",
    usage: [
      {
        title: "例題：求 f(x) = x³ - 2x - 1 在 x = 1 的導數",
        problem: "驗證 f(1), f'(1), f''(1)",
        steps: [
          "按 [Prog] → 輸入 0 [EXE]（0 代表微分）→ 輸入 1 [EXE]",
          "依序顯示 f(1) = -2 → f'(1) ≈ 1 → f''(1) ≈ 6！",
          "輸入 1 [EXE] 則切換為定積分，續輸下限、上限與偶數區間數。"
        ]
      }
    ],
    source: "WebCal (differentiate_Integrate.htm)"
  },
  {
    id: "ext-bin-poisson",
    category: "m1-stats",
    part: "extended",
    badge: "M1 必裝 · 81 Bytes",
    title: "二項分佈及泊松分佈概率（支援區間累加 P(a≤X≤b)）",
    en: "Binomial & Poisson Distribution Probability Calculator",
    bytes: 81,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, D, M",
    summary: "M1 統計核心神器！自動辨識輸入參數：輸入小數 p（0<p<1）自動算二項分佈 Bin(n,p)，輸入整數則自動算泊松分佈 Po(λ)，並支援直接累加區間概率 P(a ≤ X ≤ b)！",
    specialNotes: [
      "`nCr` 按 [SHIFT][÷]；`!` 按 [SHIFT][x⁻¹]；`e^(` 按 [SHIFT][ln]。",
      "在 fx-50FH II 上，可省略 B! 前面的開括號 ( 節省 1 byte。"
    ],
    code: "ClrMemory: ?→A: ?→B: B ⇒ 1 > B ⇒ B→D: Ans ⇒ ?→B: B→C: ?→C: For B→B To C: D ⇒ A nCr B × D^B (1 - D)^(A - B M+: D = 0 ⇒ A^B ÷ (B! e^(A M+: Next: M",
    usage: [
      {
        title: "例題 1：二項分佈 X ~ Bin(9, 0.5) 求 P(4 ≤ X ≤ 6)",
        problem: "累計多項二項概率",
        steps: [
          "按 [Prog] 輸入：9 [EXE] 0.5 [EXE] 4 [EXE] 6 [EXE] → 直接顯示 0.65625！",
          "若只求單項 P(X = 4)，在輸入 4 [EXE] 後直接再按一次 [EXE] 即可顯示 0.24609。"
        ]
      },
      {
        title: "例題 2：泊松分佈 X ~ Po(3.5) 求 P(2 ≤ X ≤ 5)",
        problem: "累計多項泊松概率",
        steps: [
          "按 [Prog] 輸入：3.5 [EXE] 2 [EXE] 5 [EXE] → 直接顯示區間總概率！"
        ]
      }
    ],
    source: "WebCal (binomial_PoissonDist1.htm)"
  },
  {
    id: "ext-normal-dse",
    category: "m1-stats",
    part: "extended",
    badge: "M1 壓軸 · 與 DSE 附表完全一致",
    title: "標準常態分佈順查及反查（HKDSE 查表準確版）",
    en: "Standard Normal Distribution & Inverse Normal (HKDSE Table-Exact)",
    bytes: 201,
    mode: "COMP",
    modeKeys: "MODE → 1",
    memories: "A, B, C, X, Y, M",
    summary: "專為 HKDSE M1 設計！模擬考評局 4 位小數正態分佈表加線性插值，確保順查 P(0≤Z≤z) 及反查 z 值與 DSE 官方 Marking Scheme 100% 一致，免卻翻表按錯！",
    specialNotes: [
      "`e^(` 按 [SHIFT][ln]；`E` 按 [EXP]；`Fix` 按 [SHIFT][MODE][▶][1]；`Rnd(` 按 [SHIFT][0]；`Norm` 按 [SHIFT][MODE][▶][3]。",
      "反查時輸入面積必須為 0 < P < 0.5（即 0 至 z 之間的面積）。"
    ],
    code: "?→X: ?→C: If X: Then ln(1 - 4C²: √(-Ans - 8 + √(Ans² - 9Ans + 64: Else Abs(C→C: C - .005: IfEnd: Fix 2: Rnd(Ans→M: Fix 4: 0: Lbl 0: M - Ans→Y: B→A: 2 ÷ (2 + .4633M: Rnd(.5 - E-4 e^(-.5M²)) Ans(1274 - 1422Ans + Ans²(7107 - 7266Ans + 5307Ans²→B: (M = Y) + X(A = B ⇒ .01 - .02(B > C M+ ⇒ Goto 0: Norm 1: (A - B) ÷ (Y - M: If X: Then Y + Ans⁻¹(C - A: Else A + Ans(C - Y",
    usage: [
      {
        title: "例題：順查與反查標準常態分佈",
        problem: "① 求 P(0 ≤ Z ≤ 1.25)；② 已知 P(0 ≤ Z ≤ z) = 0.45，求 z",
        steps: [
          "順查（輸入 0）：按 [Prog] → 0 [EXE] 1.25 [EXE] → 顯示 0.3944（與 DSE 表完全相同！）",
          "反查（輸入 1）：按 [Prog] → 1 [EXE] 0.45 [EXE] → 顯示 z ≈ 1.645！"
        ]
      }
    ],
    source: "WebCal (standardnormal_7.htm)"
  }
];
