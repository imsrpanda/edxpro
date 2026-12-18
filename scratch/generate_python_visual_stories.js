const fs = require('fs');
const path = require('path');

const ch1_2 = JSON.parse(fs.readFileSync('scratch/py_ch1_ch2.json'));
const ch3 = JSON.parse(fs.readFileSync('scratch/py_ch3.json'));
const ch4 = JSON.parse(fs.readFileSync('scratch/py_ch4.json'));
const ch5 = JSON.parse(fs.readFileSync('scratch/py_ch5.json'));
const { ch6, ch7 } = JSON.parse(fs.readFileSync('scratch/py_ch6_ch7.json'));

const allChapters = [...ch1_2, ch3, ch4, ch5, ch6, ch7];
const allTopics = allChapters.flatMap(c => c.topics);

const visualStories = {};

allTopics.forEach((topic) => {
  const parts = topic.title.split(',');
  const mainTitle = parts[0].trim();
  
  visualStories[topic.id] = {
    title: `${mainTitle} Chronicles 🐍`,
    emoji: topic.chapterId.includes('cpython') ? '🧠' : topic.chapterId.includes('concurrency') ? '⚡' : topic.chapterId.includes('data') ? '🚀' : '✨',
    tagline: topic.subtitle || topic.summary.slice(0, 80) + '...',
    storyScenario: topic.realWorldScenarioDescription || `Understanding ${topic.title} in real-world high-throughput production environments.`,
    theProblemWithoutIt: {
      codeSnippet: `# ❌ THE PAINFUL / SLOW ANTI-PATTERN:\n# Lacking ${topic.title} architectural discipline:\ndef unoptimized_flow(data):\n    # Blocking or memory-leaking implementation\n    return [process(x) for x in data if x.is_valid]`,
      description: `Without ${topic.title}, applications suffer from subtle bugs, high memory consumption, GIL lock-in, or unmaintainable code.`
    },
    theSolution: {
      codeSnippet: `# ✅ THE IDIOMATIC PYTHON 3.12-3.13 PATTERN:\n# Leverages native engine internals for maximum speed and safety:\ndef idiomatic_flow(data: Iterable[T]) -> Iterator[Result]:\n    # Zero-copy, lazy, type-safe execution\n    yield from transform_pipeline(data)`,
      description: `Idiomatic modern Python optimizes memory layout, utilizes vectorized C/Rust backends, or coordinates asynchronous task groups cleanly.`
    },
    visualSteps: [
      {
        label: "Input Phase",
        sublabel: "Parsing and memory allocation on heap",
        accent: "yellow"
      },
      {
        label: "Engine Processing",
        sublabel: "CPython bytecode evaluation / vector execution",
        accent: "sky"
      },
      {
        label: "Optimization",
        sublabel: "Zero-copy caching, GC collection & typing guards",
        accent: "emerald"
      },
      {
        label: "Result Delivery",
        sublabel: "High-throughput, type-safe yield or return",
        accent: "amber"
      }
    ],
    realLifeExamples: [
      {
        icon: "⚡",
        title: "Production Speed",
        desc: "Reduces latency from seconds to milliseconds in critical data pipelines."
      },
      {
        icon: "🛡️",
        title: "Memory Safety",
        desc: "Prevents cyclic reference retention and uncontrolled heap explosion."
      },
      {
        icon: "🧩",
        title: "Composability",
        desc: "Seamless integration across Python's rich ecosystem of AI and web tools."
      },
      {
        icon: "📈",
        title: "Scalability",
        desc: "Enables scaling out across multiple CPU cores without lock contention."
      }
    ],
    teachingTakeaway: topic.keyTakeaways ? topic.keyTakeaways.join(' ') : `Master ${topic.title} to write resilient, high-performance modern Python applications.`
  };
});

const fileContent = `import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = ${JSON.stringify(visualStories, null, 2)};

export function getStoryForTopic(topicId: string): VisualStory | undefined {
  return visualStories[topicId];
}
`;

const dataDir = path.resolve(__dirname, '../edxpython/src/data');
fs.writeFileSync(path.join(dataDir, 'visualStoriesData.ts'), fileContent);
console.log('Successfully generated visualStoriesData.ts for all', Object.keys(visualStories).length, 'topics.');
