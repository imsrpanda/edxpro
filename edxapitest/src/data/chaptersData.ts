import { Chapter, Topic } from '../types';
import { ch1Http } from './ch1_http';
import { ch2Contracts } from './ch2_contracts';
import { ch3Security } from './ch3_security';
import { ch4Codefirst } from './ch4_codefirst';
import { ch5LoadCi } from './ch5_load_ci';

export const chapters: Chapter[] = [
  ch1Http,
  ch2Contracts,
  ch3Security,
  ch4Codefirst,
  ch5LoadCi
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
