import React from 'react';
import { Lightbulb, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Topic } from '../types';
import { getStoryForTopic } from '../data/visualStoriesData';
import { ComicStoryAnimator } from './ComicStoryAnimator';
import { TopicArchitectureObject } from './TopicArchitectureObject';

interface VisualStoryExplainerProps {
  topic: Topic;
}

export const VisualStoryExplainer: React.FC<VisualStoryExplainerProps> = ({ topic }) => {
  const story = getStoryForTopic(topic.id, topic.title, topic.mentalModelAnalogy);

  return (
    <div className="space-y-5">
      <ComicStoryAnimator story={story} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Lightbulb className="w-4 h-4" /> Real-World Analogy
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {topic.mentalModelAnalogy}
          </p>
        </div>

        <div className="rounded-xl border border-lime-500/25 bg-lime-500/5 p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-lime-400">
            <CheckCircle2 className="w-4 h-4" /> Golden Rule
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {story.teachingTakeaway}
          </p>
        </div>
      </div>

      {story.realLifeExamples && story.realLifeExamples.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {story.realLifeExamples.map((ex, i) => (
            <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>{ex.icon}</span>
                <span>{ex.title}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{ex.desc}</p>
            </div>
          ))}
        </div>
      )}

      <TopicArchitectureObject topicId={topic.id} playgroundType={topic.playgroundType} />

      <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" /> Production War Story: {topic.realWorldScenarioTitle}
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {topic.realWorldScenarioDescription}
        </p>
      </div>
    </div>
  );
};
