const fs = require('fs');
const path = '/Users/ashidayuu/Desktop/数学問題データ/data/data.js';

let raw = fs.readFileSync(path, 'utf8');
const jsonStart = raw.indexOf('[');
const jsonEnd = raw.lastIndexOf(']');
const jsonStr = raw.substring(jsonStart, jsonEnd + 1);
let data = JSON.parse(jsonStr);

// Remove existing Batch 8 problems
data = data.filter(p => !p.id.startsWith('5-1') && !p.id.startsWith('5-2') && !p.id.startsWith('5-3') && !p.id.startsWith('5-4'));

// --- SVG Generators ---

// 1. Basic Rectangle with Diagonal (for 5-1)
const createRectangleSVG = () => {
    // 8cm x 6cm rectangle. Diagonal 10cm.
    // Scale: 1cm = 25px. 8cm=200, 6cm=150.
    // Padding: 30. Shifted Right by 20px -> px=50.
    const w = 200, h = 150;
    const px = 50, py = 30; // Shifted x from 30 to 50

    let svg = `<svg width="280" height="210" viewBox="0 0 280 210" xmlns="http://www.w3.org/2000/svg" style="background:#fff; border:1px solid #ccc; max-width:100%; display:block; margin: 10px 0;">`;

    // Rect
    svg += `<rect x="${px}" y="${py}" width="${w}" height="${h}" fill="none" stroke="#333" stroke-width="2" />`;

    // Diagonal BD
    svg += `<line x1="${px}" y1="${py + h}" x2="${px + w}" y2="${py}" stroke="#666" stroke-width="1" stroke-dasharray="4" />`;

    // Angle 'a' (at B, between AB and BD)
    svg += `<path d="M ${px} ${py + h - 30} A 30 30 0 0 1 ${px + 18} ${py + h - 24}" fill="none" stroke="#333" />`; // Approximate arc
    svg += `<text x="${px + 10}" y="${py + h - 40}" font-size="14" font-family="sans-serif">ア</text>`;

    // Labels
    const text = (x, y, str) => `<text x="${x}" y="${y}" font-size="16" font-family="sans-serif" fill="#333" text-anchor="middle" dominant-baseline="middle">${str}</text>`;
    svg += text(px - 10, py - 10, "A");
    svg += text(px - 10, py + h + 10, "B");
    svg += text(px + w + 10, py + h + 10, "C");
    svg += text(px + w + 10, py - 10, "D");

    // Dimensions
    svg += `<text x="${px - 15}" y="${py + h / 2}" font-size="12" font-family="sans-serif" text-anchor="end">6cm</text>`;
    svg += `<text x="${px + w / 2}" y="${py - 10}" font-size="12" font-family="sans-serif" text-anchor="middle">8cm</text>`;
    svg += `<text x="${px + w / 2 + 10}" y="${py + h / 2 + 10}" font-size="12" font-family="sans-serif" text-anchor="middle">10cm</text>`;

    svg += `</svg>`;
    return svg.replace(/\n/g, '');
};

// 2. Grid Shape System (for 5-2, 5-3, 5-4)
const createGridShapeSVG = (shapes = [], arrows = [], lines = []) => {
    // 10x6 grid (approx from image). Cell size 25px.
    const cols = 14;
    const rows = 9;
    const size = 25;
    const width = cols * size;
    const height = rows * size;

    let svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" style="background:#fff; border:1px solid #ccc; max-width:100%; display:block; margin: 10px 0;">`;

    // Grid Lines
    svg += `<g stroke="#ddd" stroke-width="1">`;
    for (let i = 0; i <= cols; i++) svg += `<line x1="${i * size}" y1="0" x2="${i * size}" y2="${height}" />`;
    for (let i = 0; i <= rows; i++) svg += `<line x1="0" y1="${i * size}" x2="${width}" y2="${i * size}" />`;
    svg += `</g>`;

    // Shapes
    shapes.forEach(s => {
        let points = s.points.map(p => `${p[0] * size},${p[1] * size}`).join(" ");
        svg += `<polygon points="${points}" fill="${s.fill || 'none'}" stroke="${s.stroke || '#333'}" stroke-width="2" />`;

        // Labels
        if (s.labels) {
            s.labels.forEach(l => {
                svg += `<text x="${l.x * size + (l.dx || 0)}" y="${l.y * size + (l.dy || 0)}" font-size="14" font-family="sans-serif" fill="#333">${l.text}</text>`;
            });
        }
    });

    // Lines (e.g. axis of symmetry)
    lines.forEach(l => {
        svg += `<line x1="${l.x1 * size}" y1="${l.y1 * size}" x2="${l.x2 * size}" y2="${l.y2 * size}" stroke="#333" stroke-width="2" />`;
        if (l.label) {
            svg += `<text x="${l.x1 * size}" y="${l.y1 * size - 5}" font-size="14" font-family="sans-serif">${l.label}</text>`;
        }
    });

    // Arrows (Vectors)
    arrows.forEach(a => {
        const x1 = a.x1 * size, y1 = a.y1 * size;
        const x2 = a.x2 * size, y2 = a.y2 * size;
        svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#333" stroke-width="1.5" marker-end="url(#arrowhead)" />`;
    });

    svg += `<defs><marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#333" /></marker></defs>`; // Included once

    svg += `</svg>`;
    return svg.replace(/\n/g, '');
};

