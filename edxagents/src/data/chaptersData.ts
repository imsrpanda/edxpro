import { Chapter, Topic } from '../types';
import { ch1Foundations } from './ch1_foundations';
import { ch2MemoryPlanning } from './ch2_memory_planning';
import { ch3McpSandboxes } from './ch3_mcp_sandboxes';
import { ch4MultiAgent } from './ch4_multi_agent';
import { ch5Swarms } from './ch5_swarms';
import { ch6Production } from './ch6_production';

export const chapters: Chapter[] = [
  ch1Foundations,
  ch2MemoryPlanning,
  ch3McpSandboxes,
  ch4MultiAgent,
  ch5Swarms,
  ch6Production
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
