const fs = require('fs');

const path = '/Users/ashidayuu/Desktop/数学問題データ/data/data.js';
let raw = fs.readFileSync(path, 'utf8');
const jsonStart = raw.indexOf('[');
const jsonEnd = raw.lastIndexOf(']');
const jsonStr = raw.substring(jsonStart, jsonEnd + 1);
let data = JSON.parse(jsonStr);

// --- Helpers ---
// Helper to generate unique ID
// const uid = () => Math.random().toString(36).substr(2, 9); // No longer needed

const createGridSVG = (points = [], lines = [], highlightTri = []) => {
    // We'll wrap content in a group that flips Y
    // Scale 1 unit = 25px. Center 150,150.
    // Actually simplicity: Viewbox 0 0 300 300.
    // Center 150, 150. Unit 25.
    // x_svg = 150 + x * 25
    // y_svg = 150 - y * 25

    const toSVG = (x, y) => ({ x: 150 + x * 25, y: 150 - y * 25 });

    // Rewrite SVG header with pixel coords
    let svg = `<svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" style="background:#fff; border:1px solid #ccc; max-width:100%; display:block; margin: 10px 0;">
    
    <!-- Grid (Manual Lines for Robustness) -->
    <g class="grid-lines">`;

    for (let i = 0; i <= 300; i += 25) {
        svg += `<line x1="${i}" y1="0" x2="${i}" y2="300" stroke="#eee" stroke-width="1" />`;
        svg += `<line x1="0" y1="${i}" x2="300" y2="${i}" stroke="#eee" stroke-width="1" />`;
    }

    svg += `</g>
    
    <!-- Axes -->
    <line x1="0" y1="150" x2="300" y2="150" stroke="#333" stroke-width="2" />
    <line x1="150" y1="0" x2="150" y2="300" stroke="#333" stroke-width="2" />
    <text x="290" y="165" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">x</text>
    <text x="165" y="10" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">y</text>
    <text x="140" y="165" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">O</text>
    
    <!-- Ticks -->
    <text x="${150 + 3 * 25}" y="165" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">3</text>
    <text x="${150 - 3 * 25}" y="165" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">-3</text>
    <text x="135" y="${150 - 3 * 25}" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">3</text>
    <text x="135" y="${150 + 3 * 25}" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">-3</text>
    `;

    // Draw Triangle if checking
    if (highlightTri.length > 0) {
        const p1 = toSVG(highlightTri[0].x, highlightTri[0].y);
        const p2 = toSVG(highlightTri[1].x, highlightTri[1].y);
        const p3 = toSVG(highlightTri[2].x, highlightTri[2].y);
        svg += `<polygon points="${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}" fill="rgba(255,0,0,0.1)" stroke="#f00" stroke-width="2" />`;
    }

    // Draw Lines
    lines.forEach(l => {
        // Line through origin y = ax.
        // x range -5 to 5.
        const pStart = toSVG(-6, -6 * l.a);
        const pEnd = toSVG(6, 6 * l.a);
        svg += `<line x1="${pStart.x}" y1="${pStart.y}" x2="${pEnd.x}" y2="${pEnd.y}" stroke="#007bff" stroke-width="2" />`;
        if (l.label) {
            const pText = toSVG(l.lx, l.ly);
            svg += `<text x="${pText.x}" y="${pText.y}" font-size="14" font-family="sans-serif" fill="#007bff" font-weight="bold">${l.label}</text>`;
        }
    });

    // Draw Points
    points.forEach(p => {
        const c = toSVG(p.x, p.y);
        svg += `<circle cx="${c.x}" cy="${c.y}" r="4" fill="#000" />`;
        if (p.label) {
            svg += `<text x="${c.x + 8}" y="${c.y - 8}" font-size="14" font-family="sans-serif" fill="#000" font-weight="bold">${p.label}</text>`;
        }
    });

    svg += `</svg>`;

    // CRITICAL FIX: Remove newlines because viewer replaces \n with <br>, breaking SVG markup in answers
    return svg.replace(/\n/g, '');
};

