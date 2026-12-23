import { Chapter, Topic } from '../types';
import { ch1Core } from './ch1_core';
import { ch2Waits } from './ch2_waits';
import { ch3Framework } from './ch3_framework';
import { ch4Bidi } from './ch4_bidi';
import { ch5Grid } from './ch5_grid';

export const chapters: Chapter[] = [
  ch1Core,
  ch2Waits,
  ch3Framework,
  ch4Bidi,
  ch5Grid
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
