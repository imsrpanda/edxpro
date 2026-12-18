const fs = require('fs');

const ch1_2 = JSON.parse(fs.readFileSync('scratch/py_ch1_ch2.json'));
const ch3 = JSON.parse(fs.readFileSync('scratch/py_ch3.json'));
const ch4 = JSON.parse(fs.readFileSync('scratch/py_ch4.json'));
const ch5 = JSON.parse(fs.readFileSync('scratch/py_ch5.json'));
const { ch6, ch7 } = JSON.parse(fs.readFileSync('scratch/py_ch6_ch7.json'));

const allChapters = [...ch1_2, ch3, ch4, ch5, ch6, ch7];
console.log('Total Chapters:', allChapters.length);
let totalTopics = 0;
allChapters.forEach(c => {
  console.log('Ch ' + c.number + ': ' + c.title + ' (' + c.topics.length + ' topics)');
  totalTopics += c.topics.length;
});
console.log('Total Topics:', totalTopics);