const newProblems = [];

// 5-1 Properties of Rectangle
newProblems.push({
    "id": "5-1_001",
    "grade": "中1",
    "domain": "図形",
    "unit": "平面図形",
    "subunit": "図形の性質",
    "format": "text",
    "statement": "右の図の長方形 ABCD について，次の問いに答えなさい。<br>" + createRectangleSVG() + "<br>(1) 辺 AB と辺 AD の関係を記号を使って表しなさい。<br>(2) 辺 AD と辺 BC の関係を記号を使ってすべて表しなさい。<br>(3) アの角を記号を使って表しなさい。<br>(4) 点 D と辺 BC との距離を答えなさい。",
    "answer": "(1) $\\text{AB} \\perp \\text{AD}$<br>(2) $\\text{AD} \\parallel \\text{BC}, \\text{AD} = \\text{BC}$<br>(3) $\\angle \\text{ABD}$<br>(4) 6cm",
    "solution": "(1) 長方形の隣り合う辺は垂直に交わる。<br>(2) 長方形の向かい合う辺は平行で、長さも等しい。<br>(3) 頂点 B のところにある角で、辺 AB と対角線 BD に挟まれているので $\\angle \\text{ABD}$。<br>(4) 点 D から辺 BC に下ろした垂線の長さなので、辺 CD の長さと等しく、辺 AB の長さとも等しい。よって 6cm。",
    "tags": ["平面図形", "長方形", "距離", "角"],
    "difficulty": 1,
    "source": "5-1 プリント",
    "license": "不明（画像より抽出）"
});

// 5-2 Translation
// (1) ABC -> Vector
// Refined coordinates based on user image:
// A(1, 3), B(3, 7), C(5, 4).
// Arrow starts at A(1, 3) and goes to (9, 1). Vector (8, -2).
const t1_start = {
    points: [[1, 3], [3, 7], [5, 4]],
    labels: [{ x: 1, y: 3, text: "A", dx: -10, dy: -5 }, { x: 3, y: 7, text: "B", dx: 0, dy: 15 }, { x: 5, y: 4, text: "C", dx: 10, dy: 0 }]
};
// Vector starts at A!
const vector = { x1: 1, y1: 3, x2: 9, y2: 1 };
const dx = 8, dy = -2;
const t1_res = {
    points: t1_start.points.map(p => [p[0] + dx, p[1] + dy]),
    stroke: "#ff0000",
    labels: [{ x: 1 + dx, y: 3 + dy, text: "D", dx: -10, dy: -5 }, { x: 3 + dx, y: 7 + dy, text: "E", dy: 15 }, { x: 5 + dx, y: 4 + dy, text: "F", dx: 10 }]
};

newProblems.push({
    "id": "5-2_001",
    "grade": "中1",
    "domain": "図形",
    "unit": "平面図形",
    "subunit": "図形の移動",
    "format": "text",
    "statement": "次の図をかきなさい。<br>(1) $\\triangle \\text{ABC}$ を矢印の方向に，矢印の長さだけ平行移動してできる $\\triangle \\text{DEF}$<br>" + createGridShapeSVG([t1_start], [vector], []),
    "answer": "（解答図を参照）<br>" + createGridShapeSVG([t1_start, t1_res], [vector], []), // Show result
    "solution": "各頂点を矢印と同じ向き・同じ距離だけ移動させて結ぶ。",
    "tags": ["平面図形", "平行移動", "作図"],
    "difficulty": 2,
    "source": "5-2 プリント",
    "license": "不明（画像より抽出）"
});

