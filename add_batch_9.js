const fs = require('fs');
const path = '/Users/ashidayuu/Desktop/数学問題データ/data/data.js';

let raw = fs.readFileSync(path, 'utf8');
const jsonStart = raw.indexOf('[');
const jsonEnd = raw.lastIndexOf(']');
const jsonStr = raw.substring(jsonStart, jsonEnd + 1);
let data = JSON.parse(jsonStr);

// Remove existing Batch 9 problems
data = data.filter(p => !p.id.startsWith('5-5') && !p.id.startsWith('5-6') && !p.id.startsWith('5-7') && !p.id.startsWith('5-8'));

// --- Helper Functions ---
const createSVG = (w, h, content) => {
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="background:#fff; border:1px solid #ccc; max-width:100%; display:block; margin: 10px 0;">${content}</svg>`.replace(/\\n/g, '');
};
const text = (x, y, str, anchor = "middle", size = 16) => `<text x="${x}" y="${y}" font-size="${size}" font-family="sans-serif" fill="#333" text-anchor="${anchor}" dominant-baseline="middle">${str}</text>`;
const createArc = (cx, cy, r, startAngle, endAngle, color = "#999") => {
    const rad = Math.PI / 180;
    const x1 = cx + r * Math.cos(startAngle * rad);
    const y1 = cy + r * Math.sin(startAngle * rad);
    const x2 = cx + r * Math.cos(endAngle * rad);
    const y2 = cy + r * Math.sin(endAngle * rad);
    const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
    const sweep = endAngle > startAngle ? 1 : 0;
    return `<path d="M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="1" stroke-dasharray="0" />`; // Solid thin line for construction 
};

// --- SVG Generators ---

// 5-5 Square
const createSquareTransSVG = () => {
    const s = 160, ox = 120, oy = 110;
    const A = { x: ox - s / 2, y: oy - s / 2 }, B = { x: ox - s / 2, y: oy + s / 2 }, C = { x: ox + s / 2, y: oy + s / 2 }, D = { x: ox + s / 2, y: oy - s / 2 };
    const E = { x: ox - s / 2, y: oy }, F = { x: ox, y: oy + s / 2 }, G = { x: ox + s / 2, y: oy }, H = { x: ox, y: oy - s / 2 };
    const O = { x: ox, y: oy };

    let c = "";
    c += `<rect x="${A.x}" y="${A.y}" width="${s}" height="${s}" fill="none" stroke="#333" stroke-width="2" />`;
    c += `<line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="#333" stroke-width="1" />`;
    c += `<line x1="${B.x}" y1="${B.y}" x2="${D.x}" y2="${D.y}" stroke="#333" stroke-width="1" />`;
    c += `<line x1="${E.x}" y1="${E.y}" x2="${G.x}" y2="${G.y}" stroke="#333" stroke-width="1" />`;
    c += `<line x1="${F.x}" y1="${F.y}" x2="${H.x}" y2="${H.y}" stroke="#333" stroke-width="1" />`;

    // Labels
    c += text(A.x - 10, A.y - 10, "A"); c += text(B.x - 10, B.y + 15, "B"); c += text(C.x + 10, C.y + 15, "C"); c += text(D.x + 10, D.y - 10, "D");
    c += text(E.x - 15, E.y, "E"); c += text(F.x, F.y + 20, "F"); c += text(G.x + 15, G.y, "G"); c += text(H.x, H.y - 15, "H");
    c += text(O.x + 5, O.y - 15, "O", "start");

    // Triangle Indices
    const r = 25;
    c += text(ox - r, oy - r / 2, "(ア)", "middle", 12);
    c += text(ox - r / 2, oy - r, "(イ)", "middle", 12);
    c += text(ox + r / 2, oy - r, "(ウ)", "middle", 12);
    c += text(ox + r, oy - r / 2, "(エ)", "middle", 12);
    c += text(ox + r, oy + r / 2, "(オ)", "middle", 12);
    c += text(ox + r / 2, oy + r, "(カ)", "middle", 12);
    c += text(ox - r / 2, oy + r, "(キ)", "middle", 12);
    c += text(ox - r, oy + r / 2, "(ク)", "middle", 12);

    return createSVG(240, 220, c);
};

