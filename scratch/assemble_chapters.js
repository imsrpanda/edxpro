const fs = require('fs');

const {
  lesson1_1,
  lesson1_5,
  lesson2_2,
  lesson2_3,
  lesson6_2,
  lesson6_6
} = JSON.parse(fs.readFileSync('C:/Users/susmi/Downloads/edxpro/scratch/new_topics.json', 'utf8'));

// Read existing chaptersData.ts
const existingContent = fs.readFileSync('C:/Users/susmi/Downloads/edxpro/edxjava/src/data/chaptersData.ts', 'utf8');

const startMarker = 'export const CHAPTERS_DATA: Chapter[] = ';
const endMarker = '\n];';

const startIndex = existingContent.indexOf(startMarker);
const endIndex = existingContent.indexOf(endMarker, startIndex);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find markers in chaptersData.ts');
  process.exit(1);
}

const jsonSlice = existingContent.substring(startIndex + startMarker.length, endIndex + 2).trim();

const chapters = JSON.parse(jsonSlice);
console.log('Successfully parsed ' + chapters.length + ' chapters.');

// 1. Chapter 1:
// Insert lesson1_1 as first topic
// Replace text-blocks-collections with lesson1_5
const ch1 = chapters[0];
ch1.topics.unshift(lesson1_1);
const ch1_txt_idx = ch1.topics.findIndex(t => t.id === 'text-blocks-collections');
if (ch1_txt_idx !== -1) {
  ch1.topics[ch1_txt_idx] = lesson1_5;
}
console.log('Chapter 1 topics: ' + ch1.topics.length);

// 2. Chapter 2:
// Insert lesson2_2 and lesson2_3 after polymorphism-vtable-dispatch
const ch2 = chapters[1];
const ch2_poly_idx = ch2.topics.findIndex(t => t.id === 'polymorphism-vtable-dispatch');
if (ch2_poly_idx !== -1) {
  ch2.topics.splice(ch2_poly_idx + 1, 0, lesson2_2, lesson2_3);
}
console.log('Chapter 2 topics: ' + ch2.topics.length);

// 3. Chapter 6:
// Insert lesson6_2 after spring-boot3-auto-config
// Append lesson6_6 at the end
const ch6 = chapters[5];
const ch6_boot_idx = ch6.topics.findIndex(t => t.id === 'spring-boot3-auto-config');
if (ch6_boot_idx !== -1) {
  ch6.topics.splice(ch6_boot_idx + 1, 0, lesson6_2);
}
ch6.topics.push(lesson6_6);
console.log('Chapter 6 topics: ' + ch6.topics.length);

// Calculate total topics
const totalTopics = chapters.reduce((sum, ch) => sum + ch.topics.length, 0);
console.log('Total topics across all chapters: ' + totalTopics);

// Now reconstruct chaptersData.ts
const helpersIndex = existingContent.indexOf('// Helper functions for topic retrieval');
const helpers = existingContent.substring(helpersIndex);

const newContent = `import { Chapter, Topic } from '../types';

export const CHAPTERS_DATA: Chapter[] = ${JSON.stringify(chapters, null, 2)};

${helpers}`;

fs.writeFileSync('C:/Users/susmi/Downloads/edxpro/edxjava/src/data/chaptersData.ts', newContent, 'utf8');
console.log('Successfully wrote updated chaptersData.ts with ' + totalTopics + ' lessons!');
