import React, { useState, useEffect, useRef } from 'react';
import {
  SUBDOMAIN_NODES,
  STACK_CLUSTERS,
  SubdomainNode,
} from '../../data/skillGalaxyData';
import {
  Search,
  X,
  ExternalLink,
  BookOpen,
  ArrowRight,
  Sparkles,
  Command,
  FileText,
} from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNode: (node: SubdomainNode) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectNode,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const results = SUBDOMAIN_NODES.filter((node) => {
    if (!trimmed) return true;
    const matchesTitle = node.title.toLowerCase().includes(trimmed);
    const matchesDomain = node.domain.toLowerCase().includes(trimmed);
    const matchesSummary = node.summary.toLowerCase().includes(trimmed);
    const matchesTags = node.tags.some((t) => t.toLowerCase().includes(trimmed));
    const matchesModules = node.featuredModules.some(
      (m) =>
        m.title.toLowerCase().includes(trimmed) ||
        m.description.toLowerCase().includes(trimmed)
    );
    return matchesTitle || matchesDomain || matchesSummary || matchesTags || matchesModules;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-slate-950/95 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic, framework, tag (e.g. 'Fiber', 'Signals', 'Docker', 'MVCC')..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800/80 rounded border border-white/10">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-3 space-y-1.5 custom-scrollbar">
          {/* Featured Quick Action: AI Resume Builder */}
          {(!trimmed || 'resume'.includes(trimmed) || 'cv'.includes(trimmed) || 'career'.includes(trimmed) || 'portfolio'.includes(trimmed) || 'job'.includes(trimmed) || 'builder'.includes(trimmed)) && (
            <a
              href="https://resume.edxpro.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-3 rounded-xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/60 to-slate-900/80 hover:from-emerald-900/70 hover:to-slate-900 transition-all cursor-pointer shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-emerald-300 group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                      AI Developer Resume Builder
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      LIVE TOOL
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300 mt-0.5">
                    <span className="font-mono text-emerald-400">resume.edxpro.in</span>
                    <span>•</span>
                    <span>ATS-Optimized Formatting & Skill Import</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
                <span>Launch Builder</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </a>
          )}
          {results.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              No matching skill portals found for "{query}".
            </div>
          ) : (
            results.map((node) => {
              const cluster = STACK_CLUSTERS[node.stackId];
              return (
                <div
                  key={node.id}
                  onClick={() => {
                    onSelectNode(node);
                    onClose();
                  }}
                  className="group flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-cyan-500/40 bg-slate-900/50 hover:bg-slate-900/90 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${cluster?.color}20` }}
                    >
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cluster?.color }}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {node.title}
                        </span>
                        <span
                          className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-bold uppercase ${
                            node.status === 'LIVE'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {node.status === 'LIVE' ? 'LIVE' : 'ROADMAP'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                        <span className="font-mono text-cyan-400">{node.domain}</span>
                        <span>•</span>
                        <span>{node.lessonsCount} Lessons</span>
                        <span>•</span>
                        <span>{cluster?.name}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-medium">Jump to</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2.5 bg-slate-900/40 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>{results.length} tracks found</span>
          <span>Click to fly camera & inspect</span>
        </div>
      </div>
    </div>
  );
};