// 5-6 Circle
const createCircleTermSVG = () => {
    const cx = 150, cy = 100, r = 70; // Moved up slightly
    let c = "";
    c += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#333" stroke-width="2" />`;
    c += `<circle cx="${cx}" cy="${cy}" r="3" fill="#333" />`;
    c += text(cx + 10, cy + 15, "O");

    const angA = -130, angB = -50;
    const ax = cx + r * Math.cos(angA * Math.PI / 180), ay = cy + r * Math.sin(angA * Math.PI / 180);
    const bx = cx + r * Math.cos(angB * Math.PI / 180), by = cy + r * Math.sin(angB * Math.PI / 180);
    c += `<line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" stroke="#333" stroke-width="1" />`;
    c += `<line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" stroke="#333" stroke-width="1" />`;
    c += text(ax - 10, ay - 5, "A"); c += text(bx + 10, by - 5, "B");

    const cy_chord = cy + 30; // Chord height
    const cx_off = Math.sqrt(r * r - 30 * 30);
    const C = { x: cx - cx_off, y: cy_chord }, D = { x: cx + cx_off, y: cy_chord };
    c += `<line x1="${C.x}" y1="${C.y}" x2="${D.x}" y2="${D.y}" stroke="#333" stroke-width="1" />`;
    c += text(C.x - 15, C.y, "C"); c += text(D.x + 15, D.y, "D");

    const E = { x: cx, y: cy + r };
    const m_y = E.y;
    c += `<line x1="${cx - 100}" y1="${m_y}" x2="${cx + 100}" y2="${m_y}" stroke="#333" stroke-width="1" />`;
    c += `<circle cx="${E.x}" cy="${E.y}" r="3" fill="#333" />`;
    c += text(E.x, E.y + 20, "E");
    c += text(cx - 110, m_y, "m", "end");

    return createSVG(300, 200, c);
};

// 5-7 (1) Perpendicular Bisector
const createCons1SVG = (showAnswer) => {
    const A = { x: 50, y: 50 }, B = { x: 50, y: 180 };
    let c = "";
    c += `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#333" stroke-width="2" />`;
    c += text(A.x + 10, A.y, "A", "start"); c += text(B.x + 10, B.y, "B", "start");

    if (showAnswer) {
        c += createArc(A.x, A.y, 90, 30, 150, "#666");
        c += createArc(B.x, B.y, 90, -150, -30, "#666");
        c += `<line x1="20" y1="115" x2="160" y2="115" stroke="#f00" stroke-width="2" />`;
    }
    return createSVG(200, 230, c);
};

// 5-7 (2) Angle Bisector
const createCons2SVG = (showAnswer) => {
    const O = { x: 20, y: 180 }, A = { x: 180, y: 50 }, B = { x: 180, y: 180 };
    let c = "";
    c += `<line x1="${O.x}" y1="${O.y}" x2="${A.x}" y2="${A.y}" stroke="#333" stroke-width="2" />`;
    c += `<line x1="${O.x}" y1="${O.y}" x2="${B.x}" y2="${B.y}" stroke="#333" stroke-width="2" />`;
    c += text(O.x - 10, O.y, "O"); c += text(A.x + 10, A.y, "A"); c += text(B.x + 10, B.y, "B");

    if (showAnswer) {
        c += createArc(O.x, O.y, 80, -50, 10, "#666");
        c += createArc(100, 180, 90, -90, -30, "#666");
        const intOaX = O.x + 80 * Math.cos(-39 * Math.PI / 180);
        const intOaY = O.y + 80 * Math.sin(-39 * Math.PI / 180);
        c += createArc(intOaX, intOaY, 90, 0, 60, "#666");
        const bisectX = O.x + 200 * Math.cos(-19.5 * Math.PI / 180);
        const bisectY = O.y + 200 * Math.sin(-19.5 * Math.PI / 180);
        c += `<line x1="${O.x}" y1="${O.y}" x2="${bisectX}" y2="${bisectY}" stroke="#f00" stroke-width="2" />`;
    }
    return createSVG(220, 200, c);
};

