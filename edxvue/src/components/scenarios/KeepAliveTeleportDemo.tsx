import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, CheckCircle2, RotateCcw, Shield, Layers, HelpCircle } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const KeepAliveTeleportDemo: React.FC = () => {
  const [useKeepAlive, setUseKeepAlive] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'application' | 'notes'>('application');
  const [applicantName, setApplicantName] = useState<string>('Vue 3 Masterclass Student');
  const [loanAmount, setLoanAmount] = useState<number>(25000);
  const [teleportActive, setTeleportActive] = useState<boolean>(false);

  const handleSwitchTab = (tab: 'application' | 'notes') => {
    sounds.playSwitch();
    if (!useKeepAlive && tab === 'notes' && activeTab === 'application') {
      // Unmounted without KeepAlive -> Form resets!
      setApplicantName('');
      setLoanAmount(0);
    }
    setActiveTab(tab);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            &lt;KeepAlive&gt; &amp; &lt;Teleport&gt; Laboratory
          </span>
          <p className="text-xs text-slate-300">
            Toggle <code className="text-emerald-400">&lt;KeepAlive&gt;</code> to experience form persistence across tab switches.
          </p>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setUseKeepAlive(!useKeepAlive);
          }}
          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
            useKeepAlive ? 'bg-emerald-500 text-slate-950' : 'bg-rose-600 text-white'
          }`}
        >
          {useKeepAlive ? '✅ <KeepAlive> Active' : '❌ <KeepAlive> Disabled (Unmounts!)'}
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        {/* Tab Buttons */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => handleSwitchTab('application')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
              activeTab === 'application' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            Tab 1: Loan Application Form
          </button>
          <button
            onClick={() => handleSwitchTab('notes')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
              activeTab === 'notes' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            Tab 2: Bank Notes
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'application' ? (
          <div className="space-y-3 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <h4 className="text-xs font-bold text-white uppercase font-mono">Visa / Loan Application</h4>
            <div>
              <label className="text-[11px] text-slate-400 block font-mono">Applicant Name</label>
              <input
                value={applicantName}
                onChange={e => setApplicantName(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block font-mono">Loan Amount: ${loanAmount.toLocaleString()}</label>
              <input
                type="range"
                min="5000"
                max="100000"
                step="5000"
                value={loanAmount}
                onChange={e => setLoanAmount(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <p className="text-[10px] text-slate-400 font-mono">
              {!useKeepAlive && '⚠️ Warning: Switching to Tab 2 will destroy this component and wipe all inputs!'}
            </p>
          </div>
        ) : (
          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
            <h4 className="text-xs font-bold text-white uppercase font-mono">Bank Regulations Notes</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Now switch back to Tab 1. If <code className="text-emerald-400">&lt;KeepAlive&gt;</code> is enabled, your typed name and loan slider remain 100% intact!
            </p>
          </div>
        )}

        {/* Teleport Trigger */}
        <div className="pt-2 border-t border-slate-900 flex items-center justify-between">
          <span className="text-xs text-slate-400">Want to test DOM escape?</span>
          <button
            onClick={() => {
              sounds.playSuccess();
              setTeleportActive(!teleportActive);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs"
          >
            {teleportActive ? 'Close Modal' : 'Launch <Teleport to="body"> 🚀'}
          </button>
        </div>

        {teleportActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-xl bg-cyan-950/60 border border-cyan-500/60 text-cyan-200 text-xs text-center space-y-1 shadow-2xl"
          >
            <div className="font-bold">Teleported to document.body!</div>
            <p className="text-[11px] text-slate-300">This modal floats globally, immune to parent CSS overflow constraints.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
