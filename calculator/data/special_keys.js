/* ==========================================================================
   CASIO fx-50FH II (HKEAA APPROVED) 特別指令、符號按法、基礎操作與內置公式資料庫
   參考資料：WebCal (webcal.freetzi.com) & GJ Maths (gjmaths.hk)
   ========================================================================== */

window.CALC_META = {
  model: "CASIO fx-50FH II",
  approval: "HKEAA APPROVED（香港考評局准用型號）",
  totalBytes: 680,
  slots: 4,
  memories: ["A", "B", "C", "D", "X", "Y", "M"],
  modes: [
    { code: "MODE 1", name: "COMP", desc: "一般基本運算模式（大多數必修程式均用此模式）", color: "teal" },
    { code: "MODE 2", name: "CMPLX", desc: "複數運算模式（一元二次／三次複數根、複數聯立方程）", color: "violet" },
    { code: "MODE 3", name: "BASE", desc: "進制轉換模式（DEC / HEX / BIN / OCT）", color: "indigo" },
    { code: "MODE 4", name: "SD", desc: "單變數統計模式（標準差 σx、平均值 x̄）", color: "emerald" },
    { code: "MODE 5 1", name: "REG Lin", desc: "線性回歸模式（3×3 矩陣乘法、3×3 逆矩陣、四心程式必選！）", color: "crimson" },
    { code: "MODE 6", name: "PRGM", desc: "程式編寫與管理模式（1: EDIT 編輯 / 2: RUN 執行 / 3: DEL 刪除）", color: "amber" }
  ],
  basics: [
    {
      title: "1. 如何輸入新 Program（編寫程式）",
      steps: [
        "按 [MODE] → [6] (PRGM) → [1] (EDIT)",
        "按 [1] / [2] / [3] / [4] 選擇要儲存的程式槽位（Prog 1 至 Prog 4）",
        "選擇該程式所需的運算模式：[1] COMP、[2] CMPLX、[3] BASE、[4] SD，或按 [5] → [1] 選用 REG Lin（3×3 矩陣及四心程式必選！）",
        "依照網頁程式碼逐鍵輸入；系統會即時於上方顯示剩餘可用 Bytes（總容量 680 bytes）",
        "輸入完成後直接按 [AC] 或 [MODE] [1] 返回正常模式（程式會自動儲存！）"
      ]
    },
    {
      title: "2. 執行 Program 與中途退出",
      steps: [
        "執行程式：直接按 [Prog] 鍵，再按 [1] / [2] / [3] / [4] 即可啟動",
        "輸入數值：螢幕出現變數提示（如 A?）時輸入數字再按 [EXE]",
        "查看結果：遇到 ◢ (顯示暫停) 會停在結果畫面，按 [EXE] 繼續顯示下一個答案",
        "提前結束：若已取得所需答案（或進入無限迴圈 While 1 如矩陣乘法），按 [AC] 或 [ON] 終止程式",
        "還原模式：執行完 REG Lin 或 CMPLX 程式後，建議按 [MODE] [1] 返回正常 COMP 模式，以免影響普通計算"
      ]
    },
    {
      title: "3. 修改、插入、刪除與除錯秘訣",
      steps: [
        "繼續修改：按 [MODE] [6] [1] 進入該 Prog，用中央圓盤方向鍵 [◀] [▶] [▲] [▼] 移動光標（按 [▼] 可直達程式最尾！）",
        "插入字元：按 [SHIFT] [DEL] (INS) 進入插入模式，避免覆蓋後方原有程式碼",
        "刪除單字：將光標移至錯字上按 [DEL]；⚠️ 切勿誤按 [AC]（會退出編輯）",
        "刪除整個 Program：按 [MODE] [6] [3] (DEL) → 按 [1]~[4]（刪除後無法復原！）",
        "強烈建議預先設定假分數顯示：按 [SHIFT] [MODE] [▶] [▶] [2] (d/c)，讓逆矩陣與方程答案直接顯示為精確假分數（如 -13/20）而非帶分數！"
      ]
    },
    {
      title: "4. 為什麼 3×3 矩陣程式必須使用 REG Lin 模式？",
      steps: [
        "CASIO fx-50FH II 只有 7 個普通變數（A, B, C, D, X, Y, M），但一個 3×3 矩陣本身就有 9 個元素！",
        "WebCal 經典神技是開啟 REG Lin 模式＋ FreqOn，利用統計暫存器 n、Σx、Σx²、Σy、Σxy、maxX、maxY 作為「隱藏額外記憶體」",
        "輸入程式前一定要先選 MODE 5 → 1 (REG Lin)，否則無法按出 FreqOn、DT (M+) 及藍色統計變數！",
        "若執行矩陣程式出現異常或 Math ERROR，先按 [MODE] [1] 再按 [SHIFT] [9] [1] [EXE] 清除記憶，再重新執行即可"
      ]
    }
  ],
  presets: [
    {
      id: "m2-matrix",
      name: "M2 矩陣＋必修全能配裝（推薦！）",
      badge: "M2 + Core 必備",
      desc: "一機兼顧 3×3 矩陣乘法、3×3 逆矩陣／伴隨矩陣／行列式、聯立三元方程、一元二次＋聯立二元、三角形四心與圓直線交點！",
      programIds: ["mat-3x3-all-in-one", "comp-quad-sim2", "comp-four-centre-circle", "comp-circle-line-1"]
    },
    {
      id: "m2-matrix-max",
      name: "M2 終極矩陣專攻配裝（四合一逆矩陣乘法）",
      badge: "M2 專攻 5**",
      desc: "裝載四合一 3×3 矩陣核武（A×B、A⁻¹B、A⁻¹、聯立三元、det）＋ 向量積 ＋ 二項式展開 ＋ 一元二次方程，留足空間！",
      programIds: ["mat-3x3-super-4in1", "mat-vector-product", "comp-quad-std", "ext-binomial-1"]
    },
    {
      id: "m2-separate",
      name: "M2 獨立高精度 3×3 乘法＋獨立分數逆矩陣",
      badge: "小數高精度",
      desc: "若你需要對小數矩陣進行高精度 3×3 乘法（125B 準確版）＋ 分數輸出 3×3 逆矩陣（148B）＋ 向量積 ＋ 一元二次方程。",
      programIds: ["mat-3x3-mult-exact", "mat-3x3-inv-frac", "mat-vector-product", "comp-quad-std"]
    },
    {
      id: "core-5star",
      name: "數學必修 Core 5** 四大神級配裝",
      badge: "Core 必修王道",
      desc: "Paper 1 & 2 全覆蓋：一元二次＋聯立二元、四心＋外接圓、圓與直線交點、正弦餘弦解三角形！",
      programIds: ["comp-quad-sim2", "comp-four-centre-circle", "comp-circle-line-1", "comp-sin-cos-area"]
    },
    {
      id: "m1-combo",
      name: "M1 微積分與統計＋必修配裝",
      badge: "M1 + Core",
      desc: "涵蓋 DSE 準確版正態分佈順反查、二項＋泊松分佈、梯形法則積分、一元二次＋聯立二元！",
      programIds: ["ext-normal-dse", "ext-bin-poisson", "ext-simpson-trap", "comp-quad-sim2"]
    }
  ]
};