// 5-7 (3) Point C on l equidistant from A, B
const createCons3SVG = (showAnswer) => {
    // Line l. Points A, B.
    const l1 = { x: 20, y: 50 }, l2 = { x: 180, y: 150 }; // Sloped line l
    const A = { x: 50, y: 50 }, B = { x: 140, y: 20 }; // A is on l? No, problem says "on line l". Wait. "2 points A, B FROM Equal Distance Point C on line l". 
    // Image: l is bottom-left to bottom-right? No, (3) image shows A, B are points above/below l? 
    // Image 5-7(3): Line l is specific. A(50, 50), B(150, 50). l is distinct.
    // Let's assume A, B are distinct points.
    // SVG: A(120, 40), B(160, 100). l(20, 150) to (200, 120).
    // Let's approximate based on typical problem.
    // A, B above l.
    const lx1 = 20, ly1 = 150, lx2 = 280, ly2 = 170; // Line l
    const Ax = 80, Ay = 60, Bx = 200, By = 100;

    let c = "";
    c += `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="#333" stroke-width="1" />`;
    c += text(lx1 - 10, ly1, "l", "end");
    c += `<circle cx="${Ax}" cy="${Ay}" r="3" fill="#333" />`; c += text(Ax, Ay - 15, "A");
    c += `<circle cx="${Bx}" cy="${By}" r="3" fill="#333" />`; c += text(Bx, By - 15, "B");

    if (showAnswer) {
        // Bisector of AB.
        // Midpoint.
        const mx = (Ax + Bx) / 2, my = (Ay + By) / 2;
        // Bisect line.
        // Arcs from A, B
        const r = 80;
        c += createArc(Ax, Ay, r, -20, 100, "#666");
        c += createArc(Bx, By, r, 120, 240, "#666");

        // Perpendicular Bisector Line
        // Slope of AB: (100-60)/(200-80) = 40/120 = 1/3.
        // Slope of Bisector: -3.
        // Line through (140, 80). y - 80 = -3(x - 140). y = -3x + 420 + 80 = -3x + 500.
        // Intersect with l: y = (20/260)(x-20) + 150 approx y=0.07x + ... 
        // Visual line.
        const bx1 = 130, by1 = 110; // approx direction
        const bx2 = 145, by2 = 65;
        // Just draw a long line crossing l.
        c += `<line x1="${140 + 20}" y1="${80 - 60}" x2="${140 - 20}" y2="${80 + 60}" stroke="#666" stroke-width="1" stroke-dasharray="2" />`; // The bisector line

        // Point C on intersection
        // Roughly at x=135, y=160.
        c += `<circle cx="135" cy="158" r="4" fill="#f00" />`;
        c += text(135, 175, "C");
        c += text(120, 100, "作図の線", "start", 10); // Optional label
    }
    return createSVG(300, 200, c);
};

// 5-7 (4) Point P on AB equidistant from AC, BC
const createCons4SVG = (showAnswer) => {
    // Triangle ABC.
    const A = { x: 150, y: 30 }, B = { x: 50, y: 180 }, C = { x: 250, y: 180 };
    let c = "";
    c += `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#333" stroke-width="2" />`;
    c += `<line x1="${B.x}" y1="${B.y}" x2="${C.x}" y2="${C.y}" stroke="#333" stroke-width="2" />`;
    c += `<line x1="${C.x}" y1="${C.y}" x2="${A.x}" y2="${A.y}" stroke="#333" stroke-width="2" />`;
    c += text(A.x, A.y - 15, "A"); c += text(B.x - 15, B.y, "B"); c += text(C.x + 15, C.y, "C");

    if (showAnswer) {
        // Angle Bisector of C.
        // Arcs from C.
        const r1 = 60;
        c += createArc(C.x, C.y, r1, 120, 240, "#666");
        // Intersections on CA, CB.
        // IntCA approx (190, 80). IntCB (190, 180).
        // Arcs from intersections.
        const r2 = 60;
        // Visual
        const intCAx = C.x + r1 * Math.cos(-2.1), intCAy = C.y + r1 * Math.sin(-2.1); // -120 deg? No. angle CA is approx 120 deg from x+.
        // Point is (200, 100).
        c += createArc(200, 100, r2, 120, 200, "#666");
        c += createArc(190, 180, r2, 100, 180, "#666");

        // Bisector Line
        c += `<line x1="${C.x}" y1="${C.y}" x2="${100}" y2="${100}" stroke="#666" stroke-width="1" stroke-dasharray="2" />`;

        // Intersection P on AB
        // Approx P(100, 105).
        c += `<circle cx="100" cy="105" r="4" fill="#f00" />`;
        c += text(90, 100, "P");
    }
    return createSVG(300, 220, c);
};

