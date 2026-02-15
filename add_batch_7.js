const fs = require('fs');
const path = '/Users/ashidayuu/Desktop/数学問題データ/data/data.js';

let raw = fs.readFileSync(path, 'utf8');
const jsonStart = raw.indexOf('[');
const jsonEnd = raw.lastIndexOf(']');
const jsonStr = raw.substring(jsonStart, jsonEnd + 1);
let data = JSON.parse(jsonStr);

// Remove existing Batch 7 problems
data = data.filter(p => !p.id.startsWith('4-11') && !p.id.startsWith('4-12') && !p.id.startsWith('4-13'));

// --- Robust SVG Generators ---

// 1. Moving Point Geometry (Rectangle)
const createMovingPointSVG = () => {
    // Rectangle 6cm x 3cm.
    // Scale: 1cm = 40px. 6cm = 240px, 3cm = 120px.
    // Shifted Right by 20px (Start x=50) to fit "3cm" label on left.
    // A(50, 30), D(290, 30)
    // B(50, 150), C(290, 150)
    // P on BC. 

    const A = { x: 50, y: 30 };
    const B = { x: 50, y: 150 };
    const C = { x: 290, y: 150 };
    const D = { x: 290, y: 30 };
    const P = { x: 130, y: 150 }; // P is somewhere on BC (80px from B)

    let svg = `<svg width="320" height="200" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" style="background:#fff; border:1px solid #ccc; max-width:100%; display:block; margin: 10px 0;">`;

    // Rectangle
    svg += `<rect x="50" y="30" width="240" height="120" fill="none" stroke="#333" stroke-width="2" />`;

    // Triangle ABP (Shaded)
    svg += `<path d="M ${A.x} ${A.y} L ${B.x} ${B.y} L ${P.x} ${P.y} Z" fill="#ccc" stroke="none" />`;
    svg += `<line x1="${A.x}" y1="${A.y}" x2="${P.x}" y2="${P.y}" stroke="#333" stroke-width="1.5" />`; // AP line explicitly

    // Labels
    const text = (x, y, str) => `<text x="${x}" y="${y}" font-size="16" font-family="sans-serif" fill="#333" text-anchor="middle" dominant-baseline="middle">${str}</text>`;
    svg += text(A.x - 10, A.y - 10, "A");
    svg += text(B.x - 10, B.y + 15, "B");
    svg += text(C.x + 10, C.y + 15, "C");
    svg += text(D.x + 10, D.y - 10, "D");
    svg += text(P.x, P.y + 15, "P");

    // Point P
    svg += `<circle cx="${P.x}" cy="${P.y}" r="4" fill="#000" />`;

    // Arrow for P movement
    svg += `<line x1="${P.x + 10}" y1="${P.y + 25}" x2="${P.x + 40}" y2="${P.y + 25}" stroke="#333" stroke-width="1" />`;
    svg += `<path d="M ${P.x + 40} ${P.y + 25} L ${P.x + 35} ${P.y + 22} L ${P.x + 35} ${P.y + 28} Z" fill="#333" />`;

    // Dimensions
    // 3cm vertical on left
    svg += `<text x="40" y="90" font-size="12" font-family="sans-serif" fill="#666" text-anchor="end">3cm</text>`;
    svg += `<line x1="45" y1="30" x2="45" y2="150" stroke="#999" stroke-width="1" />`;

    // 6cm horizontal on top
    svg += `<text x="170" y="20" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle">6cm</text>`;

    svg += `</svg>`;
    return svg.replace(/\n/g, '');
};

const newProblems = [];

// 4-11 Word Problems (Split)
// (1) Beads: 200 beads = 20g. y=0.1x.
newProblems.push({
    "id": "4-11_001",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "(1) 同じ種類のビーズがある。このビーズ 200 個の重さは 20 g だった。<br>① ビーズ $x$ 個の重さを $y$ g として，$y$ を $x$ の式で表しなさい。<br>② ビーズ 350 個の重さを求めなさい。",
    "answer": "① $y=0.1x$ ($y=\\frac{1}{10}x$)<br>② 35g",
    "solution": "① 200個で20gなので、1個あたり $20 \\div 200 = 0.1$ g。<br>よって $y=0.1x$。<br>② $x=350$ を代入する。<br>$y = 0.1 \\times 350 = 35$ (g)",
    "tags": ["比例", "文章題"],
    "difficulty": 2,
    "source": "4-11 プリント",
    "license": "不明（画像より抽出）"
});