/* ==========================================================================
   特別指令與符號按法完整對照表（同時用於點擊程式碼中的符號即時查詢！）
   ========================================================================== */
window.SPECIAL_KEY_GROUPS = [
  {
    id: "prog-core",
    title: "程式核心指令（輸入、賦值、分段、暫停）",
    en: "Core Program Commands",
    badge: "最常用",
    color: "teal",
    items: [
      { sym: "?", keys: ["Prog", "1"], alt: "或 SHIFT 3 1", desc: "輸入提示（執行時暫停等待輸入數值）" },
      { sym: "→", keys: ["Prog", "2"], alt: "或 SHIFT RCL / SHIFT 3 2", desc: "儲存數值至指定變數（例如 ?→A）" },
      { sym: ":", keys: ["EXE"], alt: "或 Prog 3 / SHIFT 3 3", desc: "指令分隔符號（代表一條語句結束）" },
      { sym: "◢", keys: ["Prog", "4"], alt: "或 SHIFT 3 4", desc: "顯示暫停（執行至此會顯示結果並暫停，按 EXE 繼續）" },
      { sym: "ClrMemory", keys: ["SHIFT", "9", "1"], alt: "COMP/CMPLX 模式", desc: "清除全部變數記憶（A~D, X, Y, M 歸零）" },
      { sym: "Ans", keys: ["Ans"], alt: "獨立鍵", desc: "引用上一步驟剛算出的答案（省記憶體神技）" }
    ]
  },
  {
    id: "logic",
    title: "邏輯條件與比較符號",
    en: "Logic & Comparisons",
    badge: "條件判斷",
    color: "amber",
    items: [
      { sym: "⇒", keys: ["Prog", "▶", "1"], alt: "或 SHIFT 3 ▶ 1", desc: "條件觸發（若左邊成立/非零，則執行右邊一句）" },
      { sym: "=", keys: ["Prog", "▶", "2"], alt: "或 SHIFT 3 ▶ 2", desc: "等於比較（成立回傳 1，不成立回傳 0）" },
      { sym: "≠", keys: ["Prog", "▶", "3"], alt: "或 SHIFT 3 ▶ 3", desc: "不等於比較" },
      { sym: ">", keys: ["Prog", "▶", "▶", "1"], alt: "或 SHIFT 3 ▶ ▶ 1", desc: "大於比較" },
      { sym: "<", keys: ["Prog", "▶", "▶", "2"], alt: "或 SHIFT 3 ▶ ▶ 2", desc: "小於比較" },
      { sym: "≧", keys: ["Prog", "▶", "▶", "3"], alt: "或 SHIFT 3 ▶ ▶ 3", desc: "大於或等於比較" },
      { sym: "≦", keys: ["Prog", "▶", "▶", "4"], alt: "或 SHIFT 3 ▶ ▶ 4", desc: "小於或等於比較" }
    ]
  },
  {
    id: "flow",
    title: "流程控制指令（迴圈與分支）",
    en: "Control Flow (Loops & Branching)",
    badge: "進階結構",
    color: "indigo",
    items: [
      { sym: "Goto", keys: ["Prog", "▶", "▶", "▶", "1"], alt: "跳轉至 Lbl", desc: "無條件跳至指定標籤（例如 Goto 0）" },
      { sym: "Lbl", keys: ["Prog", "▶", "▶", "▶", "2"], alt: "標籤 0~9", desc: "設定跳轉目標標籤（例如 Lbl 0）" },
      { sym: "While", keys: ["Prog", "▶", "▶", "▶", "▶", "1"], alt: "迴圈開始", desc: "條件為真時重複執行（While 1 代表無限循環）" },
      { sym: "WhileEnd", keys: ["Prog", "▶", "▶", "▶", "▶", "2"], alt: "迴圈結束", desc: "配合 While 結束迴圈區塊" },
      { sym: "If", keys: ["Prog", "◀", "1"], alt: "分支開始", desc: "條件判斷開始（按 Prog 再按左方向鍵最快！）" },
      { sym: "Then", keys: ["Prog", "◀", "2"], alt: "條件成立", desc: "If 條件成立時執行的語句起點" },
      { sym: "Else", keys: ["Prog", "◀", "◀", "1"], alt: "否則", desc: "If 條件不成立時執行的分支" },
      { sym: "IfEnd", keys: ["Prog", "◀", "◀", "2"], alt: "分支結束", desc: "結束 If...Then...(Else) 區塊" },
      { sym: "For", keys: ["Prog", "◀", "◀", "◀", "1"], alt: "計數迴圈", desc: "計數迴圈起點（例：For 0→D To C）" },
      { sym: "To", keys: ["Prog", "◀", "◀", "◀", "2"], alt: "終止值", desc: "指定 For 迴圈終止數值" },
      { sym: "Step", keys: ["Prog", "◀", "◀", "◀", "3"], alt: "步長", desc: "指定 For 迴圈每次遞增量（預設為 1）" },
      { sym: "Next", keys: ["Prog", "◀", "◀", "◀", "◀", "1"], alt: "下一次", desc: "結束 For 迴圈並進入下一次迭代" },
      { sym: "Break", keys: ["Prog", "◀", "◀", "◀", "◀", "2"], alt: "強制跳出", desc: "立即跳出目前的 For / While 迴圈" }
    ]
  },
  {
    id: "stat-reg",
    title: "統計與回歸指令（3×3 矩陣 & 四心程式必用！）",
    en: "REG Lin / STAT Hidden Memory Keys",
    badge: "矩陣核心",
    color: "crimson",
    items: [
      { sym: "FreqOn", keys: ["SHIFT", "MODE", "◀", "◀", "1"], alt: "須先在 REG Lin 模式", desc: "開啟頻數欄並清空統計記憶（3×3 矩陣與四心程式必備起手式！）" },
      { sym: "FreqOff", keys: ["SHIFT", "MODE", "◀", "◀", "2"], alt: "關閉頻數", desc: "關閉統計數據頻數欄" },
      { sym: "ClrStat", keys: ["SHIFT", "9", "1"], alt: "須在 SD/REG 模式", desc: "清除統計暫存器（在 SD/REG 模式下 SHIFT 9 1 會顯示 ClrStat）" },
      { sym: ";", keys: ["SHIFT", ","], alt: "頻數分隔符", desc: "輸入數據頻數分隔符號（例：x , y ; freq DT）" },
      { sym: ",", keys: [","], alt: "鍵盤直接按 ,", desc: "分隔 x 與 y 數據（或 Pol( / Rec( 參數）" },
      { sym: "DT", keys: ["M+"], alt: "在 SD/REG 模式下按 M+", desc: "將數據寫入統計記憶體（編輯 REG 程式時按 M+ 會自動顯示 DT）" },
      { sym: "Σx²", keys: ["SHIFT", "1", "1"], alt: "S-SUM → 1", desc: "統計變數：x 平方總和（四合一 3×3 矩陣程式使用！）" },
      { sym: "Σx", keys: ["SHIFT", "1", "2"], alt: "S-SUM → 2", desc: "統計變數：x 總和（3×3 矩陣與四心常用隱藏記憶）" },
      { sym: "n", keys: ["SHIFT", "1", "3"], alt: "S-SUM → 3", desc: "統計變數：數據總個數／總頻數（3×3 矩陣關鍵隱藏記憶）" },
      { sym: "Σy²", keys: ["SHIFT", "1", "▶", "1"], alt: "S-SUM ▶ 1", desc: "統計變數：y 平方總和" },
      { sym: "Σy", keys: ["SHIFT", "1", "▶", "2"], alt: "S-SUM ▶ 2", desc: "統計變數：y 總和（3×3 矩陣與四心常用隱藏記憶）" },
      { sym: "Σxy", keys: ["SHIFT", "1", "▶", "3"], alt: "S-SUM ▶ 3", desc: "統計變數：xy 乘積總和（3×3 矩陣核心隱藏記憶！）" },
      { sym: "x̄", keys: ["SHIFT", "2", "1", "1"], alt: "SD 模式為 SHIFT 2 1", desc: "REG 模式下 x 平均值（四心程式(I)使用）" },
      { sym: "ȳ", keys: ["SHIFT", "2", "1", "▶", "1"], alt: "S-VAR 1 ▶ 1", desc: "REG 模式下 y 平均值（四心程式(I)使用）" },
      { sym: "σx", keys: ["SHIFT", "2", "1", "2"], alt: "舊版 50FH 顯示 xσn", desc: "x 母體標準差（DSE 數學必修統計永遠用 σx！）" },
      { sym: "sx", keys: ["SHIFT", "2", "1", "3"], alt: "舊版 50FH 顯示 xσn-1", desc: "x 樣本標準差（DSE M1 估計使用；必修切勿誤用）" },
      { sym: "σy", keys: ["SHIFT", "2", "1", "▶", "2"], alt: "舊版 50FH 顯示 yσn", desc: "y 母體標準差" },
      { sym: "a", keys: ["SHIFT", "2", "1", "▶", "▶", "1"], alt: "回歸截距", desc: "線性回歸 y = a + bx 的 y-截距 a" },
      { sym: "b", keys: ["SHIFT", "2", "1", "▶", "▶", "2"], alt: "回歸斜率", desc: "線性回歸 y = a + bx 的斜率 b" },
      { sym: "r", keys: ["SHIFT", "2", "1", "▶", "▶", "3"], alt: "相關係數", desc: "線性回歸相關係數 r" },
      { sym: "minX", keys: ["SHIFT", "2", "2", "1"], alt: "S-VAR 2 → 1", desc: "輸入數據中最小的 x 值（解三角形程式使用）" },
      { sym: "maxX", keys: ["SHIFT", "2", "2", "2"], alt: "S-VAR 2 → 2", desc: "輸入數據中最大的 x 值（3×3 逆矩陣(II)與四心程式必用！）" },
      { sym: "minY", keys: ["SHIFT", "2", "2", "▶", "1"], alt: "S-VAR 2 ▶ 1", desc: "輸入數據中最小的 y 值" },
      { sym: "maxY", keys: ["SHIFT", "2", "2", "▶", "2"], alt: "S-VAR 2 ▶ 2", desc: "輸入數據中最大的 y 值（3×3 逆矩陣(II)與四心程式必用！）" }
    ]
  },
  {
    id: "vars",
    title: "7 個變數與獨立記憶操作",
    en: "Variables & Memory Keys",
    badge: "變數鍵",
    color: "emerald",
    items: [
      { sym: "A", keys: ["ALPHA", "(-)"], alt: "紅色字 A", desc: "變數 A" },
      { sym: "B", keys: ["ALPHA", "°'″"], alt: "紅色字 B", desc: "變數 B" },
      { sym: "C", keys: ["ALPHA", "hyp"], alt: "紅色字 C", desc: "變數 C" },
      { sym: "D", keys: ["ALPHA", "sin"], alt: "紅色字 D", desc: "變數 D" },
      { sym: "X", keys: ["ALPHA", ")"], alt: "紅色字 X", desc: "變數 X（Pol/Rec 結果會自動寫入 X 及 Y！）" },
      { sym: "Y", keys: ["ALPHA", ","], alt: "紅色字 Y", desc: "變數 Y（Pol/Rec 結果會自動寫入 X 及 Y！）" },
      { sym: "M", keys: ["ALPHA", "M+"], alt: "紅色字 M", desc: "獨立記憶變數 M（配合 M+ / M- 可極速累加）" },
      { sym: "M+", keys: ["M+"], alt: "COMP/CMPLX 模式", desc: "把當前計算值加進記憶 M（注意：REG 模式下按 M+ 是 DT！）" },
      { sym: "M-", keys: ["SHIFT", "M+"], alt: "從 M 減去", desc: "把當前計算值從記憶 M 減去（寫 M M- 可零成本歸零 M！）" }
    ]
  },
  {
    id: "cmplx-coord",
    title: "複數與極坐標轉換指令",
    en: "Complex Numbers & Polar/Rectangular",
    badge: "坐標 / 複數",
    color: "violet",
    items: [
      { sym: "Pol(", keys: ["SHIFT", "+"], alt: "直角 → 極坐標", desc: "計算兩點距離 √(x²+y²) 存入 X、夾角存入 Y（省字節神技！）" },
      { sym: "Rec(", keys: ["SHIFT", "-"], alt: "極坐標 → 直角", desc: "由半徑 r 與角度 θ 求出 x 存入 X、y 存入 Y" },
      { sym: "i", keys: ["ENG"], alt: "須在 CMPLX 模式", desc: "虛數單位 i（√-1）" },
      { sym: "Abs(", keys: ["SHIFT", ")"], alt: "絕對值 / 模長", desc: "實數絕對值 |x| 或複數模長 |z|" },
      { sym: "arg(", keys: ["SHIFT", "("], alt: "CMPLX 模式", desc: "複數輻角 arg(z)" },
      { sym: "Conjg(", keys: ["SHIFT", ","], alt: "CMPLX 模式", desc: "共軛複數（將 a+bi 轉為 a-bi）" },
      { sym: "∠", keys: ["SHIFT", "(-)"], alt: "CMPLX 模式", desc: "複數極坐標角度符號（r∠θ）" },
      { sym: "▶r∠θ", keys: ["SHIFT", "+"], alt: "CMPLX 模式", desc: "將複數轉成極式 r∠θ 顯示" },
      { sym: "▶a+bi", keys: ["SHIFT", "-"], alt: "CMPLX 模式", desc: "將複數轉成標準式 a+bi 顯示" },
      { sym: "Re⇔Im", keys: ["SHIFT", "EXE"], alt: "查看虛部", desc: "當右上角顯示 R⇔I 時，按 SHIFT EXE 切換查看實部與虛部！" }
    ]
  },
  {
    id: "math-misc",
    title: "數學運算、分數、角度與格式指令",
    en: "Math Operators, Fractions & Display Format",
    badge: "數學符號",
    color: "slate",
    items: [
      { sym: "┘", keys: ["a b/c"], alt: "分數鍵", desc: "分數線（輸入 1┘D 或 A┘B 可強制保留精確分數輸出！）" },
      { sym: "d/c", keys: ["SHIFT", "a b/c"], alt: "假分數切換", desc: "將帶分數切換顯示為假分數（或到 SHIFT MODE ▶ ▶ 2 設為預設）" },
      { sym: "(-)", keys: ["(-)"], alt: "負號鍵", desc: "負數符號（與減號 - 不同，部分運算建議用 (-)）" },
      { sym: "E", keys: ["EXP"], alt: "科學記數 ×10^", desc: "輸入 10 的冪次（例：E -4 即 10⁻⁴，只佔 1 byte！）" },
      { sym: "π", keys: ["SHIFT", "EXP"], alt: "圓周率", desc: "輸入 π ≈ 3.141592654" },
      { sym: "πʳ", keys: ["SHIFT", "EXP", "SHIFT", "Ans", "2"], alt: "弧度 π", desc: "強制以弧度表示 π（=180°），無論計數機處於 DEG 或 RAD 均自動換算！" },
      { sym: "°", keys: ["SHIFT", "Ans", "1"], alt: "角度單位", desc: "強制指定角度單位為度（例：90°）" },
      { sym: "ʳ", keys: ["SHIFT", "Ans", "2"], alt: "弧度單位", desc: "強制指定角度單位為弧度（微積分三角函數必用）" },
      { sym: "x⁻¹", keys: ["x⁻¹"], alt: "倒數鍵", desc: "計算倒數 1/x（比寫 ÷ 更省括號！）" },
      { sym: "²", keys: ["x²"], alt: "平方鍵", desc: "平方運算" },
      { sym: "³", keys: ["SHIFT", "x²"], alt: "立方鍵", desc: "立方運算" },
      { sym: "^", keys: ["^"], alt: "次方鍵", desc: "任意次方（如 B^D）" },
      { sym: "√(", keys: ["√"], alt: "開平方", desc: "平方根（fx-50FH II 會自動補開括號 √( ）" },
      { sym: "³√(", keys: ["SHIFT", "√"], alt: "開立方", desc: "立方根（一元三次方程程式必用）" },
      { sym: "e^(", keys: ["SHIFT", "ln"], alt: "自然指數", desc: "自然指數 eˣ（泊松分佈及正態分佈必用）" },
      { sym: "nCr", keys: ["SHIFT", "÷"], alt: "組合數", desc: "組合數 C(n,r)（二項式定理與二項分佈必用，螢幕顯示粗體 C）" },
      { sym: "nPr", keys: ["SHIFT", "×"], alt: "排列數", desc: "排列數 P(n,r)" },
      { sym: "!", keys: ["SHIFT", "x⁻¹"], alt: "階乘", desc: "階乘 n!（泊松分佈必用）" },
      { sym: "sin⁻¹(", keys: ["SHIFT", "sin"], alt: "反正弦", desc: "反正弦 arcsin" },
      { sym: "cos⁻¹(", keys: ["SHIFT", "cos"], alt: "反餘弦", desc: "反餘弦 arccos" },
      { sym: "tan⁻¹(", keys: ["SHIFT", "tan"], alt: "反正切", desc: "反正切 arctan" },
      { sym: "tanh⁻¹(", keys: ["SHIFT", "hyp", "tan"], alt: "反雙曲正切", desc: "AS/GS 程式借用來檢查 |r|<1（若 |r|≥1 則觸發 Math ERROR！）" },
      { sym: "Rnd(", keys: ["SHIFT", "0"], alt: "四捨五入", desc: "按目前 Fix / Sci 設定進行四捨五入" },
      { sym: "Fix", keys: ["SHIFT", "MODE", "▶", "1"], alt: "固定小數位", desc: "設定固定小數位（例：Fix 0 取整數）" },
      { sym: "Sci", keys: ["SHIFT", "MODE", "▶", "2"], alt: "有效數字", desc: "設定有效數字位數（例：Sci 8）" },
      { sym: "Norm", keys: ["SHIFT", "MODE", "▶", "3"], alt: "正常格式", desc: "恢復一般數字顯示（通常輸入 Norm 1）" },
      { sym: "Deg", keys: ["SHIFT", "MODE", "1"], alt: "角度制", desc: "切換至角度制（DEG）" },
      { sym: "Rad", keys: ["SHIFT", "MODE", "2"], alt: "弧度制", desc: "切換至弧度制（RAD，M1/M2 微積分必切換！）" }
    ]
  }
];

