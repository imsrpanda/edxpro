const fs = require('fs');
const content = fs.readFileSync('C:/Users/susmi/Downloads/edxpro/edxjava/src/data/chaptersData.ts', 'utf8');

const regex = /"id":\s*"([^"]+)",\s*"title":\s*"([^"]+)"/g;
let match;
const topics = [];
while ((match = regex.exec(content)) !== null) {
  topics.push({ id: match[1], title: match[2] });
}

console.log(`Total topics found: ${topics.length}`);
topics.forEach((t, i) => {
  console.log(`${i + 1}. [${t.id}] ${t.title}`);
});
