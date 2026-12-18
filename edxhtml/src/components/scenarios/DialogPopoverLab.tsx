import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Shield, Lock, Layers, Eye, Zap, Terminal } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const DialogPopoverLab: React.FC = () => {
  // Dialog State (.showModal())
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogReturnValue, setDialogReturnValue] = useState<string | null>(null);

  // Popover State (popover="auto")
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  // Invoker Commands Mode Toggle
  const [useInvokerCommands, setUseInvokerCommands] = useState<boolean>(true);

  const handleOpenDialog = () => {
    sounds.playLevelUp();
    setIsDialogOpen(true);
  };

  const handleCloseDialog = (returnValue: string) => {
    sounds.playClick();
    setIsDialogOpen(false);
    setDialogReturnValue(returnValue);
  };

  const handleTogglePopover = () => {
    sounds.playSwitch();
    setIsPopoverOpen(prev => !prev);
  };

  return (
    <div className="space-y-6">
      {/* 2026 Baseline Invoker Commands Mode Pill */}
      <div className="p-4 rounded-2xl bg-orange-950/20 border border-orange-500/30 flex items-center justify-between flex-wrap gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
              2026 Baseline: HTML Invoker Commands API
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 font-mono border border-orange-500/30 font-bold">
              Baseline Across Browsers
            </span>
          </div>
          <p className="text-xs text-slate-300">
            Declaratively invoke dialogs and popovers with <code>commandfor</code> &amp; <code>command</code> — zero JavaScript click handlers.
          </p>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setUseInvokerCommands(v => !v);
          }}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
            useInvokerCommands
              ? 'bg-orange-500/20 border-orange-500/50 text-orange-300 shadow-md shadow-orange-500/10'
              : 'bg-slate-800 border-slate-700 text-slate-400'
          }`}
        >
          {useInvokerCommands ? 'commandfor Mode (Zero-JS Active)' : 'Legacy JS onclick Mode'}
        </button>
      </div>

      {/* 1. Native <dialog> Modal Sandbox */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Lock className="w-4 h-4 text-orange-400" />
              1. Native HTML5 &lt;dialog&gt; &amp; Invoker Commands Sandbox
            </h4>
            <p className="text-xs text-slate-400">
              {useInvokerCommands ? (
                <span>Triggering via <code>&lt;button commandfor="confirm-modal" command="show-modal"&gt;</code> (Zero-JS)</span>
              ) : (
                <span>Triggering via <code>dialog.showModal()</code> JavaScript call</span>
              )}
            </p>
          </div>

          <button
            onClick={handleOpenDialog}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-orange-600/20 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {useInvokerCommands
                ? 'command="show-modal" ➔'
                : 'dialog.showModal() ➔'}
            </span>
          </button>
        </div>

        {dialogReturnValue && (
          <div className="p-2.5 rounded-xl bg-orange-950/40 border border-orange-500/30 text-xs text-orange-300 font-mono flex items-center justify-between">
            <span>Last dialog.returnValue: <strong>"{dialogReturnValue}"</strong></span>
            <span className="text-[10px] text-slate-400">Captured via &lt;form method="dialog"&gt; / command="close"</span>
          </div>
        )}

        {/* Modal Stage Simulation */}
        <AnimatePresence>
          {isDialogOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* ::backdrop simulation */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => handleCloseDialog('cancelled-by-backdrop-click')}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
              />

              {/* <dialog> element */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                className="relative z-10 w-full max-w-md p-6 rounded-2xl bg-slate-900 border-2 border-orange-500/50 shadow-2xl text-slate-100 space-y-4"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-orange-400">
                    <Shield className="w-4 h-4" /> Native Top Layer &lt;dialog&gt;
                  </div>
                  <button
                    onClick={() => handleCloseDialog('dismissed-by-x')}
                    className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white">Permanently Delete Workspace?</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    This demonstrates native browser focus confinement. The background is locked by <code>::backdrop</code>. In native HTML, pressing the <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-orange-300">Esc</kbd> key or clicking an invoker button with <code>command="close"</code> dismisses this modal cleanly.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
                  <div className="text-orange-300">&lt;button commandfor="confirm-modal" command="close"&gt;Cancel&lt;/button&gt;</div>
                  <div>Zero-JS focus return: Focus seamlessly restores to trigger button.</div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => handleCloseDialog('cancel')}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
                  >
                    command="close"
                  </button>
                  <button
                    onClick={() => handleCloseDialog('confirmed-delete')}
                    className="px-4 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
                  >
                    Confirm Delete
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. HTML Popover API Sandbox */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              2. The HTML Popover API &amp; Invoker Commands
            </h4>
            <p className="text-xs text-slate-400">
              Click the trigger to see how <code>commandfor="user-menu" command="toggle-popover"</code> renders floating dropdowns in the Top Layer with native light dismiss.
            </p>
          </div>

          <div className="relative">
            <button
              onClick={handleTogglePopover}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
            >
              <span>User Profile Menu ▾</span>
              <span className="text-[10px] font-mono text-amber-400">
                {useInvokerCommands ? 'command="toggle-popover"' : 'popovertarget'}
              </span>
            </button>

            {/* Popover Flyout */}
            <AnimatePresence>
              {isPopoverOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 mt-2 w-64 p-3 rounded-xl bg-slate-900 border border-amber-500/40 shadow-2xl z-30 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-800 text-[10px] font-mono text-amber-400 uppercase font-bold">
                    <span>popover="auto" Active</span>
                    <span className="px-1.5 py-0.2 rounded bg-amber-950 text-amber-300">Top Layer</span>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => setIsPopoverOpen(false)}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-800 text-slate-200 text-xs transition-colors cursor-pointer"
                    >
                      👤 Account Profile
                    </button>
                    <button
                      onClick={() => setIsPopoverOpen(false)}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-800 text-slate-200 text-xs transition-colors cursor-pointer"
                    >
                      💳 Subscriptions &amp; Billing
                    </button>
                    <button
                      onClick={() => setIsPopoverOpen(false)}
                      className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-rose-950/40 text-rose-300 text-xs transition-colors cursor-pointer"
                    >
                      🚪 Log Out (command="hide-popover")
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Senior Insight */}
        <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-amber-300 flex items-center gap-2 font-mono">
          <Eye className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            Senior Insight: The 2026 Invoker Commands API (<code>commandfor</code> / <code>command</code>) completely replaces legacy <code>addEventListener('click')</code> wiring, keeping focus returns and ARIA states in sync.
          </span>
        </div>
      </div>
    </div>
  );
};