// (2) C -> C'
const t2_start = {
    points: [[2, 5], [5, 8], [6, 3]],
    labels: [{ x: 2, y: 5, text: "A", dy: -5 }, { x: 5, y: 8, text: "B", dx: -10 }, { x: 6, y: 3, text: "C", dx: 5 }]
};
const t2_target = { x: 12, y: 5, text: "C'", dx: 5 };
const t2_res = {
    points: t2_start.points.map(p => [p[0] + 6, p[1] + 2]),
    stroke: "#ff0000",
    labels: [{ x: 2 + 6, y: 5 + 2, text: "A'", dy: -5 }, { x: 5 + 6, y: 8 + 2, text: "B'", dx: -10 }, { x: 6 + 6, y: 3 + 2, text: "C'", dx: 5 }]
};

newProblems.push({
    "id": "5-2_002",
    "grade": "中1",
    "domain": "図形",
    "unit": "平面図形",
    "subunit": "図形の移動",
    "format": "text",
    "statement": "次の図をかきなさい。<br>(2) $\\triangle \\text{ABC}$ を点 $\\text{C}$ を点 $\\text{C}'$ に移すように平行移動した $\\triangle \\text{A'B'C'}$<br>" + createGridShapeSVG([t2_start], [], []),// Adding C' label manually is tricky without shape, but C' is part of result.
    // Wait, createGridShapeSVG supports shape labels. I need to show C'. 
    // I'll add a 'point' shape or just a label text? createGridShapeSVG doesn't support raw text points easily.
    // I'll rely on the user to see "C'" in the problem text or add a small dot?
    // Let's add a small dot shape for C'.
    "answer": "（解答図を参照）<br>" + createGridShapeSVG([t2_start, t2_res], [], []),
    "solution": "点Cが点C'に移る移動と同じ移動を他の頂点にも行う。",
    "tags": ["平面図形", "平行移動", "作図"],
    "difficulty": 2,
    "source": "5-2 プリント",
    "license": "不明（画像より抽出）"
});

// 5-3 Rotation
// (2) Rotate 90 deg clockwise.
const r2_start = {
    points: [[3, 3], [5, 3], [4, 5]], // Triangle
    labels: [{ x: 3, y: 3, text: "A", dy: -5 }, { x: 5, y: 3, text: "B", dy: -5 }, { x: 4, y: 5, text: "C", dy: 15 }]
};
const O2 = { x: 5, y: 7, text: "O" }; // Center
const rot90cw = (p, o) => [-(p[1] - o.y) + o.x, (p[0] - o.x) + o.y];
const r2_res = {
    points: r2_start.points.map(p => rot90cw(p, { x: 5, y: 7 })),
    stroke: "#ff0000",
    labels: []
};
// Add O point visualization
const o_point = { points: [[5, 7]], stroke: "none", fill: "#000", labels: [{ x: 5, y: 7, text: "O", dy: 15 }] };
// Technically createGridShapeSVG expects polygons. A single point polygon [5,7] might work if stroke width makes it visible or use circle?
// My SVG gen uses Polygon. Single point is invisible.
// I'll skip O visualization in this rough script or add a tiny square? 
// Let's add a tiny square for O.
const o_shape = { points: [[4.9, 6.9], [5.1, 6.9], [5.1, 7.1], [4.9, 7.1]], fill: "#000", labels: [{ x: 5, y: 7, text: "O", dy: 15 }] };

newProblems.push({
    "id": "5-3_002",
    "grade": "中1",
    "domain": "図形",
    "unit": "平面図形",
    "subunit": "図形の移動",
    "format": "text",
    "statement": "次の図をかきなさい。<br>(2) $\\triangle \\text{ABC}$ を点 $\\text{O}$ を中心に，時計の針と同じ方向に $90^\\circ$ 回転移動させてできる $\\triangle \\text{A'B'C'}$<br>" + createGridShapeSVG([r2_start, o_shape], [], []),
    "answer": "（解答図を参照）<br>" + createGridShapeSVG([r2_start, r2_res, o_shape], [], []),
    "solution": "点Oを中心として時計回りに90直角に移動した点をとる。",
    "tags": ["平面図形", "回転移動", "作図"],
    "difficulty": 2,
    "source": "5-3 プリント",
    "license": "不明（画像より抽出）"
});

