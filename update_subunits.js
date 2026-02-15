const fs = require('fs');

const filePath = '/Users/ashidayuu/Desktop/数学問題データ/data/data.js';
const rawContent = fs.readFileSync(filePath, 'utf8');

// Extract JSON part
const jsonStart = rawContent.indexOf('[');
const jsonEnd = rawContent.lastIndexOf(']');
const jsonStr = rawContent.substring(jsonStart, jsonEnd + 1);

let data = JSON.parse(jsonStr);

data = data.map(item => {
    if (item.unit === '文字を用いた式') {
        if (item.id.startsWith('2-4') || item.id.startsWith('2-5') || item.id.startsWith('2-6') || item.id.startsWith('2-7')) {
            item.subunit = '文字式の表し方';
        } else if (item.id.startsWith('2-8') || item.id.startsWith('2-10') || item.id.startsWith('2-11') || item.id.startsWith('2-12') || item.id.startsWith('2-13')) {
            item.subunit = '1次式の計算';
        } else if (item.id.startsWith('2-14') || item.id.startsWith('2-15')) {
            item.subunit = '文字式の利用';
        }
    } else if (item.unit === '一元一次方程式') {
        if (item.id.startsWith('2-16') || item.id.startsWith('2-17')) {
            item.subunit = '方程式とその解';
        } else if (item.id.startsWith('3-3') || item.id.startsWith('3-4') || item.id.startsWith('3-5') || item.id.startsWith('3-6')) {
            item.subunit = '方程式の解き方';
        } else if (item.id.startsWith('3-7')) {
            item.subunit = '方程式の利用';
        }
    }
    return item;
});

const newContent = `const problemData = ${JSON.stringify(data, null, 4)};\n`;

fs.writeFileSync(filePath, newContent);
console.log('Updated data.js with subunits');