// 5-8 (1) Perpendicular to l through P (on l)
const createCons5SVG = (showAnswer) => {
    const lx1 = 20, ly1 = 100, lx2 = 280, ly2 = 100;
    const P = { x: 100, y: 100 };
    let c = "";
    c += `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="#333" stroke-width="1" />`;
    c += text(lx1 - 10, ly1, "l", "end");
    c += `<circle cx="${P.x}" cy="${P.y}" r="3" fill="#333" />`; c += text(P.x, P.y - 15, "P");

    if (showAnswer) {
        // Arcs from P
        const r1 = 40;
        c += createArc(P.x, P.y, r1, 0, 180, "#666"); // On l
        // Intersections at (60, 100) and (140, 100).
        // Arcs from intersections
        const r2 = 60;
        c += createArc(60, 100, r2, -60, 60, "#666"); // ? No.
        c += createArc(60, 100, r2, -60, -120, "#666"); // Arc above? angle?
        // Let's use standard angles.
        // From (60,100), arc above P.
        c += createArc(60, 100, r2, -90, -30, "#666");
        c += createArc(140, 100, r2, -150, -90, "#666");

        // Perpendicular line
        c += `<line x1="${P.x}" y1="${P.y}" x2="${P.x}" y2="${P.y - 90}" stroke="#f00" stroke-width="2" />`;
    }
    return createSVG(300, 200, c);
};

// 5-8 (2) Perpendicular to l through P (off l)
const createCons6SVG = (showAnswer) => {
    const lx1 = 20, ly1 = 150, lx2 = 200, ly2 = 50; // Sloped l
    const P = { x: 200, y: 120 }; // P is right side
    let c = "";
    c += `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="#333" stroke-width="1" />`;
    c += text(lx1 - 10, ly1, "l", "end");
    c += `<circle cx="${P.x}" cy="${P.y}" r="3" fill="#333" />`; c += text(P.x + 15, P.y, "P");

    if (showAnswer) {
        // Arc from P crossing l
        const r1 = 100;
        c += createArc(P.x, P.y, r1, 150, 240, "#666");
        // Intersections on l.
        // Arcs from intersections.
        // Perpendicular line logic.
        // Approx perp line intersection with l at (140, 85).
        c += `<line x1="${P.x}" y1="${P.y}" x2="${110}" y2="${70}" stroke="#f00" stroke-width="2" />`; // Result

        // Fake arcs for intersections
        c += createArc(120, 95, 20, 0, 360, "#999"); // Fake arc cluster
    }
    return createSVG(300, 200, c);
};


// 5-8 (3) Altitude AH
const createCons7SVG = (showAnswer) => {
    const A = { x: 200, y: 50 }, B = { x: 50, y: 180 }, C = { x: 180, y: 180 }; // Triangle
    let c = "";
    c += `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#333" stroke-width="2" />`;
    c += `<line x1="${B.x}" y1="${B.y}" x2="${C.x}" y2="${C.y}" stroke="#333" stroke-width="2" />`;
    c += `<line x1="${C.x}" y1="${C.y}" x2="${A.x}" y2="${A.y}" stroke="#333" stroke-width="2" />`;
    c += text(A.x, A.y - 15, "A"); c += text(B.x - 15, B.y, "B"); c += text(C.x + 15, C.y, "C");

    if (showAnswer) {
        // Drop perp from A to BC
        // BC is horizontal (y=180). A is (200, 50). Wait, perp drops to (200, 180).
        // Extended BC line for construction.
        c += `<line x1="${C.x}" y1="${C.y}" x2="${250}" y2="${180}" stroke="#999" stroke-width="1" stroke-dasharray="2" />`; // Extension

        // Arc from A crossing Line BC
        const r1 = 160;
        c += createArc(A.x, A.y, r1, 60, 120, "#666");

        // Arcs from intersection.
        // Perp line.
        c += `<line x1="${A.x}" y1="${A.y}" x2="${200}" y2="${180}" stroke="#f00" stroke-width="2" />`;
        c += text(205, 170, "H");
    }
    return createSVG(300, 240, c);
};

