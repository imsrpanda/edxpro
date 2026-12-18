import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, RefreshCw, User, MessageSquare, AlertTriangle, CheckCircle2, ArrowUpDown } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface UserProfile {
  id: string;
  name: string;
  handle: string;
  avatarBg: string;
  status: string;
}

const users: UserProfile[] = [
  { id: 'usr-1', name: 'Commander Shepard', handle: '@shepard_normandy', avatarBg: 'bg-cyan-500', status: 'In Orbit' },
  { id: 'usr-2', name: 'Dr. Liara T\'Soni', handle: '@liara_prothean', avatarBg: 'bg-indigo-500', status: 'Analyzing Data' },
  { id: 'usr-3', name: 'Garrus Vakarian', handle: '@garrus_calibrations', avatarBg: 'bg-emerald-500', status: 'Calibrating Sensors' },
];

// Inner message draft input component with its own local state
const ChatDraftBox: React.FC<{ user: UserProfile; onSend: (msg: string) => void }> = ({ user, onSend }) => {
  const [draftText, setDraftText] = useState('');

  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
      <div className="flex items-center gap-2 text-xs">
        <span className={`w-3 h-3 rounded-full ${user.avatarBg}`} />
        <span className="text-slate-200 font-semibold">{user.name}</span>
        <span className="text-slate-500 font-mono text-[11px]">{user.handle}</span>
      </div>

      <div className="space-y-1.5">
        <label className="text-[11px] text-slate-400 block">
          Draft Message (Local Component State):
        </label>
        <textarea
          rows={2}
          value={draftText}
          onChange={e => {
            sounds.playClick();
            setDraftText(e.target.value);
          }}
          placeholder={`Write private transmission for ${user.name}...`}
          className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono resize-none"
        />
      </div>

      <div className="flex justify-between items-center text-[11px] font-mono">
        <span className="text-slate-500">Local draft length: {draftText.length} chars</span>
        <button
          onClick={() => {
            if (draftText.trim()) {
              sounds.playSuccess();
              onSend(draftText);
              setDraftText('');
            }
          }}
          disabled={!draftText.trim()}
          className="px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-xs font-semibold transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export const KeysAndStateReset: React.FC = () => {
  const [selectedUserIndex, setSelectedUserIndex] = useState(0);
  const [useKeyReset, setUseKeyReset] = useState(false);
  const [sentMessages, setSentMessages] = useState<string[]>([]);

  const selectedUser = users[selectedUserIndex];

  const handleSelectUser = (index: number) => {
    sounds.playSwitch();
    setSelectedUserIndex(index);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Key className="w-4 h-4 text-cyan-400" /> State Preservation vs Component Reset with `key`
            </h4>
            <p className="text-xs text-slate-400">
              Type a draft message for User A, then switch to User B. Notice how missing a unique <code className="text-cyan-300">key</code> dangerously leaks private drafts across accounts!
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                sounds.playSwitch();
                setUseKeyReset(false);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                !useKeyReset ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              No Key (State Leaks)
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setUseKeyReset(true);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                useKeyReset ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              key=&#123;user.id&#125; (Clean Reset)
            </button>
          </div>
        </div>

        {/* User Switcher Tab Bar */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
          <span className="text-xs text-slate-400 mr-2">Recipient:</span>
          {users.map((u, i) => (
            <button
              key={u.id}
              onClick={() => handleSelectUser(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                selectedUserIndex === i
                  ? 'bg-slate-800 text-cyan-400 border border-cyan-500/40 shadow-sm'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${u.avatarBg}`} />
              <span>{u.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Warning/Success Banner */}
      {!useKeyReset ? (
        <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <strong>State Retention Bug:</strong> Because <code className="text-rose-300">&lt;ChatDraftBox /&gt;</code> sits at the same position in the tree with no changing key, React preserves its DOM and internal state! The confidential draft meant for Shepard is now visible in Liara's chat box!
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-cyan-200 text-xs flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <strong>Clean State Reset:</strong> With <code className="text-cyan-300">key=&#123;selectedUser.id&#125;</code>, React tears down the old component instance and creates a fresh instance with pristine state when switching recipients. Zero useEffect sync code required!
          </div>
        </div>
      )}

      {/* The Chat Box Component Instance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="text-xs font-mono font-semibold text-slate-400 mb-2 flex items-center justify-between">
            <span>Rendered Instance in Tree:</span>
            <span className="text-[10px] text-cyan-400">
              {useKeyReset ? `key="${selectedUser.id}"` : 'No key provided'}
            </span>
          </div>

          {/* Conditional key attribute to demonstrate state retention vs reset */}
          {useKeyReset ? (
            <ChatDraftBox
              key={selectedUser.id}
              user={selectedUser}
              onSend={msg => setSentMessages(prev => [`[${selectedUser.name}] ${msg}`, ...prev])}
            />
          ) : (
            <ChatDraftBox
              user={selectedUser}
              onSend={msg => setSentMessages(prev => [`[${selectedUser.name}] ${msg}`, ...prev])}
            />
          )}
        </div>

        {/* Transmission History */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-cyan-400" /> Dispatched Transmissions
              </span>
              <span className="text-[10px] font-mono text-slate-500">{sentMessages.length} sent</span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {sentMessages.length === 0 ? (
                <div className="text-xs text-slate-600 italic p-3">No messages dispatched yet.</div>
              ) : (
                sentMessages.map((m, idx) => (
                  <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300">
                    {m}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3">
            Tip: Use `key=&#123;id&#125;` to reset form models, audio players, or detail drawers cleanly.
          </div>
        </div>
      </div>
    </div>
  );
};
