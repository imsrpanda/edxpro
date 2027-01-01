import { Chapter, Topic } from '../types';
import { ch1ArraysHashing } from './ch1_arrays_hashing';
import { ch2LinearSearch } from './ch2_linear_search';
import { ch3TreesHeaps } from './ch3_trees_heaps';
import { ch4GraphsBacktracking } from './ch4_graphs_backtracking';
import { ch5DpGreedy } from './ch5_dp_greedy';

export const chapters: Chapter[] = [
  ch1ArraysHashing,
  ch2LinearSearch,
  ch3TreesHeaps,
  ch4GraphsBacktracking,
  ch5DpGreedy
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
