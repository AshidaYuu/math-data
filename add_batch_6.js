const fs = require('fs');
const path = '/Users/ashidayuu/Desktop/数学問題データ/data/data.js';

let raw = fs.readFileSync(path, 'utf8');
const jsonStart = raw.indexOf('[');
const jsonEnd = raw.lastIndexOf(']');
const jsonStr = raw.substring(jsonStart, jsonEnd + 1);
let data = JSON.parse(jsonStr);

// Remove existing Batch 6 problems
data = data.filter(p => !p.id.startsWith('4-8') && !p.id.startsWith('4-9') && !p.id.startsWith('4-10'));

// --- Robust SVG Generator ---
const createGridSVG = (points = [], lines = [], inverse = []) => {
    const toSVG = (x, y) => ({ x: 150 + x * 25, y: 150 - y * 25 });

    // Header (No newlines)
    let svg = `<svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" style="background:#fff; border:1px solid #ccc; max-width:100%; display:block; margin: 10px 0;"><g class="grid-lines">`;

    // Grid Lines
    for (let i = 0; i <= 300; i += 25) {
        svg += `<line x1="${i}" y1="0" x2="${i}" y2="300" stroke="#eee" stroke-width="1" />`;
        svg += `<line x1="0" y1="${i}" x2="300" y2="${i}" stroke="#eee" stroke-width="1" />`;
    }
    svg += `</g>`;

    // Axes
    svg += `<line x1="0" y1="150" x2="300" y2="150" stroke="#333" stroke-width="2" /><line x1="150" y1="0" x2="150" y2="300" stroke="#333" stroke-width="2" /><text x="290" y="165" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">x</text><text x="165" y="10" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">y</text><text x="140" y="165" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">O</text>`;

    // Ticks
    svg += `<text x="${150 + 3 * 25}" y="165" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">3</text><text x="${150 - 3 * 25}" y="165" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">-3</text><text x="135" y="${150 - 3 * 25}" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">3</text><text x="135" y="${150 + 3 * 25}" font-size="12" font-family="sans-serif" fill="#666" text-anchor="middle" dominant-baseline="middle">-3</text>`;

    // Inverse Proportion Curves
    inverse.forEach(inv => {
        const plot = (rangeStart, rangeEnd) => {
            let d = "";
            for (let i = 0; i <= 20; i++) {
                const t = i / 20;
                const x = rangeStart + (rangeEnd - rangeStart) * t;
                if (Math.abs(x) < 0.1) continue;
                const y = inv.a / x;
                const p = toSVG(x, y);
                if (p.y < 0 || p.y > 300) { }
                const cmd = (i === 0) ? "M" : "L";
                d += `${cmd} ${p.x} ${p.y} `;
            }
            return d;
        };
        let pathData = plot(0.2, 5.8) + plot(-5.8, -0.2);
        svg += `<path d="${pathData}" stroke="#007bff" stroke-width="2" fill="none" />`;
    });

    // Draw Lines
    lines.forEach(l => {
        const pStart = toSVG(-6, -6 * l.a);
        const pEnd = toSVG(6, 6 * l.a);
        svg += `<line x1="${pStart.x}" y1="${pStart.y}" x2="${pEnd.x}" y2="${pEnd.y}" stroke="#007bff" stroke-width="2" />`;
    });

    svg += `</svg>`;
    return svg; // No newlines
};

const newProblems = [];