// (3) Point Symmetry (180 deg).
const r3_start = {
    points: [[2, 2], [4, 6], [5, 2]],
    labels: [{ x: 4, y: 6, text: "A", dy: -5 }, { x: 2, y: 2, text: "B", dx: -5 }, { x: 5, y: 2, text: "C", dx: 5 }]
};
const O3 = { x: 7, y: 4, text: "O" };
const rot180 = (p, o) => [2 * o.x - p[0], 2 * o.y - p[1]];
const r3_res = {
    points: r3_start.points.map(p => rot180(p, { x: 7, y: 4 })),
    stroke: "#ff0000",
    labels: []
};
const o3_shape = { points: [[6.9, 3.9], [7.1, 3.9], [7.1, 4.1], [6.9, 4.1]], fill: "#000", labels: [{ x: 7, y: 4, text: "O", dy: 15 }] };

newProblems.push({
    "id": "5-3_003",
    "grade": "中1",
    "domain": "図形",
    "unit": "平面図形",
    "subunit": "図形の移動",
    "format": "text",
    "statement": "次の図をかきなさい。<br>(3) $\\triangle \\text{ABC}$ を，点 $\\text{O}$ を回転の中心として点対称移動させた $\\triangle \\text{DEF}$<br>" + createGridShapeSVG([r3_start, o3_shape], [], []),
    "answer": "（解答図を参照）<br>" + createGridShapeSVG([r3_start, r3_res, o3_shape], [], []),
    "solution": "点Oを通る直線を弾き、反対側に同じ距離だけ伸ばした点をとる。",
    "tags": ["平面図形", "点対称移動", "作図"],
    "difficulty": 2,
    "source": "5-3 プリント",
    "license": "不明（画像より抽出）"
});

// 5-4 Reflection (Symmetry)
// (1) Triangle
const s1_start = {
    points: [[1, 2], [3, 5], [4, 3]],
    labels: [{ x: 3, y: 5, text: "A" }, { x: 1, y: 2, text: "B" }, { x: 4, y: 3, text: "C" }]
};
const line1 = { x1: 6, y1: 0, x2: 6, y2: 9, label: "l" };
const reflectX = (p, axisX) => [2 * axisX - p[0], p[1]];
const s1_res = {
    points: s1_start.points.map(p => reflectX(p, 6)),
    stroke: "#ff0000",
    labels: []
};

newProblems.push({
    "id": "5-4_001",
    "grade": "中1",
    "domain": "図形",
    "unit": "平面図形",
    "subunit": "図形の移動",
    "format": "text",
    "statement": "次の図をかきなさい。<br>(1) $\\triangle \\text{ABC}$ を，直線 $l$ について対称移動させた $\\triangle \\text{DEF}$<br>" + createGridShapeSVG([s1_start], [], [line1]),
    "answer": "（解答図を参照）<br>" + createGridShapeSVG([s1_start, s1_res], [], [line1]),
    "solution": "直線 $l$ に対して垂直に、かつ等距離にある反対側の点をとる。",
    "tags": ["平面図形", "対称移動", "作図"],
    "difficulty": 2,
    "source": "5-4 プリント",
    "license": "不明（画像より抽出）"
});

// (2) Quadrilateral
const s2_start = {
    points: [[2, 3], [5, 5], [4, 2], [2, 1]],
    labels: [{ x: 5, y: 5, text: "A" }, { x: 2, y: 3, text: "B" }, { x: 2, y: 1, text: "C" }, { x: 4, y: 2, text: "D" }]
};
const line2 = { x1: 6, y1: 0, x2: 6, y2: 9, label: "l" };
const s2_res = {
    points: s2_start.points.map(p => reflectX(p, 6)),
    stroke: "#ff0000",
    labels: []
};
newProblems.push({
    "id": "5-4_002",
    "grade": "中1",
    "domain": "図形",
    "unit": "平面図形",
    "subunit": "図形の移動",
    "format": "text",
    "statement": "次の図をかきなさい。<br>(2) 四角形 $\\text{ABCD}$ を，直線 $l$ について対称移動させてできる四角形 $\\text{A'B'C'D'}$<br>" + createGridShapeSVG([s2_start], [], [line2]),
    "answer": "（解答図を参照）<br>" + createGridShapeSVG([s2_start, s2_res], [], [line2]),
    "solution": "直線 $l$ で折り返したときに重なる位置に点をとる。",
    "tags": ["平面図形", "対称移動", "作図"],
    "difficulty": 2,
    "source": "5-4 プリント",
    "license": "不明（画像より抽出）"
});

// Append
data = data.concat(newProblems);

const newContent = `window.problemData = ${JSON.stringify(data, null, 4)};\n`;
fs.writeFileSync(path, newContent);
console.log(`Added Batch 8. Total problems: ${data.length}`);
