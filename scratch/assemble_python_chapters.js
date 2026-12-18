const fs = require('fs');
const path = require('path');

const ch1_2 = JSON.parse(fs.readFileSync('scratch/py_ch1_ch2.json'));
const ch3 = JSON.parse(fs.readFileSync('scratch/py_ch3.json'));
const ch4 = JSON.parse(fs.readFileSync('scratch/py_ch4.json'));
const ch5 = JSON.parse(fs.readFileSync('scratch/py_ch5.json'));
const { ch6, ch7 } = JSON.parse(fs.readFileSync('scratch/py_ch6_ch7.json'));

const allChapters = [...ch1_2, ch3, ch4, ch5, ch6, ch7];

// Ensure target dir
const dataDir = path.resolve(__dirname, '../edxpython/src/data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 1. Write chaptersData.ts
const chaptersContent = `import { Chapter, Topic } from '../types';

export const CHAPTERS_DATA: Chapter[] = ${JSON.stringify(allChapters, null, 2)};

export function getAllTopics(): Topic[] {
  return CHAPTERS_DATA.flatMap((ch) => ch.topics);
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
  return CHAPTERS_DATA.find((ch) => ch.topics.some((t) => t.id === topicId));
}

export const chapters = CHAPTERS_DATA;
`;

fs.writeFileSync(path.join(dataDir, 'chaptersData.ts'), chaptersContent);
console.log('Successfully wrote chaptersData.ts with', allChapters.length, 'chapters and', allChapters.reduce((acc, c) => acc + c.topics.length, 0), 'topics.');