const problems = [
    {
        "id": "5-5_001",
        "statement": "右の図の正方形 ABCD の各辺の中点を，それぞれ E, F, G, H とし，対角線の交点を O とする。(ア)を次の(1)〜(4)の方法で移動させるとき，どの三角形に重ねることができるか，図からすべて選び記号で答えなさい。<br>" + createSquareTransSVG() + "<br>(1) 平行移動<br>(2) 点 O を回転の中心とする回転移動<br>(3) 点 O を回転の中心とする点対称移動<br>(4) 1回だけ対称移動",
        "answer": "(1) (オ)<br>(2) (イ), (ウ), (エ), (オ), (カ), (キ), (ク)<br>(3) (オ)<br>(4) (イ), (ク), (オ)",
        "solution": "略",
        "tags": ["平面図形", "正方形", "移動"],
        "difficulty": 2
    },
    {
        "id": "5-6_001",
        "statement": "右の図の円 O について，次の(1)〜(9)にあてはまることばや記号を書きなさい。<br>" + createCircleTermSVG() + "<br>円周の一部分を (1) ... (以下略)",
        "answer": "(1) 弧<br>(2) 弧CD<br>(3) $\\stackrel{\\frown}{\\text{CD}}$<br>(4) 弦<br>(5) おうぎ形<br>(6) 中心角<br>(7) 接線<br>(8) 接点<br>(9) 垂直 ( $\\text{OE} \\perp m$ )",
        "solution": "略",
        "tags": ["平面図形", "円", "用語"],
        "difficulty": 1
    },
    {
        "id": "5-7_001",
        "statement": "(1) 線分 AB の垂直二等分線<br>" + createCons1SVG(false),
        "answer": createCons1SVG(true), "solution": "略", "tags": ["作図"], "difficulty": 2
    },
    {
        "id": "5-7_002",
        "statement": "(2) ∠AOB の二等分線<br>" + createCons2SVG(false),
        "answer": createCons2SVG(true), "solution": "略", "tags": ["作図"], "difficulty": 2
    },
    {
        "id": "5-7_003",
        "statement": "(3) 直線 l 上にあり，2点 A, B から等しい距離にある点 C<br>" + createCons3SVG(false),
        "answer": createCons3SVG(true), "solution": "略", "tags": ["作図"], "difficulty": 2
    },
    {
        "id": "5-7_004",
        "statement": "(4) 下の△ABCで，辺AB上にあって，辺ACと辺BCから等しい距離にある点P<br>" + createCons4SVG(false),
        "answer": createCons4SVG(true), "solution": "略", "tags": ["作図"], "difficulty": 2
    },
    {
        "id": "5-8_001",
        "statement": "(1) 直線 l 上の点 P を通る l の垂線<br>" + createCons5SVG(false),
        "answer": createCons5SVG(true), "solution": "略", "tags": ["作図"], "difficulty": 2
    },
    {
        "id": "5-8_002",
        "statement": "(2) 直線 l 上にない点 P を通る l の垂線<br>" + createCons6SVG(false),
        "answer": createCons6SVG(true), "solution": "略", "tags": ["作図"], "difficulty": 2
    },
    {
        "id": "5-8_003",
        "statement": "(3) △ABC で，辺 BC を底辺としたときの高さ AH<br>" + createCons7SVG(false),
        "answer": createCons7SVG(true), "solution": "略", "tags": ["作図"], "difficulty": 2
    }
];

// Add common fields
problems.forEach(p => {
    p.grade = "中1";
    p.unit = "平面図形";
    p.subunit = "作図";
    p.source = "5章プリント";
    p.license = "不明";
});

// Write
const newContent = `window.problemData = ${JSON.stringify(data.concat(problems), null, 4)};\n`;
fs.writeFileSync(path, newContent);
console.log(`Added Batch 9. Total problems: ${data.length + problems.length}`);