// --- DATA PROCESSING ---

let processedData = [];

// Separate out items to be replaced
const idsToRemove = [
    '3-9_001', '3-9_002', '3-9_combined',
    '3-10_001', '3-10_002', '3-10_001_1', '3-10_001_2', '3-10_002_1', '3-10_002_2',
    '4-3_001',
    '4-3_002', '4-3_002_1', '4-3_002_2', '4-3_002_3', '4-3_002_4',
    '4-4_001', '4-4_003',
    '4-5_001', '4-5_001_1', '4-5_001_2', '4-5_001_3', '4-5_001_4',
    '4-6_001', '4-6_002', '4-6_003', '4-6_004'
];

processedData = data.filter(d => !idsToRemove.includes(d.id));

// --- ADD NEW/MODIFIED ITEMS ---

// 1. Merged 3-9
processedData.push({
    "id": "3-9_combined",
    "grade": "中1",
    "domain": "数と式",
    "unit": "一元一次方程式",
    "subunit": "方程式の利用",
    "format": "numeric",
    "statement": "2kmはなれた図書館まで，先に姉が歩いて家を出発し，その 15分後に同じ道を弟が自転車で追いかけることになった。姉は分速 40m で歩き，弟は分速 90m で進むとき，次の問いに答えなさい。<br>(1) 弟は，家を出発してから何分後に姉に追いついたか求めなさい。<br>(2) 弟が追いついたのは，家から何 m はなれた地点か求めなさい。",
    "assets": [],
    "answer": "(1) 12分後 (2) 1080 m",
    "solution": "(1) 弟時間を$x$分とする。$40(15+x)=90x \\to x=12$。<br>(2) $90 \\times 12 = 1080$m。",
    "tags": ["方程式の利用", "速さ"],
    "difficulty": 2,
    "source": "3-9 プリント",
    "license": "不明（画像より抽出）"
});

// 2. Split 3-10
processedData.push(
    {
        "id": "3-10_001_1",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "比例式",
        "format": "expression",
        "statement": "次の比の値を求めなさい。<br>① $7:9$",
        "answer": "$\\frac{7}{9}$",
        "solution": "$7 \\div 9 = \\frac{7}{9}$",
        "tags": ["比の値"],
        "difficulty": 1,
        "source": "3-10 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "3-10_001_2",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "比例式",
        "format": "expression",
        "statement": "次の比の値を求めなさい。<br>② $12:30$",
        "answer": "$\\frac{2}{5}$",
        "solution": "$\\frac{12}{30} = \\frac{2}{5}$",
        "tags": ["比の値", "約分"],
        "difficulty": 1,
        "source": "3-10 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "3-10_002_1",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "比例式",
        "format": "expression",
        "statement": "次の $x$ の値を求めなさい。<br>① $(x+1):4 = 6:8$",
        "answer": "$x=2$",
        "solution": "$8(x+1)=24 \\to x+1=3 \\to x=2$",
        "tags": ["比例式"],
        "difficulty": 2,
        "source": "3-10 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "3-10_002_2",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "比例式",
        "format": "expression",
        "statement": "次の $x$ の値を求めなさい。<br>② $x:12 = \\frac{1}{3}:8$",
        "answer": "$x=\\frac{1}{2}$",
        "solution": "$8x = 4 \\to x = 0.5$",
        "tags": ["比例式", "分数"],
        "difficulty": 2,
        "source": "3-10 プリント",
        "license": "不明（画像より抽出）"
    }
);

