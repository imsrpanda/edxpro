const fs = require('fs');
const path = require('path');

const compDir = path.resolve(__dirname, '../edxdotnet/src/components');

// 1. CheatSheetModal.tsx
fs.writeFileSync(path.join(compDir, 'CheatSheetModal.tsx'), `import React, { useState } from 'react';
import { X, Copy, Check, Terminal, Sparkles, BookOpen, Layers } from 'lucide-react';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(key);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const sections = [
    {
      id: 'csharp13-syntax',
      title: 'Modern C# 13 & .NET 9 Syntax',
      code: `// Primary Constructors (Classes & Structs)
public class OrderService(ILogger<OrderService> logger, IDbContextFactory<AppDbContext> dbFactory)
{
    // logger & dbFactory are in scope across the whole class!
}

// Collection Expressions & Spread Operator (C# 12-13)
int[] a = [1, 2, 3];
int[] b = [4, 5, 6];
int[] combined = [.. a, .. b, 7, 8];

ReadOnlySpan<char> vowels = ['a', 'e', 'i', 'o', 'u'];

// Advanced Pattern Matching
string category = order switch
{
    { Total: > 500, Customer.IsVip: true } => "Priority Tier 1",
    { Items: [var single] } => $"Single item purchase: \{single.Name}",
    { Status: OrderStatus.Pending or OrderStatus.Processing } => "In-Flight",
    _ => "Standard"
};`
    },
    {
      id: 'zero-alloc-span',
      title: 'Zero-Allocation Systems (Span<T> & Memory<T>)',
      code: `// Stack-only Slicing — 0 Heap Allocations
public static int ParseOrderId(ReadOnlySpan<char> header)
{
    // header format: "ORDER-98412-V2"
    int dashIndex = header.IndexOf('-');
    ReadOnlySpan<char> idSlice = header.Slice(dashIndex + 1, 5);
    return int.Parse(idSlice);
}

// ArrayPool<T> Recycling
using System.Buffers;

byte[] buffer = ArrayPool<byte>.Shared.Rent(4096);
try
{
    int bytesRead = stream.Read(buffer, 0, buffer.Length);
    Process(buffer.AsSpan(0, bytesRead));
}
finally
{
    ArrayPool<byte>.Shared.Return(buffer);
}`
    },
    {
      id: 'aspnet9-minimal-api',
      title: 'ASP.NET Core 9 Minimal APIs & TypedResults',
      code: `var builder = WebApplication.CreateSlimBuilder(args); // Native AOT ready!

builder.Services.AddKeyedSingleton<IPaymentGateway, StripeGateway>("stripe");
builder.Services.AddKeyedSingleton<IPaymentGateway, PayPalGateway>("paypal");

var app = builder.Build();

app.MapGet("/api/orders/{id:guid}", async Task<Results<Ok<OrderDto>, NotFound>> (
    Guid id,
    AppDbContext db,
    CancellationToken ct) =>
{
    var order = await db.Orders
        .AsNoTracking()
        .FirstOrDefaultAsync(o => o.Id == id, ct);

    return order is not null 
        ? TypedResults.Ok(order.ToDto()) 
        : TypedResults.NotFound();
})
.WithName("GetOrderById")
.WithOpenApi();

app.Run();`
    },
    {
      id: 'efcore9-patterns',
      title: 'Entity Framework Core 9 High Performance',
      code: `// Bulk Update without loading entities into memory
await context.Orders
    .Where(o => o.Status == OrderStatus.Pending && o.CreatedAt < cutoff)
    .ExecuteUpdateAsync(s => s
        .SetProperty(o => o.Status, OrderStatus.Expired)
        .SetProperty(o => o.UpdatedAt, DateTime.UtcNow));

// AsSplitQuery to avoid cartesian join explosions
var orders = await context.Customers
    .Include(c => c.Orders)
    .ThenInclude(o => o.Items)
    .AsSplitQuery() // Splits into clean individual SELECT statements!
    .ToListAsync();

// Compiled Queries for sub-millisecond execution
private static readonly Func<AppDbContext, Guid, Task<Order?>> GetOrderByIdCompiled =
    EF.CompileAsyncQuery((AppDbContext db, Guid id) =>
        db.Orders.FirstOrDefault(o => o.Id == id));`
    },
    {
      id: 'polly-v8-resilience',
      title: 'Polly v8 Resilience Pipelines (.NET 9)',
      code: `var pipeline = new ResiliencePipelineBuilder<HttpResponseMessage>()
    .AddTimeout(TimeSpan.FromSeconds(2))
    .AddRetry(new RetryStrategyOptions<HttpResponseMessage>
    {
        MaxRetryAttempts = 3,
        BackoffType = DelayBackoffType.Exponential,
        UseJitter = true
    })
    .AddCircuitBreaker(new CircuitBreakerStrategyOptions<HttpResponseMessage>
    {
        FailureRatio = 0.5,
        SamplingDuration = TimeSpan.FromSeconds(10),
        MinimumThroughput = 8,
        BreakDuration = TimeSpan.FromSeconds(30)
    })
    .Build();

var response = await pipeline.ExecuteAsync(
    async ct => await httpClient.GetAsync("/data", ct), 
    cancellationToken);`
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[85vh] bg-[#060a17] border border-purple-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              .NET 9 & C# 13 Architecture Cheatsheet
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {sections.map((section) => (
            <div
              key={section.id}
              className="p-4 rounded-xl bg-slate-950/60 border border-white/10 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-300 font-mono">
                  {section.title}
                </span>
                <button
                  onClick={() => handleCopy(section.id, section.code)}
                  className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-purple-400 cursor-pointer"
                >
                  {copiedSection === section.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-lg bg-black/70 border border-white/5 p-3 overflow-x-auto">
                <pre className="text-[11px] font-mono text-slate-200 leading-relaxed">
                  <code>{section.code}</code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
`);

