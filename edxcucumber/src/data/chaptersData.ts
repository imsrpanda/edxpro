import { Chapter, Topic } from '../types';
import { ch1Bdd } from './ch1_bdd';
import { ch2Steps } from './ch2_steps';
import { ch3HooksDi } from './ch3_hooks_di';
import { ch4Integrations } from './ch4_integrations';
import { ch5Cicd } from './ch5_cicd';

export const chapters: Chapter[] = [
  ch1Bdd,
  ch2Steps,
  ch3HooksDi,
  ch4Integrations,
  ch5Cicd
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