// 3. Update 4-3_001 (Table)
const tableHTML = `< table class="table-auto border-collapse border border-slate-400 w-full text-center mb-4" >
<thead><tr class="bg-slate-100"><th class="border border-slate-300 p-2">$x$</th><th class="border border-slate-300 p-2">-3</th><th class="border border-slate-300 p-2">-2</th><th class="border border-slate-300 p-2">-1</th><th class="border border-slate-300 p-2">0</th><th class="border border-slate-300 p-2">1</th><th class="border border-slate-300 p-2">2</th><th class="border border-slate-300 p-2">3</th></tr></thead>
<tbody><tr><td class="font-bold border border-slate-300 p-2">$y$</td><td class="border border-slate-300 p-2"></td><td class="border border-slate-300 p-2"></td><td class="border border-slate-300 p-2"></td><td class="border border-slate-300 p-2"></td><td class="border border-slate-300 p-2"></td><td class="border border-slate-300 p-2"></td><td class="border border-slate-300 p-2"></td></tr></tbody>
</table > `;

processedData.push({
    "id": "4-3_001",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例",
    "format": "text",
    "statement": "次の問いに答えなさい。<br>(1) $y=-4x$ について，$x$ の値に対応する $y$ の値を求め，表を完成させなさい。<br>" + tableHTML,
    "answer": "12, 8, 4, 0, -4, -8, -12",
    "solution": "$x$に値を代入して計算する。",
    "tags": ["比例", "表"],
    "difficulty": 1,
    "source": "4-3 プリント",
    "license": "不明（画像より抽出）"
});

// 4. Split 4-3_002 (Proportionality Constants)
const propConstData = [
    { sub: 1, eq: "y=-7x", ans: "-7" },
    { sub: 2, eq: "y=x", ans: "1" },
    { sub: 3, eq: "y=\\frac{2}{5}x", ans: "\\frac{2}{5}" },
    { sub: 4, eq: "y=-\\frac{x}{3}", ans: "-\\frac{1}{3}" }
];
propConstData.forEach(p => {
    processedData.push({
        "id": `4 -3_002_${p.sub} `,
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "比例",
        "format": "expression",
        "statement": `次の式の比例定数を答えなさい。<br>${p.sub}. $${p.eq}$`,
        "answer": p.ans,
        "solution": "$y=ax$ の $a$ が比例定数。",
        "tags": ["比例定数"],
        "difficulty": 1,
        "source": "4-3 プリント",
        "license": "不明（画像より抽出）"
    });
});

// 5. Update 4-4 (Coordinates) with SVG
const svg4_4 = createGridSVG([
    { x: 3, y: 4, label: 'A' }, { x: 0, y: -4, label: 'B' }, { x: 1, y: -1, label: 'C' },
    { x: 5, y: 0, label: 'D' }, { x: -2, y: 3, label: 'E' }, { x: -2, y: -3, label: 'F' }
]);

processedData.push({
    "id": "4-4_001",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "座標",
    "format": "text",
    "statement": "次の問いに答えなさい。<br>(1) 右の図の点 A 〜 F の座標を答えなさい。<br>" + svg4_4,
    "answer": "A(3, 4), B(0, -4), C(1, -1), D(5, 0), E(-2, 3), F(-2, -3)",
    "solution": "原点からの移動を見る。",
    "tags": ["座標"],
    "difficulty": 1,
    "source": "4-4 プリント",
    "license": "不明（画像より抽出）"
});

processedData.push({
    "id": "4-4_003",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "座標",
    "format": "numeric",
    "statement": "次の問いに答えなさい。<br>(3) 図の3点 A, D, F を頂点とする三角形の面積を求めなさい。<br>" + createGridSVG([
        { x: 3, y: 4, label: 'A' }, { x: 5, y: 0, label: 'D' }, { x: -2, y: -3, label: 'F' }
    ], [], [{ x: 3, y: 4 }, { x: 5, y: 0 }, { x: -2, y: -3 }]),
    "answer": "17 cm$^2$",
    "solution": "長方形で囲んで余分な三角形を引く。<br>全体: $7 \\times 7 = 49$。<br>引く部分: $17.5 + 10.5 + 4 = 32$。<br>$49 - 32 = 17$。",
    "tags": ["座標", "面積"],
    "difficulty": 3,
    "source": "4-4 プリント",
    "license": "不明（画像より抽出）"
});