// 2. BookReaderView.tsx
fs.writeFileSync(path.join(compDir, 'BookReaderView.tsx'), `import React from 'react';
import { chapters } from '../data/chaptersData';
import { getStoryForTopic } from '../data/visualStoriesData';
import { BookOpen, Sparkles, Code2, CheckCircle2, Zap, ArrowRight } from 'lucide-react';

interface BookReaderViewProps {
  onSelectTopic: (topicId: string) => void;
}

export const BookReaderView: React.FC<BookReaderViewProps> = ({ onSelectTopic }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
      {/* Book Cover Header */}
      <div className="text-center space-y-3 pb-8 border-b border-white/10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold">
          <BookOpen className="w-3.5 h-3.5 text-purple-400" />
          <span>Continuous Textbook & Field Guide</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Modern .NET 9 & C# 13 Architecture Manual
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          The complete, authoritative guide to CoreCLR internals, zero-allocation memory management, high-concurrency threading, Minimal APIs, EF Core 9, and enterprise resilience.
        </p>
      </div>

      {/* Chapters Render Loop */}
      {chapters.map((chapter) => (
        <section key={chapter.id} className="space-y-6">
          {/* Chapter Title Badge */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-purple-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{chapter.icon}</span>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-purple-400 font-bold block">
                  Chapter {chapter.order}
                </span>
                <h2 className="text-base font-bold text-white">{chapter.title}</h2>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {chapter.topics.length} Lessons
            </span>
          </div>

          {/* Topics in Chapter */}
          <div className="space-y-6 pl-2 sm:pl-4">
            {chapter.topics.map((topic, idx) => {
              const story = topic.story || getStoryForTopic(topic.id);

              return (
                <article
                  key={topic.id}
                  className="p-5 rounded-2xl bg-slate-950/60 border border-white/10 space-y-4 hover:border-purple-500/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                    <div>
                      <span className="text-[10px] font-mono text-purple-400 font-bold">
                        Section {chapter.order}.{idx + 1}
                      </span>
                      <h3 className="text-sm font-bold text-white mt-0.5">{topic.title}</h3>
                    </div>
                    <button
                      onClick={() => onSelectTopic(topic.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 text-xs font-semibold self-start sm:self-auto cursor-pointer"
                    >
                      <span>Open in Studio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {topic.summary}
                  </p>

                  {/* Code Sample */}
                  {topic.codeDeepDive?.code && (
                    <div className="rounded-xl bg-black/60 border border-white/5 p-3.5 overflow-x-auto">
                      <div className="text-[10px] font-mono text-slate-400 mb-1.5">
                        {topic.codeDeepDive.filename || 'Program.cs'}
                      </div>
                      <pre className="text-[11px] font-mono text-purple-200/90 leading-relaxed">
                        <code>{topic.codeDeepDive.code}</code>
                      </pre>
                    </div>
                  )}

                  {/* Key Takeaways */}
                  {topic.keyTakeaways && topic.keyTakeaways.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                        Key Takeaways:
                      </span>
                      <ul className="space-y-1">
                        {topic.keyTakeaways.map((takeaway, k) => (
                          <li key={k} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{takeaway}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};
`);