// 4-8 Graph Drawing (Split) - UNCHANGED
// (1) y = 24/x
newProblems.push({
    "id": "4-8_001",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "反比例のグラフ",
    "format": "text",
    "statement": "次の式のグラフをかきなさい。<br>(1) $y=\\frac{24}{x}$<br>" + createGridSVG(),
    "answer": "（グラフを確認）<br>" + createGridSVG([], [], [{ a: 24 }]),
    "solution": "$x=1,y=24$ (範囲外), $x=2,y=12$ ... $x=4,y=6$ ... などの点をとってなめらかに結ぶ。",
    "tags": ["反比例", "グラフ", "作図"],
    "difficulty": 2,
    "source": "4-8 プリント",
    "license": "不明（画像より抽出）"
});
// (2) y = -20/x
newProblems.push({
    "id": "4-8_002",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "反比例のグラフ",
    "format": "text",
    "statement": "次の式のグラフをかきなさい。<br>(2) $y=-\\frac{20}{x}$<br>" + createGridSVG(),
    "answer": "（グラフを確認）<br>" + createGridSVG([], [], [{ a: -20 }]),
    "solution": "$x=1,y=-20$ ... $x=2,y=-10$, $x=4,y=-5$, $x=5,y=-4$ などの点をとってなめらかに結ぶ。",
    "tags": ["反比例", "グラフ", "作図"],
    "difficulty": 2,
    "source": "4-8 プリント",
    "license": "不明（画像より抽出）"
});

// 4-9 Split into (1)~(4) WITH ISOLATED GRAPHS & NO LABELS
// (1) y = 5/x
newProblems.push({
    "id": "4-9_001",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のグラフの式を求めなさい。<br>" + createGridSVG([], [], [{ a: 5 }]),
    "answer": "$y=\\frac{5}{x}$",
    "solution": "点$(1, 5)$を通る反比例のグラフ。<br>$a = xy = 1 \\times 5 = 5$<br>よって $y=\\frac{5}{x}$",
    "tags": ["反比例", "式の決定"],
    "difficulty": 3,
    "source": "4-9 プリント",
    "license": "不明（画像より抽出）"
});

// (2) y = -5/x
newProblems.push({
    "id": "4-9_002",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のグラフの式を求めなさい。<br>" + createGridSVG([], [], [{ a: -5 }]),
    "answer": "$y=-\\frac{5}{x}$",
    "solution": "点$(-5, 1)$を通る反比例のグラフ。<br>$a = xy = -5 \\times 1 = -5$<br>よって $y=-\\frac{5}{x}$",
    "tags": ["反比例", "式の決定"],
    "difficulty": 3,
    "source": "4-9 プリント",
    "license": "不明（画像より抽出）"
});

// (3) y = 12/x
newProblems.push({
    "id": "4-9_003",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のグラフの式を求めなさい。<br>" + createGridSVG([], [], [{ a: 12 }]),
    "answer": "$y=\\frac{12}{x}$",
    "solution": "点$(3, 4)$を通る反比例のグラフ。<br>$a = xy = 3 \\times 4 = 12$<br>よって $y=\\frac{12}{x}$",
    "tags": ["反比例", "式の決定"],
    "difficulty": 3,
    "source": "4-9 プリント",
    "license": "不明（画像より抽出）"
});

// (4) y = x
newProblems.push({
    "id": "4-9_004",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のグラフの式を求めなさい。<br>" + createGridSVG([], [{ a: 1 }], []),
    "answer": "$y=x$",
    "solution": "原点を通り、点$(3, 3)$を通る直線のグラフ（比例）。<br>$y=ax$ に $x=3, y=3$ を代入すると<br>$3 = 3a \\to a=1$<br>よって $y=x$",
    "tags": ["比例", "式の決定"],
    "difficulty": 2,
    "source": "4-9 プリント",
    "license": "不明（画像より抽出）"
});

