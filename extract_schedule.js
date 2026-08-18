const fs = require('fs');
const path = require('path');

const filePath = 'C:\\Users\\f-yoshino\\CascadeProjects\\schedule_unicode.csv';
const outputFile = 'C:\\Users\\f-yoshino\\CascadeProjects\\extracted_schedule.json';

const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

const schedule = [];
let currentDate = null;
let currentTime = null;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Check if line contains date (format: MM/DD(weekday))
    const dateMatch = line.match(/^(\d{2}\/\d{2}\(.+\))/);
    if (dateMatch) {
        currentDate = dateMatch[1];
        currentTime = null;
    }
    // Check if line contains time (format: HH:MM - HH:MM)
    else if (line.match(/^\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}/)) {
        currentTime = line.split(',')[0];
    }
    
    // Check if teacher name appears in this line
    if (line.includes('吉野文博')) {
        // Look backwards for class name (usually 1-3 lines before)
        let className = null;
        for (let j = Math.max(0, i - 5); j < i; j++) {
            const prevLine = lines[j];
            const classMatch = prevLine.match(/(J\d+:\d+|初級[IV]+:\d+|中級[IV]+:\d+|上級[ABC]?:\d+|S:\d+|A:\d+|B:\d+|C:\d+|D:\d+|N1文法體驗|体験授業)/);
            if (classMatch) {
                className = classMatch[1];
                break;
            }
        }
        
        schedule.push({
            line: i + 1,
            date: currentDate,
            time: currentTime,
            class: className,
            teacher: '吉野文博'
        });
    }
}

console.log(`Found ${schedule.length} classes taught by 吉野文博\n`);
schedule.forEach(item => {
    console.log(`Line ${item.line}: Date: ${item.date}, Time: ${item.time}, Class: ${item.class}`);
});

// Save to JSON
fs.writeFileSync(outputFile, JSON.stringify(schedule, null, 2), 'utf8');
console.log(`\nSaved to ${outputFile}`);
