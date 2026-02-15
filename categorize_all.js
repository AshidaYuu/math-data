const fs = require('fs');
const path = require('path');

const filePath = '/Users/ashidayuu/Desktop/数学問題データ/data/data.js';

try {
    let rawContent = fs.readFileSync(filePath, 'utf8');

    // safe parsing
    let data;
    if (rawContent.includes('const problemData =')) {
        const jsonStart = rawContent.indexOf('[');
        const jsonEnd = rawContent.lastIndexOf(']');
        const jsonStr = rawContent.substring(jsonStart, jsonEnd + 1);
        data = JSON.parse(jsonStr);
    } else if (rawContent.includes('window.problemData =')) {
        const jsonStart = rawContent.indexOf('[');
        const jsonEnd = rawContent.lastIndexOf(']');
        const jsonStr = rawContent.substring(jsonStart, jsonEnd + 1);
        data = JSON.parse(jsonStr);
    } else {
        // Assume pure JSON
        data = JSON.parse(rawContent);
    }

    data = data.map(item => {
        const id = item.id;

        // --- Grade 1: 正の数・負の数 ---
        if (item.unit === '正の数・負の数') {
            if (id.startsWith('1-1_') || id.startsWith('1-2_') || id.startsWith('1-3_')) {
                item.subunit = '正の数・負の数';
            } else if (id.startsWith('1-4_') || id.startsWith('1-5_') || id.startsWith('1-6_') || id.startsWith('1-7_') || id.startsWith('1-8_') || id.startsWith('1-9_') || id.startsWith('1-10_') || id.startsWith('1-11_') || id.startsWith('1-12_') || id.startsWith('1-13_')) {
                item.subunit = '加法と減法';
            } else if (id.startsWith('1-14_') || id.startsWith('1-15_') || id.startsWith('1-16_') || id.startsWith('1-17_') || id.startsWith('1-18_') || id.startsWith('1-19_')) {
                item.subunit = '乗法と除法';
            } else {
                // 1-20 ~ 1-25
                item.subunit = '四則混合計算';
            }
        }

        // --- Grade 1: 文字を用いた式 ---
        else if (item.unit === '文字を用いた式') {
            if (id.startsWith('2-4') || id.startsWith('2-5') || id.startsWith('2-6') || id.startsWith('2-7')) {
                item.subunit = '文字式の表し方';
            } else if (id.startsWith('2-8') || id.startsWith('2-9') || id.startsWith('2-10') || id.startsWith('2-11') || id.startsWith('2-12') || id.startsWith('2-13')) {
                item.subunit = '1次式の計算';
            } else if (id.startsWith('2-14') || id.startsWith('2-15')) {
                item.subunit = '文字式の利用';
            }
        }

        // --- Grade 1: 一元一次方程式 ---
        else if (item.unit === '一元一次方程式') {
            if (id.startsWith('2-16') || id.startsWith('2-17')) {
                item.subunit = '方程式とその解';
            } else if (id.startsWith('3-3') || id.startsWith('3-4') || id.startsWith('3-5') || id.startsWith('3-6')) {
                item.subunit = '方程式の解き方';
            } else if (id.startsWith('3-7') || id.startsWith('3-8') || id.startsWith('3-9')) {
                item.subunit = '方程式の利用';
            } else if (id.startsWith('3-10')) {
                item.subunit = '比例式';
            }
        }

        // --- Grade 1: 比例と反比例 (Functions) ---
        else if (item.unit === '比例と反比例') {
            if (id.startsWith('4-1')) {
                item.subunit = '関数';
            } else if (id.startsWith('4-2')) {
                item.subunit = '変域';
            } else if (id.startsWith('4-3')) {
                item.subunit = '比例';
            } else if (id.startsWith('4-4')) {
                item.subunit = '座標';
            } else if (id.startsWith('4-5') || id.startsWith('4-6')) {
                item.subunit = '比例のグラフ';
            }
        }

        // --- Grade 1: 平面図形 (Geo) ---
        else if (item.unit === '平面図形') {
            if (id.startsWith('geo_')) {
                item.subunit = '円とおうぎ形';
            }
        }

        return item;
    });

    // Write back as window.problemData = ... to ensure global availability without modules
    const newContent = `window.problemData = ${JSON.stringify(data, null, 4)};\n`;
    fs.writeFileSync(filePath, newContent);
    console.log(`Successfully categorized ${data.length} problems.`);

} catch (err) {
    console.error('Error processing data.js:', err);
    process.exit(1);
}
