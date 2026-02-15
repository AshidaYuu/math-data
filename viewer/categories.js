const problems = [
    // 1年 数と式
    {
        grade: "中1",
        domain: "数と式",
        unit: "正の数・負の数",
        items: [
            "正の数と負の数の必要性と意味",
            "正の数と負の数の四則計算",
            "正の数と負の数の活用"
        ]
    },
    {
        grade: "中1",
        domain: "数と式",
        unit: "文字を用いた式",
        items: [
            "文字を用いることの必要性と意味",
            "文字を用いた式における乗法と除法の表し方",
            "一次式の加法と減法",
            "文字を用いた式の活用" // 数量の関係や法則などを式に表す
        ]
    },
    {
        grade: "中1",
        domain: "数と式",
        unit: "一元一次方程式",
        items: [
            "方程式の必要性と意味",
            "一元一次方程式の解き方",
            "一元一次方程式の活用"
        ]
    },
    // 1年 図形
    {
        grade: "中1",
        domain: "図形",
        unit: "平面図形",
        items: [
            "図形の性質", // 直線と角，円，多角形など
            "図形の移動", // 平行，回転，対称
            "作図"        // 基本的な作図
        ]
    },
    {
        grade: "中1",
        domain: "図形",
        unit: "空間図形",
        items: [
            "空間における直線や平面の位置関係",
            "空間図形の構成と表現", // 見取図，展開図，投影図
            "扇形の弧の長さと面積",
            "立体の表面積と体積"
        ]
    },
    // 1年 関数
    {
        grade: "中1",
        domain: "関数",
        unit: "比例，反比例",
        items: [
            "関数関係の意味",
            "比例", // 式，表，グラフ
            "反比例", // 式，表，グラフ
            "比例，反比例の活用"
        ]
    },
    // 1年 データの活用
    {
        grade: "中1",
        domain: "データの活用",
        unit: "データの分布",
        items: [
            "ヒストグラムや相対度数",
            "データの分布の傾向",
            "コンピュータの活用"
        ]
    },
    {
        grade: "中1",
        domain: "データの活用",
        unit: "不確定な事象の起こりやすさ",
        items: [
            "確率の必要性と意味（多数回の試行）"
        ]
    },

    // 2年 数と式
    {
        grade: "中2",
        domain: "数と式",
        unit: "文字を用いた式", // Note: MEXT uses this name. Textbooks often say "式の計算"
        items: [
            "単項式と多項式",
            "整式の加減",
            "単項式の乗除",
            "文字を用いた式の活用" // 等式の変形，説明
        ]
    },
    {
        grade: "中2",
        domain: "数と式",
        unit: "連立二元一次方程式",
        items: [
            "連立方程式の必要性と意味",
            "連立方程式の解き方",
            "連立方程式の活用"
        ]
    },
    // 2年 図形
    {
        grade: "中2",
        domain: "図形",
        unit: "基本的な平面図形の性質",
        items: [
            "平行線と角",
            "多角形の角"
        ]
    },
    {
        grade: "中2",
        domain: "図形",
        unit: "図形の合同",
        items: [
            "三角形の合同条件",
            "証明の進め方",
            "三角形と四角形の性質" // 平行四辺形など
        ]
    },
    // 2年 関数
    {
        grade: "中2",
        domain: "関数",
        unit: "一次関数",
        items: [
            "一次関数とグラフ",
            "一次関数の方程式",
            "一次関数の活用"
        ]
    },
    // 2年 データの活用
    {
        grade: "中2",
        domain: "データの活用",
        unit: "データの分布", // Note: Same unit name as G1 in guidelines, but content is box plots
        items: [
            "四分位範囲と箱ひげ図",
            "データの分布の比較"
        ]
    },
    {
        grade: "中2",
        domain: "データの活用",
        unit: "不確定な事象の起こりやすさ", // Note: Probability based on outcomes
        items: [
            "場合の数と確率",
            "確率の計算"
        ]
    },

    // 3年 数と式
    {
        grade: "中3",
        domain: "数と式",
        unit: "多項式",
        items: [
            "多項式の乗法・除法", // 展開
            "因数分解",
            "式の計算の活用"
        ]
    },
    {
        grade: "中3",
        domain: "数と式",
        unit: "平方根",
        items: [
            "平方根の意味",
            "根号を含む式の計算",
            "平方根の活用"
        ]
    },
    {
        grade: "中3",
        domain: "数と式",
        unit: "二次方程式",
        items: [
            "二次方程式とその解き方",
            "二次方程式の活用"
        ]
    },
    // 3年 図形
    {
        grade: "中3",
        domain: "図形",
        unit: "図形の相似",
        items: [
            "相似な図形",
            "平行線と線分の比",
            "相似の活用"
        ]
    },
    {
        grade: "中3",
        domain: "図形",
        unit: "円",
        items: [
            "円周角の定理",
            "円周角の定理の活用"
        ]
    },
    {
        grade: "中3",
        domain: "図形",
        unit: "三平方の定理",
        items: [
            "三平方の定理",
            "三平方の定理の活用"
        ]
    },
    // 3年 関数
    {
        grade: "中3",
        domain: "関数",
        unit: "関数y=ax^2",
        items: [
            "関数y=ax^2の特徴",
            "関数y=ax^2の活用"
        ]
    },
    // 3年 データの活用
    {
        grade: "中3",
        domain: "データの活用",
        unit: "標本調査",
        items: [
            "標本調査の意味",
            "標本調査の活用"
        ]
    }
];

if (typeof window !== 'undefined') {
    window.curriculumCategories = problems;
} else if (typeof module !== 'undefined' && module.exports) {
    module.exports = problems;
}