// 3. TopicView.tsx
fs.writeFileSync(path.join(compDir, 'TopicView.tsx'), `import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { VisualStoryExplainer } from './VisualStoryExplainer';
import { ComicStoryAnimator } from './ComicStoryAnimator';
import { TopicHeroArtwork } from './TopicHeroArtwork';
import { TopicArchitectureObject } from './TopicArchitectureObject';
import { ScenarioRenderer } from './scenarios/ScenarioRenderer';
import { getStoryForTopic } from '../data/visualStoriesData';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  FlaskConical,
  Brain,
  Code2,
  HelpCircle,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Clock,
  Copy,
  Check,
  Cpu,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  Award,
  Zap,
} from 'lucide-react';

interface TopicViewProps {
  topic: Topic;
  chapter: Chapter;
  onNextTopic: () => void;
  onPrevTopic: () => void;
  hasNext: boolean;
  hasPrev: boolean;
  onSwitchToBookMode?: () => void;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  chapter,
  onNextTopic,
  onPrevTopic,
  hasNext,
  hasPrev,
  onSwitchToBookMode,
}) => {
  const { isTopicCompleted, markTopicCompleted, isTopicBookmarked, toggleBookmark, recordQuizScore } =
    useProgress();
  const [activeTab, setActiveTab] = useState<'story' | 'scenario' | 'mentalModel' | 'code' | 'quiz'>('story');
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setActiveTab('story');
    setSelectedAnswers({});
    setQuizSubmitted(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [topic.id]);

  const story = topic.story || getStoryForTopic(topic.id) || {
    title: \`\${topic.title} Comic 🎬\`,
    emoji: '⚡',
    tagline: topic.subtitle || topic.summary.slice(0, 80),
    storyScenario: topic.realWorldScenarioDescription,
    theProblemWithoutIt: {
      codeSnippet: '// Unoptimized anti-pattern',
      description: 'Without this pattern, performance degrades.'
    },
    theSolution: {
      codeSnippet: '// Modern .NET 9 solution',
      description: 'Leverages CoreCLR internals for speed and safety.'
    },
    visualSteps: [
      { label: 'Parse & JIT', sublabel: 'Tier 0 QuickJIT', accent: 'purple' },
      { label: 'Dynamic PGO', sublabel: 'Tier 1 Optimization', accent: 'indigo' },
      { label: 'Memory Layout', sublabel: 'Zero-alloc Stack Span', accent: 'emerald' },
      { label: 'Output Delivery', sublabel: 'High-throughput execution', accent: 'amber' },
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'High Speed', desc: 'Sub-millisecond execution' }
    ],
    teachingTakeaway: topic.keyTakeaways ? topic.keyTakeaways.join(' ') : 'Master modern .NET 9.'
  };

  const isCompleted = isTopicCompleted(topic.id);
  const isBookmarked = isTopicBookmarked(topic.id);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    sounds.playClick();
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCompleteLesson = () => {
    if (!isCompleted) {
      markTopicCompleted(topic.id, topic.xpReward || 50);
      sounds.playSuccess();
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleSelectAnswer = (qId: string, optIdx: number) => {
    if (quizSubmitted) return;
    sounds.playClick();
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleQuizSubmit = () => {
    sounds.playLevelUp();
    setQuizSubmitted(true);
    const questions = topic.quiz || [];
    let correct = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    recordQuizScore(topic.id, correct, questions.length);
    if (correct === questions.length) {
      confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 } });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Lesson Header Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-purple-950/20 border border-purple-500/20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{chapter.icon}</span>
            <span className="text-xs font-mono font-bold uppercase text-purple-400">
              Chapter {chapter.order}: {chapter.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sounds.playClick();
                toggleBookmark(topic.id);
              }}
              className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-purple-400 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Lesson'}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4 text-purple-400" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={handleCompleteLesson}
              className={\`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer \${
                isCompleted
                  ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-300'
                  : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/20'
              }\`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {topic.title}
          </h1>
          <p className="text-sm text-slate-300 mt-1 leading-relaxed">
            {topic.summary}
          </p>
        </div>

        {/* Metadata Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-[11px] font-mono">
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-white/5 flex items-center gap-1">
            <Clock className="w-3 h-3 text-purple-400" />
            {topic.estimatedMinutes} mins
          </span>
          <span className="px-2.5 py-1 rounded-full bg-purple-950/60 text-purple-300 border border-purple-500/30 font-bold flex items-center gap-1">
            <Zap className="w-3 h-3 text-purple-400" />
            +{topic.xpReward || 50} XP
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-indigo-300 border border-white/5">
            Difficulty: {topic.difficulty}
          </span>
        </div>
      </div>

      {/* 5-Tab Navigation Bar */}
      <div className="flex items-center gap-1 p-1 rounded-2xl bg-slate-900/80 border border-white/10 overflow-x-auto">
        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('story');
          }}
          className={\`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer \${
            activeTab === 'story'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }\`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>1. Visual Comic 🎬</span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('scenario');
          }}
          className={\`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer \${
            activeTab === 'scenario'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }\`}
        >
          <FlaskConical className="w-3.5 h-3.5" />
          <span>2. Scenario Lab 🧪</span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('mentalModel');
          }}
          className={\`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer \${
            activeTab === 'mentalModel'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }\`}
        >
          <Brain className="w-3.5 h-3.5" />
          <span>3. Mental Model 🧠</span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('code');
          }}
          className={\`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer \${
            activeTab === 'code'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }\`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>4. Code Deep Dive 💻</span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('quiz');
          }}
          className={\`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer \${
            activeTab === 'quiz'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }\`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>5. Mastery Challenge 🏆</span>
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="space-y-6">
        {activeTab === 'story' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <TopicHeroArtwork topicId={topic.id} story={story} />
            <VisualStoryExplainer story={story} />
          </div>
        )}

        {activeTab === 'scenario' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <ScenarioRenderer topic={topic} />
          </div>
        )}

        {activeTab === 'mentalModel' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <TopicArchitectureObject topic={topic} />

            {/* Architectural Deep-Dive Box */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-wider">
                <Brain className="w-4 h-4" />
                <span>Under-The-Hood Architecture & Design Tradeoffs</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {topic.underTheHood || topic.summary}
              </p>

              {topic.keyTakeaways && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] font-mono font-bold text-white uppercase">
                    Engineering Axioms:
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {topic.keyTakeaways.map((takeaway, i) => (
                      <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {topic.codeDeepDive ? (
              <div className="rounded-2xl bg-slate-950 border border-purple-500/20 overflow-hidden shadow-2xl">
                {/* Code Header Bar */}
                <div className="flex items-center justify-between p-3.5 bg-slate-900/80 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-purple-400" />
                    <span className="text-xs font-mono font-bold text-white">
                      {topic.codeDeepDive.filename || 'Program.cs'}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(topic.codeDeepDive.code)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Code Body */}
                <div className="p-4 overflow-x-auto">
                  <pre className="text-xs font-mono text-purple-200/90 leading-relaxed">
                    <code>{topic.codeDeepDive.code}</code>
                  </pre>
                </div>

                {/* Explanation */}
                {topic.codeDeepDive.explanation && (
                  <div className="p-4 bg-slate-900/40 border-t border-white/10 space-y-2">
                    <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">
                      Code Analysis & Architecture Breakdown
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {topic.codeDeepDive.explanation}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center text-slate-400 text-xs font-mono">
                Code sample loading...
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-purple-500/20 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                    Senior Architect Challenge Quiz
                  </h3>
                </div>
                <span className="text-xs font-mono text-purple-300">
                  {topic.quiz?.length || 0} Questions
                </span>
              </div>

              {/* Quiz Questions Loop */}
              <div className="space-y-5">
                {(topic.quiz || []).map((q, qIdx) => {
                  const selected = selectedAnswers[q.id];
                  const isAnswered = selected !== undefined;
                  const isCorrect = isAnswered && selected === q.correctAnswer;

                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-slate-950/60 border border-white/10 space-y-3"
                    >
                      <h4 className="text-xs font-bold text-white leading-relaxed">
                        <span className="text-purple-400 font-mono mr-2">Q{qIdx + 1}.</span>
                        {q.question}
                      </h4>

                      <div className="space-y-1.5">
                        {q.options.map((opt, optIdx) => {
                          const isOptionSelected = selected === optIdx;
                          let btnStyle = 'bg-slate-900/60 border-white/5 text-slate-300 hover:bg-white/5';

                          if (quizSubmitted) {
                            if (optIdx === q.correctAnswer) {
                              btnStyle = 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200';
                            } else if (isOptionSelected && optIdx !== q.correctAnswer) {
                              btnStyle = 'bg-red-950/60 border-red-500/50 text-red-200';
                            }
                          } else if (isOptionSelected) {
                            btnStyle = 'bg-purple-600/30 border-purple-500/60 text-purple-200';
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectAnswer(q.id, optIdx)}
                              className={\`w-full text-left p-2.5 rounded-lg border text-xs transition-all cursor-pointer flex items-center justify-between \${btnStyle}\`}
                            >
                              <span>{opt}</span>
                              {quizSubmitted && optIdx === q.correctAnswer && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 ml-2" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && q.explanation && (
                        <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-[11px] text-slate-300 space-y-1">
                          <span className="font-bold text-purple-300 font-mono">Explanation: </span>
                          <span>{q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit Quiz Button */}
              {!quizSubmitted && (topic.quiz?.length || 0) > 0 && (
                <button
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(selectedAnswers).length < (topic.quiz?.length || 0)}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold transition-all cursor-pointer shadow-lg shadow-purple-600/20"
                >
                  Submit Mastery Quiz
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Lesson Navigation Footer */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-white/10">
        <button
          onClick={onPrevTopic}
          disabled={!hasPrev}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Lesson</span>
        </button>

        <span className="text-[11px] font-mono text-purple-400">
          Lesson Navigation
        </span>

        <button
          onClick={onNextTopic}
          disabled={!hasNext}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-xs font-bold text-white transition-all cursor-pointer shadow-lg shadow-purple-600/20"
        >
          <span>Next Lesson</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
`);

console.log('Successfully generated CheatSheetModal.tsx, BookReaderView.tsx, TopicView.tsx');