// 4-10 Word Problems - UNCHANGED
// (1) Juice price y=150x. (Prop)
newProblems.push({
    "id": "4-10_001",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のそれぞれの場合について，$y$ を $x$ の式で表しなさい。また，そのとき，$y$ が $x$ に比例するものには○，反比例するものには△，それ以外のものには×を書きなさい。<br>(1) 1本 150円のジュースを $x$ 本買ったときの代金は $y$ 円になる。",
    "answer": "$y=150x$, ○",
    "solution": "代金 = 単価 × 個数",
    "tags": ["比例", "文章題"],
    "difficulty": 1,
    "source": "4-10 プリント",
    "license": "不明（画像より抽出）"
});
// (2) Oranges y=30-x. (Other)
newProblems.push({
    "id": "4-10_002",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のそれぞれの場合について，$y$ を $x$ の式で表しなさい。また，そのとき，$y$ が $x$ に比例するものには○，反比例するものには△，それ以外のものには×を書きなさい。<br>(2) 30個あったみかんを $x$ 個食べたら $y$ 個残った。",
    "answer": "$y=30-x$, ×",
    "solution": "残り = 全体 - 食べた数",
    "tags": ["文章題", "式の決定"],
    "difficulty": 1,
    "source": "4-10 プリント",
    "license": "不明（画像より抽出）"
});
// (3) Distance y=4x. (Prop)
newProblems.push({
    "id": "4-10_003",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のそれぞれの場合について，$y$ を $x$ の式で表しなさい。また，そのとき，$y$ が $x$ に比例するものには○，反比例するものには△，それ以外のものには×を書きなさい。<br>(3) 時速 $x$ km で歩く人が，4時間に進む道のりを $y$ km とする。",
    "answer": "$y=4x$, ○",
    "solution": "道のり = 速さ × 時間",
    "tags": ["比例", "速さ"],
    "difficulty": 1,
    "source": "4-10 プリント",
    "license": "不明（画像より抽出）"
});
// (4) Time y=10/x. (Inv Prop)
newProblems.push({
    "id": "4-10_004",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のそれぞれの場合について，$y$ を $x$ の式で表しなさい。また，そのとき，$y$ が $x$ に比例するものには○，反比例するものには△，それ以外のものには×を書きなさい。<br>(4) 10km の道のりを時速 $x$ km で進んだとき，かかった時間は $y$ 時間である。",
    "answer": "$y=\\frac{10}{x}$, △",
    "solution": "時間 = 道のり ÷ 速さ",
    "tags": ["反比例", "速さ"],
    "difficulty": 1,
    "source": "4-10 プリント",
    "license": "不明（画像より抽出）"
});
// (5) Area xy=15 -> y=15/x. (Inv Prop)
newProblems.push({
    "id": "4-10_005",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例と反比例の利用",
    "format": "text",
    "statement": "次のそれぞれの場合について，$y$ を $x$ の式で表しなさい。また，そのとき，$y$ が $x$ に比例するものには○，反比例するものには△，それ以外のものには×を書きなさい。<br>(5) 縦 $x$ cm，横 $y$ cm の長方形の面積が $15$ cm$^2$ である。",
    "answer": "$y=\\frac{15}{x}$, △",
    "solution": "縦 × 横 = 面積 $\\to xy=15 \\to y=\\frac{15}{x}$",
    "tags": ["反比例", "図形"],
    "difficulty": 1,
    "source": "4-10 プリント",
    "license": "不明（画像より抽出）"
});
// (6) Table
const tableHTML = `<table class="data-table"><thead><tr><th>$x$</th><th>-4</th><th>-3</th><th>-2</th><th>-1</th></tr></thead><tbody><tr><th>$y$</th><td>-20</td><td>-15</td><td>-10</td><td>-5</td></tr></tbody></table>`;
newProblems.push({
    "id": "4-10_006",
    "grade": "中1",
    "domain": "関数",
    "unit": "比例と反比例",
    "subunit": "比例",
    "format": "text",
    "statement": "次の表を見て，$y$ を $x$ の式で表しなさい。<br>" + tableHTML,
    "answer": "$y=5x$",
    "solution": "$x$ が1増えると $y$ は5増えている $\\to$ 比例。$y=ax$ に $x=-1, y=-5$ を代入 $\\to -5=-a \\to a=5$。",
    "tags": ["比例", "表"],
    "difficulty": 1,
    "source": "4-10 プリント",
    "license": "不明（画像より抽出）"
});

// Append
data = data.concat(newProblems);

const newContent = `window.problemData = ${JSON.stringify(data, null, 4)};\n`;
fs.writeFileSync(path, newContent);
console.log(`Added Batch 6. Total problems: ${data.length}`);