// (2) Work: 5 people, 30h. xy=150.
newProblems.push({
    "id": "4-11_002",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "(2) 5人で行うと 30 時間かかる仕事がある。この仕事を $x$ 人で行うと $y$ 時間かかるとして，次の問いに答えなさい。ただし，1人が1日に行う仕事の量は同じとする。<br>① $y$ を $x$ の式で表しなさい。<br>② この仕事を 3 人で行うと何時間かかるか求めなさい。",
    "answer": "① $y=\\frac{150}{x}$<br>② 50時間",
    "solution": "① 仕事の総量は $5 \\times 30 = 150$ (人・時間)。<br>よって $xy = 150 \\to y=\\frac{150}{x}$。<br>② $x=3$ を代入する。<br>$y = \\frac{150}{3} = 50$ (時間)",
    "tags": ["反比例", "文章題", "仕事算"],
    "difficulty": 2,
    "source": "4-11 プリント",
    "license": "不明（画像より抽出）"
});

// 4-12 Tank Filling (Merged)
newProblems.push({
    "id": "4-12_001",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "40L 入る水そうがいっぱいになるまで，毎分 4L の割合で水を入れる。次の問いに答えなさい。<br>(1) 空の水そうに水を入れ始めてから $x$ 分後の水の量を $y$ L とするとき，$y$ を $x$ の式で表しなさい。<br>(2) 水を入れ始めてから 3 分後の水の量は何 L になるか求めなさい。<br>(3) $x, y$ の変域を求めなさい。",
    "answer": "(1) $y=4x$<br>(2) 12L<br>(3) $0 \\le x \\le 10, 0 \\le y \\le 40$",
    "solution": "(1) 毎分4Lなので比例する。$y=4x$。<br>(2) $x=3$ を代入。$4 \\times 3 = 12$。<br>(3) 満水は40Lなので、$y$ の最大値は40。<br>$4x = 40 \\to x=10$ なので、$x$ の最大値は10。<br>時間は負にならないので $0 \\le x \\le 10$。",
    "tags": ["比例", "文章題", "変域"],
    "difficulty": 2,
    "source": "4-12 プリント",
    "license": "不明（画像より抽出）"
});

// 4-13 Moving Point P (Merged)
newProblems.push({
    "id": "4-13_001",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "右の図のように長方形 ABCD で，点 P は辺 BC 上を B から C まで秒速 1cm で進む。点 P が B を出発してから $x$ 秒後の三角形 ABP の面積を $y$ cm$^2$ とする。次の問いに答えなさい。<br>" + createMovingPointSVG() + "<br>(1) $y$ を $x$ の式で表しなさい。<br>(2) 三角形 ABP の面積が 6cm$^2$ になるのは，点 P が B を出発してから何秒後か求めなさい。<br>(3) $x, y$ の変域を求めなさい。",
    "answer": "(1) $y=\\frac{3}{2}x$ ($y=1.5x$)<br>(2) 4秒後<br>(3) $0 \\le x \\le 6, 0 \\le y \\le 9$",
    "solution": "(1) 底辺 BP の長さは、秒速1cmで $x$ 秒進むので $x$ cm。<br>高さは AB = 3cm。<br>面積 $y = x \\times 3 \\div 2 = \\frac{3}{2}x$。<br>(2) $y=6$ を代入。<br>$6 = \\frac{3}{2}x \\to 12 = 3x \\to x=4$。<br>(3) 点PはCまで進む。BC=6cmなので、$x$ の最大値は6。<br>$x=6$ のとき $y = \\frac{3}{2} \\times 6 = 9$。",
    "tags": ["比例", "図形", "動点"],
    "difficulty": 3,
    "source": "4-13 プリント",
    "license": "不明（画像より抽出）"
});

// Append
data = data.concat(newProblems);

const newContent = `window.problemData = ${JSON.stringify(data, null, 4)};\n`;
fs.writeFileSync(path, newContent);
console.log(`Added Batch 7. Total problems: ${data.length}`);
