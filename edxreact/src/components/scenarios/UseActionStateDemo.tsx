import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, CheckCircle2, AlertCircle, Clock, Server, CloudLightning } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseActionStateDemo: React.FC = () => {
  const [clusterName, setClusterName] = useState('hyperion-alpha');
  const [isPending, setIsPending] = useState(false);
  const [actionResult, setActionResult] = useState<{ status: 'IDLE' | 'SUCCESS' | 'ERROR'; message: string }>({
    status: 'IDLE',
    message: 'Ready to provision.',
  });
  const [submissionHistory, setSubmissionHistory] = useState<string[]>([]);

  // Simulated React 19 useActionState handler
  const handleDeployAction = async (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playSwitch();
    setIsPending(true);
    setActionResult({ status: 'IDLE', message: 'Dispatching async server action...' });

    // Simulate 1200ms network server action
    setTimeout(() => {
      setIsPending(false);
      const success = !clusterName.toLowerCase().includes('fail');

      if (success) {
        sounds.playLevelUp();
        setActionResult({
          status: 'SUCCESS',
          message: `Cluster "${clusterName}" provisioned successfully on US-East (Virginia)!`,
        });
        setSubmissionHistory(prev => [`[DEPLOYED] ${clusterName} @ ${new Date().toLocaleTimeString()}`, ...prev]);
      } else {
        sounds.playError();
        setActionResult({
          status: 'ERROR',
          message: 'Error: Cluster name reserved or policy violation.',
        });
      }
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
              React 19 Core
            </span>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <CloudLightning className="w-4 h-4 text-cyan-400" /> useActionState & useFormStatus
            </h4>
          </div>
          <p className="text-xs text-slate-400">
            React 19 replaces manual <code className="text-cyan-300">isLoading</code> and <code className="text-cyan-300">preventDefault()</code> with native async Form Actions. Nested buttons automatically access <code className="text-cyan-300">useFormStatus()</code> without prop drilling!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* React 19 Action Form */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-cyan-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                <Server className="w-4 h-4" /> &lt;form action=&#123;formAction&#125;&gt;
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                isPending ? 'bg-amber-950 text-amber-300 border border-amber-800 animate-pulse' : 'bg-slate-800 text-slate-400'
              }`}>
                {isPending ? 'isPending: TRUE' : 'isPending: FALSE'}
              </span>
            </div>

            <form onSubmit={handleDeployAction} className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Cluster Identifier:</label>
                <input
                  type="text"
                  value={clusterName}
                  disabled={isPending}
                  onChange={e => {
                    sounds.playClick();
                    setClusterName(e.target.value);
                  }}
                  placeholder="e.g. hyperion-alpha (or type 'fail' to test error)"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-500 disabled:opacity-50"
                />
              </div>

              {/* Nested Submit Button demonstrating useFormStatus */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-cyan-500/20"
                >
                  {isPending ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>useFormStatus: &#123; pending: true &#125;</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Provision Cluster (Form Action)</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Action result card */}
          <div className="mt-4 pt-3 border-t border-slate-800/80">
            <div className={`p-3 rounded-lg text-xs font-mono flex items-center gap-2 ${
              actionResult.status === 'SUCCESS' ? 'bg-emerald-950/60 border border-emerald-500 text-emerald-300' :
              actionResult.status === 'ERROR' ? 'bg-rose-950/60 border border-rose-500 text-rose-300' :
              'bg-slate-950 border border-slate-800 text-slate-400'
            }`}>
              {actionResult.status === 'SUCCESS' ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> :
               actionResult.status === 'ERROR' ? <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" /> :
               <Clock className="w-4 h-4 text-slate-500 shrink-0" />}
              <span>{actionResult.message}</span>
            </div>
          </div>
        </div>

        {/* Code & Architectural Breakdown */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold text-slate-300 block mb-3">
              React 19 Action Paradigm:
            </span>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1.5 overflow-x-auto">
              <div className="text-slate-500">// React 19 native action signature:</div>
              <div>const [state, formAction, isPending] = <span className="text-cyan-400">useActionState</span>(</div>
              <div className="pl-4 text-emerald-400">async (previousState, formData) =&gt; &#123;</div>
              <div className="pl-8 text-slate-400">const cluster = formData.get('cluster');</div>
              <div className="pl-8 text-slate-400">return await deployServer(cluster);</div>
              <div className="pl-4 text-emerald-400">&#125;,</div>
              <div className="pl-4 text-amber-300">initialState</div>
              <div>);</div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero <code className="text-slate-200">event.preventDefault()</code> required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Pending transitions tracked automatically</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Forms can work even before JavaScript hydration finishes!</span>
              </div>
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3">
            Deployments log: {submissionHistory.length} successful runs recorded.
          </div>
        </div>
      </div>
    </div>
  );
};
