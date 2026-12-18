import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageSquare, AlertTriangle, CheckCircle2, RotateCcw, Send, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface Comment {
  id: string;
  author: string;
  text: string;
  isSending?: boolean;
}

export const UseOptimisticDemo: React.FC = () => {
  const [likes, setLikes] = useState(142);
  const [optimisticLikeDelta, setOptimisticLikeDelta] = useState(0);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Comments feed
  const [comments, setComments] = useState<Comment[]>([
    { id: '1', author: 'Ada Lovelace', text: 'The Fiber architecture explanation in Chapter 6 is incredible.' },
    { id: '2', author: 'Alan Turing', text: 'Deterministic state transitions make so much sense now.' },
  ]);
  const [draftComment, setDraftComment] = useState('');
  const [optimisticComments, setOptimisticComments] = useState<Comment[]>([]);

  // Simulated React 19 useOptimistic Like action
  const handleLike = () => {
    if (isLiking) return;
    sounds.playClick();
    setIsLiking(true);

    // 1. Optimistic immediate update (+1 instantly!)
    setOptimisticLikeDelta(1);

    // 2. Background async API call
    setTimeout(() => {
      setIsLiking(false);
      if (simulateFailure) {
        // Rollback!
        sounds.playError();
        setOptimisticLikeDelta(0);
        setToastMessage('Server 500: Like failed. React rolled back to server truth (142).');
        setTimeout(() => setToastMessage(null), 3500);
      } else {
        // Confirmed by server!
        sounds.playSuccess();
        setLikes(prev => prev + 1);
        setOptimisticLikeDelta(0);
      }
    }, 1000);
  };

  // Add Comment with optimistic pending state
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftComment.trim()) return;

    sounds.playSwitch();
    const tempId = `temp-${Date.now()}`;
    const newComment: Comment = {
      id: tempId,
      author: 'You (Explorer)',
      text: draftComment,
      isSending: true, // Optimistic flag
    };

    // Show immediately in optimistic feed!
    setOptimisticComments(prev => [...prev, newComment]);
    const textToSubmit = draftComment;
    setDraftComment('');

    // Background server submission
    setTimeout(() => {
      if (simulateFailure) {
        sounds.playError();
        // Rollback optimistic comment!
        setOptimisticComments(prev => prev.filter(c => c.id !== tempId));
        setToastMessage('Network Error: Message could not be delivered. Optimistic comment rolled back.');
        setTimeout(() => setToastMessage(null), 3500);
      } else {
        sounds.playSuccess();
        // Confirmed: merge into real comments
        setOptimisticComments(prev => prev.filter(c => c.id !== tempId));
        setComments(prev => [...prev, { id: `real-${Date.now()}`, author: 'You (Explorer)', text: textToSubmit }]);
      }
    }, 1200);
  };

  const displayedLikes = likes + optimisticLikeDelta;
  const allComments = [...comments, ...optimisticComments];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
                React 19 Core
              </span>
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" /> useOptimistic & Automatic Failure Rollback
              </h4>
            </div>
            <p className="text-xs text-slate-400">
              Deliver 0ms latency to users. Updates render immediately, and automatically revert if the server rejects the request.
            </p>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <input
              type="checkbox"
              checked={simulateFailure}
              onChange={e => {
                sounds.playSwitch();
                setSimulateFailure(e.target.checked);
              }}
              className="rounded bg-slate-900 border-slate-700 text-rose-500 focus:ring-0"
            />
            <span className={simulateFailure ? 'text-rose-400 font-bold' : 'text-slate-400'}>
              Simulate Network Error (HTTP 500)
            </span>
          </label>
        </div>
      </div>

      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-xl bg-rose-950/70 border border-rose-500 text-rose-200 text-xs flex items-center gap-2"
        >
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{toastMessage}</span>
        </motion.div>
      )}

      {/* Main Interactive Post Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Post Card */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center text-xs font-bold text-slate-950">
                  RV
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200">ReactVerse Official Dispatch</div>
                  <div className="text-[10px] text-slate-500 font-mono">Verified Broadcast • 2m ago</div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              "React 19's <code className="text-cyan-300">useOptimistic</code> lets you eliminate UI loading spinners for common actions. Users see their likes and comments land immediately."
            </p>

            <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
              <button
                onClick={handleLike}
                disabled={isLiking}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
                  optimisticLikeDelta > 0
                    ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                    : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-rose-400'
                }`}
              >
                <Heart className={`w-4 h-4 ${optimisticLikeDelta > 0 ? 'fill-rose-500 text-rose-500 scale-125' : ''} transition-transform`} />
                <span>{displayedLikes}</span>
              </button>

              <span className="text-[11px] font-mono text-slate-500">
                {isLiking ? 'Syncing with server (1s)...' : 'Synced'}
              </span>
            </div>
          </div>

          <div className="pt-4 text-[11px] font-mono text-slate-500">
            Server Truth: <strong className="text-slate-300">{likes}</strong> | Optimistic Display: <strong className="text-cyan-400">{displayedLikes}</strong>
          </div>
        </div>

        {/* Optimistic Comments Stream */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-cyan-400" /> Live Comments ({allComments.length})
              </span>
              <span className="text-[10px] font-mono text-slate-500">Instant optimistic injection</span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1 mb-3">
              {allComments.map(c => (
                <div
                  key={c.id}
                  className={`p-2.5 rounded-lg border text-xs transition-all ${
                    c.isSending
                      ? 'bg-cyan-950/30 border-cyan-500/40 opacity-75'
                      : 'bg-slate-950 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-slate-200 text-[11px]">{c.author}</span>
                    {c.isSending && (
                      <span className="text-[9px] font-mono text-cyan-400 animate-pulse">
                        ● Delivering...
                      </span>
                    )}
                  </div>
                  <p className="text-slate-300 text-[11px]">{c.text}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddComment} className="flex gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              value={draftComment}
              onChange={e => setDraftComment(e.target.value)}
              placeholder="Write instant comment..."
              className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              disabled={!draftComment.trim()}
              className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-xs font-bold"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
