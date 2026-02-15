const fs = require('fs');

const filePath = '/Users/ashidayuu/Desktop/数学問題データ/data/data.js';
let rawContent = fs.readFileSync(filePath, 'utf8');

// Parse extraction
let data;
const jsonStart = rawContent.indexOf('[');
const jsonEnd = rawContent.lastIndexOf(']');
const jsonStr = rawContent.substring(jsonStart, jsonEnd + 1);
data = JSON.parse(jsonStr);

const newProblems = [
    // --- 3-8: Equations Application (Distribution) ---
    {
        "id": "3-8_001",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "方程式の利用",
        "format": "numeric",
        "statement": "次の問いに答えなさい。<br>(1) 何人かの生徒で，あめを同じ数ずつ分ける。1人に 5個ずつ分けると 12個余り，7個ずつ分けると 4個足りない。生徒の人数とあめの個数を求めなさい。",
        "assets": [],
        "answer": "生徒 8人，あめ 52個",
        "solution": "生徒の人数を $x$ 人とする。<br>あめの個数は $5x + 12$ と表せる。また，$7x - 4$ とも表せる。<br>$5x + 12 = 7x - 4$<br>$-2x = -16$<br>$x = 8$<br>あめの個数は $5 \\times 8 + 12 = 52$個。",
        "tags": ["方程式の利用", "過不足"],
        "difficulty": 2,
        "source": "3-8 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "3-8_002",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "方程式の利用",
        "format": "numeric",
        "statement": "次の問いに答えなさい。<br>(2) 生徒を長いすに 6人ずつ座らせると 19人が座れない。7人ずつ座らせると 1脚だけ 5人になった。長いすの数と生徒の人数を求めなさい。",
        "assets": [],
        "answer": "長いす 21脚，生徒 145人",
        "solution": "長いすの数を $x$ 脚とする。<br>生徒の人数は $6x + 19$。<br>7人ずつ座ると「1脚だけ5人」なので、$(x-1)$ 脚には7人座り、残りの1脚に5人座る。<br>生徒数 = $7(x-1) + 5$。<br>$6x + 19 = 7(x-1) + 5$<br>$6x + 19 = 7x - 7 + 5$<br>$6x + 19 = 7x - 2$<br>$-x = -21$, $x = 21$<br>生徒数 = $6 \\times 21 + 19 = 126 + 19 = 145$人。",
        "tags": ["方程式の利用", "過不足", "長いす"],
        "difficulty": 3,
        "source": "3-8 プリント",
        "license": "不明（画像より抽出）"
    },
    // --- 3-9: Equations Application (Speed) ---
    {
        "id": "3-9_001",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "方程式の利用",
        "format": "numeric",
        "statement": "2kmはなれた図書館まで，先に姉が歩いて家を出発し，その 15分後に同じ道を弟が自転車で追いかけることになった。姉は分速 40m で歩き，弟は分速 90m で進むとき，次の問いに答えなさい。<br>(1) 弟は，家を出発してから何分後に姉に追いついたか求めなさい。",
        "assets": [],
        "answer": "12分後",
        "solution": "弟が出発してからの時間を $x$ 分とする。<br>姉が歩いた時間は $(15+x)$ 分。<br>姉の道のり = 弟の道のり なので、<br>$40(15+x) = 90x$<br>$600 + 40x = 90x$<br>$50x = 600$<br>$x = 12$",
        "tags": ["方程式の利用", "速さ", "追いつく"],
        "difficulty": 2,
        "source": "3-9 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "3-9_002",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "方程式の利用",
        "format": "numeric",
        "statement": "問題(1)で，弟が追いついたのは，家から何 m はなれた地点か求めなさい。",
        "assets": [],
        "answer": "1080 m",
        "solution": "弟の道のりは 分速90m $\\times$ 12分 = $90 \\times 12 = 1080$ m。<br>（姉の道のりで計算しても $40 \\times (15+12) = 40 \\times 27 = 1080$ m）",
        "tags": ["方程式の利用", "速さ", "道のり"],
        "difficulty": 1,
        "source": "3-9 プリント",
        "license": "不明（画像より抽出）"
    },
    // --- 3-10: Ratios ---
    {
        "id": "3-10_001",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "比例式",
        "format": "expression",
        "statement": "次の問いに答えなさい。<br>(1) 次の比の値を求めなさい。<br>① $7:9$　② $12:30$",
        "assets": [],
        "answer": "① $\\frac{7}{9}$　② $\\frac{2}{5}$",
        "solution": "比 $a:b$ の値は $\\frac{a}{b}$。<br>② $\\frac{12}{30} = \\frac{2}{5}$（約分する）",
        "tags": ["比", "比の値"],
        "difficulty": 1,
        "source": "3-10 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "3-10_002",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "比例式",
        "format": "expression",
        "statement": "次の問いに答えなさい。<br>(2) 次の $x$ の値を求めなさい。<br>① $(x+1):4 = 6:8$　② $x:12 = \\frac{1}{3}:8$",
        "assets": [],
        "answer": "① $x=2$　② $x=\\frac{1}{2} (0.5)$",
        "solution": "① 外項の積 = 内項の積 より $8(x+1) = 24$。<br>$x+1=3$, $x=2$。<br>② $8x = 12 \\times \\frac{1}{3} = 4$。<br>$x = \\frac{4}{8} = \\frac{1}{2}$。",
        "tags": ["比", "比例式", "方程式"],
        "difficulty": 2,
        "source": "3-10 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "3-10_003",
        "grade": "中1",
        "domain": "数と式",
        "unit": "一元一次方程式",
        "subunit": "比例式",
        "format": "numeric",
        "statement": "次の問いに答えなさい。<br>(3) 花だんに赤いパンジーと黄色いパンジーを $2:5$ の割合で植える。赤いパンジーを 24本植えると，黄色いパンジーは何本植えればよいか求めなさい。",
        "assets": [],
        "answer": "60 本",
        "solution": "黄色いパンジーの本数を $x$ 本とする。<br>$2:5 = 24:x$<br>$2x = 120$<br>$x = 60$",
        "tags": ["比", "文章題"],
        "difficulty": 2,
        "source": "3-10 プリント",
        "license": "不明（画像より抽出）"
    },
    // --- 4-1: Functions ---
    {
        "id": "4-1_001",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "関数",
        "format": "choice",
        "statement": "次のことがらで，$y$ は $x$ の関数であるものには○，そうでないものには×を書きなさい。<br>(1) 正三角形の 1辺の長さが $x$ cmのとき，周の長さは $y$ cmである。",
        "assets": [],
        "answer": "○",
        "solution": "周の長さ = $3 \\times x$ なので $y=3x$。$x$ を決めると $y$ がただ一つ決まる。",
        "tags": ["関数", "定義"],
        "difficulty": 1,
        "source": "4-1 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-1_002",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "関数",
        "format": "choice",
        "statement": "次のことがらで，$y$ は $x$ の関数であるものには○，そうでないものには×を書きなさい。<br>(2) $x$ ページある本の定価は $y$ 円である。",
        "assets": [],
        "answer": "×",
        "solution": "ページ数が決まっても，定価は本によって異なるため一つに決まらない。",
        "tags": ["関数", "定義"],
        "difficulty": 1,
        "source": "4-1 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-1_003",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "関数",
        "format": "choice",
        "statement": "次のことがらで，$y$ は $x$ の関数であるものには○，そうでないものには×を書きなさい。<br>(3) 100円の消しゴムを $x$ 個買ったときの代金は $y$ 円である。",
        "assets": [],
        "answer": "○",
        "solution": "$y = 100x$。$x$ が決まれば代金 $y$ は決まる。",
        "tags": ["関数", "定義"],
        "difficulty": 1,
        "source": "4-1 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-1_004",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "関数",
        "format": "choice",
        "statement": "次のことがらで，$y$ は $x$ の関数であるものには○，そうでないものには×を書きなさい。<br>(4) 周の長さが $x$ cmの長方形の面積は $y$ cm$^2$である。",
        "assets": [],
        "answer": "×",
        "solution": "周の長さが同じでも，縦と横の長さの組み合わせは無数にあり，面積は一つに決まらない。<br>（例：周10cm → 縦1,横4なら面積4。縦2,横3なら面積6）",
        "tags": ["関数", "定義", "反例"],
        "difficulty": 2,
        "source": "4-1 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-1_005",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "関数",
        "format": "choice",
        "statement": "次のことがらで，$y$ は $x$ の関数であるものには○，そうでないものには×を書きなさい。<br>(5) 自然数 $x$ の絶対値は $y$ である。",
        "assets": [],
        "answer": "○",
        "solution": "自然数は正の整数なので，その絶対値は自分自身と等しい（$y=x$）。一つに決まる。",
        "tags": ["関数", "定義", "絶対値"],
        "difficulty": 2,
        "source": "4-1 プリント",
        "license": "不明（画像より抽出）"
    },
    // --- 4-2: Ranges ---
    {
        "id": "4-2_001",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "変域",
        "format": "expression",
        "statement": "次のようなどの $x$ の変域を不等号を使って表しなさい。<br>① $x$ は $-8$ より大きい",
        "assets": [],
        "answer": "$x > -8$",
        "solution": "「より大きい」は等号を含まない。",
        "tags": ["変域", "不等号"],
        "difficulty": 1,
        "source": "4-2 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-2_002",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "変域",
        "format": "expression",
        "statement": "次のようなどの $x$ の変域を不等号を使って表しなさい。<br>② $x$ は $-4$ より小さい",
        "assets": [],
        "answer": "$x < -4$",
        "solution": "「より小さい（未満）」は等号を含まない。",
        "tags": ["変域", "不等号"],
        "difficulty": 1,
        "source": "4-2 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-2_003",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "変域",
        "format": "expression",
        "statement": "次のようなどの $x$ の変域を不等号を使って表しなさい。<br>③ $x$ は 5 以上",
        "assets": [],
        "answer": "$x \\geqq 5$",
        "solution": "「以上」は等号を含む。",
        "tags": ["変域", "不等号"],
        "difficulty": 1,
        "source": "4-2 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-2_004",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "変域",
        "format": "expression",
        "statement": "次のようなどの $x$ の変域を不等号を使って表しなさい。<br>④ $x$ は $-5$ 以上 6 以下",
        "assets": [],
        "answer": "$-5 \\leqq x \\leqq 6$",
        "solution": "どちらも等号を含む。",
        "tags": ["変域", "不等号"],
        "difficulty": 2,
        "source": "4-2 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-2_005",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "変域",
        "format": "expression",
        "statement": "次のようなどの $x$ の変域を不等号を使って表しなさい。<br>⑤ $x$ は $-2$ より大きく 7 以下",
        "assets": [],
        "answer": "$-2 < x \\leqq 7$",
        "solution": "$-2$ は含まない($<$), 7 は含む($\\leqq$)。",
        "tags": ["変域", "不等号"],
        "difficulty": 2,
        "source": "4-2 プリント",
        "license": "不明（画像より抽出）"
    },
    {
        "id": "4-2_006",
        "grade": "中1",
        "domain": "関数",
        "unit": "比例と反比例",
        "subunit": "変域",
        "format": "expression",
        "statement": "次のようなどの $x$ の変域を不等号を使って表しなさい。<br>⑥ $x$ は $-2$ 以上 8 未満",
        "assets": [],
        "answer": "$-2 \\leqq x < 8$",
        "solution": "$-2$ は含む($\\leqq$), 8 は含まない($<$)。",
        "tags": ["変域", "不等号"],
        "difficulty": 2,
        "source": "4-2 プリント",
        "license": "不明（画像より抽出）"
    }
];

// Append and Save
data = data.concat(newProblems);
const newContent = `window.problemData = ${JSON.stringify(data, null, 4)};\n`;
fs.writeFileSync(filePath, newContent);
console.log(`Added ${newProblems.length} new problems. Total: ${data.length}`);
