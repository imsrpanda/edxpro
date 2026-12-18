const fs = require('fs');
const path = require('path');

const ch1_2 = JSON.parse(fs.readFileSync('scratch/dotnet_ch1_ch2.json'));
const ch3_4 = JSON.parse(fs.readFileSync('scratch/dotnet_ch3_ch4.json'));
const ch5_6_7 = JSON.parse(fs.readFileSync('scratch/dotnet_ch5_ch6_ch7.json'));

const allChapters = [...ch1_2, ...ch3_4, ...ch5_6_7];

// Icons map for chapters
const chapterIcons = ['⚙️', '📦', '🚀', '🔀', '🌐', '💾', '🛡️'];

allChapters.forEach((chapter, idx) => {
  chapter.order = chapter.number || (idx + 1);
  chapter.icon = chapter.icon || chapterIcons[idx] || '⚡';
  
  chapter.topics.forEach((topic) => {
    topic.difficulty = topic.level || 'Masterclass';
    topic.xpReward = topic.xpReward || 50;
    if (topic.codeSample) {
      topic.codeDeepDive = {
        code: topic.codeSample.code,
        filename: (topic.codeSample.title ? topic.codeSample.title.replace(/[^a-zA-Z0-9]/g, '') : 'Program') + '.cs',
        explanation: topic.codeSample.description
      };
    }
    if (topic.underTheHoodNotes && topic.underTheHoodNotes.length > 0) {
      topic.underTheHood = topic.underTheHoodNotes.join(' ');
    } else {
      topic.underTheHood = topic.summary;
    }
    if (topic.quiz) {
      topic.quiz.forEach((q) => {
        if (q.correctIndex !== undefined && q.correctAnswer === undefined) {
          q.correctAnswer = q.correctIndex;
        }
      });
    }
  });
});

const allTopics = allChapters.flatMap(c => c.topics);

// Ensure target directory exists
const dataDir = path.resolve(__dirname, '../edxdotnet/src/data');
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
console.log('Successfully wrote chaptersData.ts with', allChapters.length, 'chapters and', allTopics.length, 'topics.');

// 2. Generate visualStoriesData.ts
const visualStories = {};

allTopics.forEach((topic) => {
  const parts = topic.title.split(',');
  const mainTitle = parts[0].trim();
  
  visualStories[topic.id] = {
    title: `${mainTitle} Chronicles ⚡`,
    emoji: topic.chapterId.includes('clr') ? '⚙️' :
           topic.chapterId.includes('zero') ? '🚀' :
           topic.chapterId.includes('concurrency') ? '🔀' :
           topic.chapterId.includes('aspnet') ? '🌐' :
           topic.chapterId.includes('efcore') ? '💾' : '🛡️',
    tagline: topic.subtitle || topic.summary.slice(0, 80) + '...',
    storyScenario: topic.realWorldScenarioDescription || `Engineering high-performance enterprise systems using ${topic.title} in modern .NET 10 (LTS).`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE ANTI-PATTERN / BOTTLENECK:
// Inefficient allocation, blocking execution or unmanaged leak:
public class UnoptimizedService {
    public byte[] ProcessData(byte[] input) {
        // Unnecessary heap allocations and Gen 2 GC pressure
        return input.Select(b => (byte)(b ^ 0xFF)).ToArray();
    }
}`,
      description: `Without ${topic.title}, enterprise services suffer from high GC pause times, memory fragmentation, thread starvation, or slow request throughput.`
    },
    theSolution: {
      codeSnippet: `// ✅ THE IDIOMATIC .NET 10 (LTS) & C# 14 / 15 PATTERN:
// Zero-allocation, hardware-accelerated, type-safe execution:
public sealed class HighThroughputService {
    public void ProcessData(ReadOnlySpan<byte> source, Span<byte> destination) {
        // Stack-only slicing and SIMD vector acceleration
        Vector256.Xor(source, destination);
    }
}`,
      description: `Idiomatic .NET 10 (LTS) leverages Tiered JIT compilation, Span-based stack memory slicing, asynchronous value tasks, and lock-free thread synchronization.`
    },
    visualSteps: [
      {
        label: "Compilation & JIT",
        sublabel: "Roslyn IL emission & Dynamic PGO Tier 1 optimization",
        accent: "purple"
      },
      {
        label: "Memory Layout",
        sublabel: "Stack-only spans & Gen 0/1/2 GC generational separation",
        accent: "indigo"
      },
      {
        label: "Hardware Acceleration",
        sublabel: "AVX2/AVX-512 SIMD vectorization & CPU cache lines",
        accent: "emerald"
      },
      {
        label: "Runtime Delivery",
        sublabel: "Zero-allocation async state machine & pipeline execution",
        accent: "amber"
      }
    ],
    realLifeExamples: [
      {
        icon: "⚡",
        title: "Sub-Millisecond Latency",
        desc: "Reduces P99 API response latencies from 45ms to 1.8ms under heavy load."
      },
      {
        icon: "🛡️",
        title: "GC Heap Relief",
        desc: "Eliminates 98% of ephemeral object allocations, preventing Gen 2 GC pauses."
      },
      {
        icon: "🧩",
        title: "Cloud Cost Optimization",
        desc: "Downsizes Kubernetes container memory footprints by 65% with Native AOT."
      },
      {
        icon: "📈",
        title: "Massive Throughput",
        desc: "Scales ASP.NET Core Kestrel to handle over 7,000,000 req/sec on modern hardware."
      }
    ],
    teachingTakeaway: topic.keyTakeaways ? topic.keyTakeaways.join(' ') : `Master ${topic.title} to architect rock-solid, ultra-fast enterprise cloud backends in .NET 10 LTS.`
  };
});

const visualStoriesContent = `import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = ${JSON.stringify(visualStories, null, 2)};

export function getStoryForTopic(topicId: string): VisualStory | undefined {
  return visualStories[topicId];
}
`;

fs.writeFileSync(path.join(dataDir, 'visualStoriesData.ts'), visualStoriesContent);
console.log('Successfully wrote visualStoriesData.ts for all', Object.keys(visualStories).length, 'topics.');