/* 內置 23 個 Formula 與免寫 Program 神技精選 */
window.BUILTIN_TRICKS = [
  {
    id: "fmla-01",
    code: "FMLA 01",
    title: "內置一元二次方程（不佔 Program 槽位！）",
    how: "按 [FMLA] → [0][1] → [EXE]，依次輸入 a、b、c",
    note: "內置程式只計實數根；若要計複數根、頂點 (h, k) 及自動以假分數顯示，仍強烈建議安裝自訂 Program！"
  },
  {
    id: "fmla-02",
    code: "FMLA 02",
    title: "內置餘弦定律（Cosine Law）",
    how: "按 [FMLA] → [0][2] → [EXE]，輸入兩邊 b, c 及夾角 A，直接得出對邊 a",
    note: "只可由 SAS 求對邊；若要反求角度（SSS）或同時計正弦定律與面積，請用本頁「解三角形」Program。"
  },
  {
    id: "fmla-03",
    code: "FMLA 03",
    title: "內置希羅公式（Heron's Formula）",
    how: "按 [FMLA] → [0][3] → [EXE]，依次輸入三邊 a, b, c 即得三角形面積",
    note: "完全不佔 680 bytes！3D 三角學求三角形面積與高度超好用。"
  },
  {
    id: "fmla-04",
    code: "FMLA 04 / 05",
    title: "內置標準正態分佈 P(x) / Q(x)",
    how: "按 [FMLA] → [0][4] 求 P(0≤Z≤x)，[0][5] 求 P(Z≥x)",
    note: "M1 考生注意：內置公式小數第 4 位偶爾與 DSE 正態分佈表差 0.0001；本頁提供「DSE 查表完全一致準確版」Program！"
  },
  {
    id: "trick-reg-line",
    code: "免 Prog 神技",
    title: "用內置 REG Lin 3 秒求兩點直線方程",
    how: "按 [MODE] [5] [1] → 輸入 x₁ [,] y₁ [M+] → 輸入 x₂ [,] y₂ [M+] → 按 [SHIFT] [2] [1] [▶][▶] 查 b (斜率) 及 a (y-截距)",
    note: "完全不用寫 Program，即可直接由兩點求出 y = bx + a！"
  },
  {
    id: "trick-pol",
    code: "免 Prog 神技",
    title: "用 Pol( 秒計兩點距離與傾角",
    how: "在 COMP 模式按 [SHIFT] [+] 輸入 Pol(x₂-x₁ , y₂-y₁) [=]，即得距離；再按 [RCL] [Y] 得傾角 θ",
    note: "注意：Pol( 會覆寫 X 及 Y 記憶體。"
  },
  {
    id: "trick-cmplx",
    code: "免 Prog 神技",
    title: "用 MODE 2 (CMPLX) 5 秒秒殺 DSE 複數 MC",
    how: "按 [MODE] [2] 進入複數模式，按 [ENG] 輸入 i，直接輸入分數如 (3+2i)/(1-i) [=]，按 [SHIFT] [EXE] 切換實部與虛部",
    note: "若題目含未知常數 k，只需代 k=2 或 k=3 驗算各選項即可 5 秒滿分！"
  },
  {
    id: "trick-sd",
    code: "免 Prog 神技",
    title: "用 MODE 4 (SD) 求平均值與標準差（防伏必看！）",
    how: "按 [MODE] [4] → 逐個輸入數據按 [M+]（若有頻數先開 FreqOn，用 數值 ; 頻數 M+）→ 按 [SHIFT] [2] 選 x̄ 與 σx",
    note: "⚠️ DSE 數學必修部分永遠使用母體標準差 σx（SHIFT 2 2），切勿按錯樣本標準差 sx（SHIFT 2 3）！"
  }
];
