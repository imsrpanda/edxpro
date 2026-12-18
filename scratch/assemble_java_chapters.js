const fs = require('fs');

const p1 = JSON.parse(fs.readFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part1.json', 'utf8'));
const p2 = JSON.parse(fs.readFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part2.json', 'utf8'));
const p3 = JSON.parse(fs.readFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part3.json', 'utf8'));
const p4 = JSON.parse(fs.readFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part4.json', 'utf8'));

const allChapters = [...p1, ...p2, ...p3, ...p4];

console.log('Total chapters assembled:', allChapters.length);
let totalTopics = 0;
allChapters.forEach(c => {
  console.log(`Chapter ${c.number}: ${c.title} (${c.topics.length} topics)`);
  totalTopics += c.topics.length;
});
console.log('Total topics assembled:', totalTopics);

const outputContent = `import { Chapter, Topic } from '../types';

export const CHAPTERS_DATA: Chapter[] = ${JSON.stringify(allChapters, null, 2)};

// Helper functions for topic retrieval
export function getAllTopics(): Topic[] {
  return CHAPTERS_DATA.flatMap((chapter) => chapter.topics);
}

export function getTopicById(id: string): { topic: Topic; chapter: Chapter } | undefined {
  for (const chapter of CHAPTERS_DATA) {
    const topic = chapter.topics.find((t) => t.id === id);
    if (topic) {
      return { topic, chapter };
    }
  }
  return undefined;
}

export function getChapterByTopicId(topicId: string): Chapter | undefined {
  return CHAPTERS_DATA.find((chapter) => chapter.topics.some((t) => t.id === topicId));
}
`;

fs.writeFileSync('c:/Users/susmi/Downloads/edxpro/edxjava/src/data/chaptersData.ts', outputContent, 'utf8');
console.log('Successfully written full chaptersData.ts to edxjava!');