// 6. Split 4-5 (Graph Drawing)
const graphProblems = [
    { sub: 1, eq: "y=\\frac{4}{3}x", a: 4 / 3, lx: 3, ly: 3 },
    { sub: 2, eq: "y=-\\frac{5}{2}x", a: -2.5, lx: -2, ly: 4 },
    { sub: 3, eq: "y=5x", a: 5, lx: 0.5, ly: 3.5 },
    { sub: 4, eq: "y=-x", a: -1, lx: -3, ly: 4 }
];
graphProblems.forEach(p => {
    // Generate Answer Graph
    const ansSvg = createGridSVG([], [{ a: p.a, label: '' }]); // No label needed for single line

    processedData.push({
        "id": `4-5_001_${p.sub}`,
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "比例のグラフ",
        "format": "text",
        "statement": `次の式のグラフをかきなさい（自己採点）。<br>${p.sub}. $${p.eq}$<br>` + createGridSVG(),
        "answer": "（グラフを確認）<br>" + ansSvg,
        "solution": "原点ともう1点を通る直線を引く。<br>" + ansSvg,
        "tags": ["グラフ", "作図"],
        "difficulty": 2,
        "source": "4-5 プリント",
        "license": "不明（画像より抽出）"
    });
});

// 7. Update 4-6 (Find Eq from Graph)
const lines4_6 = [
    { a: 2 / 3, label: '(1)', lx: 4, ly: 2.6 },
    { a: 3, label: '(2)', lx: 1.5, ly: 4.5 },
    { a: -0.25, label: '(3)', lx: 4, ly: -1 },
    { a: -3, label: '(4)', lx: -1.5, ly: 4.5 }
];

processedData.push(
    {
        "id": "4-6_001",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "比例のグラフ",
        "format": "expression",
        "statement": "右のグラフ(1)の式を求めなさい。<br>" + createGridSVG([], [lines4_6[0]]),
        "answer": "$y = \\frac{2}{3}x$<br>" + createGridSVG([], [lines4_6[0]]),
        "solution": "点(3, 2)を通る。",
        "tags": ["式の決定"],
        "difficulty": 2,
        "source": "4-6 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-6_002",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "比例のグラフ",
        "format": "expression",
        "statement": "右のグラフ(2)の式を求めなさい。<br>" + createGridSVG([], [lines4_6[1]]),
        "answer": "$y = 3x$<br>" + createGridSVG([], [lines4_6[1]]),
        "solution": "点(1, 3)を通る。",
        "tags": ["式の決定"],
        "difficulty": 2,
        "source": "4-6 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-6_003",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "比例のグラフ",
        "format": "expression",
        "statement": "右のグラフ(3)の式を求めなさい。<br>" + createGridSVG([], [lines4_6[2]]),
        "answer": "$y = -\\frac{1}{4}x$<br>" + createGridSVG([], [lines4_6[2]]),
        "solution": "点(4, -1)を通る。",
        "tags": ["式の決定"],
        "difficulty": 2,
        "source": "4-6 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-6_004",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "比例のグラフ",
        "format": "expression",
        "statement": "右のグラフ(4)の式を求めなさい。<br>" + createGridSVG([], [lines4_6[3]]),
        "answer": "$y = -3x$<br>" + createGridSVG([], [lines4_6[3]]),
        "solution": "点(-1, 3)を通る。",
        "tags": ["式の決定"],
        "difficulty": 2,
        "source": "4-6 プリント",
        "license": "不明（画像より抽出）"
    }
);

// Sort by ID to keep order clean
processedData.sort((a, b) => {
    // Simple sort for now, assuming IDs are comparable strings
    return a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: 'base' });
});

const newContent = `window.problemData = ${JSON.stringify(processedData, null, 4)};\n`;
fs.writeFileSync(path, newContent);
console.log(`Refactored data.js. Total problems: ${processedData.length}`);
