import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, AlertTriangle, CheckCircle2, RotateCcw, Plus, Trash2, Cpu } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface CrewMember {
  id: string;
  name: string;
  role: string;
}

interface StarshipState {
  name: string;
  shields: {
    forward: number;
    aft: number;
  };
  crew: CrewMember[];
}

const initialShip: StarshipState = {
  name: 'USS Enterprise NCC-1701-D',
  shields: {
    forward: 65,
    aft: 40,
  },
  crew: [
    { id: 'c1', name: 'Jean-Luc Picard', role: 'Captain' },
    { id: 'c2', name: 'William Riker', role: 'First Officer' },
    { id: 'c3', name: 'Data', role: 'Operations Officer' },
  ],
};

export const ImmutableStateUpdates: React.FC = () => {
  const [ship, setShip] = useState<StarshipState>(initialShip);
  const [renderCount, setRenderCount] = useState(1);
  const [mutationError, setMutationError] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<string>('System initialized.');

  // BROKEN: Direct Object/Array Mutation
  const handleBrokenDirectMutation = () => {
    sounds.playError();
    // Directly mutate nested object & array
    ship.shields.forward = Math.min(100, ship.shields.forward + 15);
    ship.crew.push({ id: `c-${Date.now()}`, name: 'Ensign Crusher', role: 'Helmsman' });
    
    // Setting identical reference!
    setShip(ship);
    
    setMutationError(
      '⚠️ Direct Mutation Failed: You mutated ship.shields and called setShip(ship). Because Object.is(prev, next) === true (same memory pointer), React skipped the render cycle! The UI will NOT update until another unrelated render happens.'
    );
    setLastAction('Broken: ship.shields.forward = 100; setShip(ship) [Zero re-render]');
  };

  // CORRECT: Immutable Spread & Map
  const handleCorrectShieldBoost = () => {
    sounds.playSwitch();
    setMutationError(null);
    setRenderCount(c => c + 1);
    
    setShip(prev => ({
      ...prev,
      shields: {
        ...prev.shields,
        forward: Math.min(100, prev.shields.forward + 15),
      },
    }));
    
    setLastAction('Correct: setShip(prev => ({ ...prev, shields: { ...prev.shields, forward: +15 } }))');
  };

  const handleCorrectAddCrew = () => {
    sounds.playSuccess();
    setMutationError(null);
    setRenderCount(c => c + 1);
    
    const newMember: CrewMember = {
      id: `c-${Date.now().toString().slice(-4)}`,
      name: `Specialist #${Math.floor(Math.random() * 80) + 10}`,
      role: 'Engineer',
    };

    setShip(prev => ({
      ...prev,
      crew: [...prev.crew, newMember], // Array spread!
    }));
    
    setLastAction('Correct: crew: [...prev.crew, newMember] (new array reference created)');
  };

  const handleCorrectRemoveCrew = (id: string) => {
    sounds.playClick();
    setMutationError(null);
    setRenderCount(c => c + 1);

    setShip(prev => ({
      ...prev,
      crew: prev.crew.filter(c => c.id !== id), // Array filter!
    }));

    setLastAction(`Correct: crew: prev.crew.filter(c => c.id !== '${id}')`);
  };

  const handleReset = () => {
    sounds.playClick();
    setShip(JSON.parse(JSON.stringify(initialShip)));
    setMutationError(null);
    setRenderCount(1);
    setLastAction('Reset state.');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" /> Immutability & Reference Equality Inspector
            </h4>
            <p className="text-xs text-slate-400">
              React relies on shallow reference equality (`Object.is`). Discover why mutating an object directly silently breaks state updates.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400">
              Renders: {renderCount}
            </span>
            <button
              onClick={handleReset}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-800">
          <button
            onClick={handleBrokenDirectMutation}
            className="px-3 py-1.5 rounded-lg bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-bold transition-all shadow-md shadow-rose-600/20"
          >
            ❌ Direct Mutation (ship.shields.forward += 15)
          </button>
          <button
            onClick={handleCorrectShieldBoost}
            className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20"
          >
            ✅ Immutable Nested Spread (Shields +15%)
          </button>
          <button
            onClick={handleCorrectAddCrew}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> Immutable Array Spread ([...crew, new])
          </button>
        </div>
      </div>

      {mutationError && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500 text-rose-200 text-xs flex items-start gap-3 shadow-lg shadow-rose-950/40"
        >
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong>Silent Failure Detected!</strong>
            <p className="text-rose-300/80 leading-relaxed">{mutationError}</p>
          </div>
        </motion.div>
      )}

      {/* Starship Status Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shields Module */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-cyan-400" /> Deflector Shields (Nested Object)
              </span>
              <span className="text-[10px] font-mono text-cyan-400">ship.shields</span>
            </div>

            <div className="space-y-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-400">Forward Shield:</span>
                  <span className="text-cyan-400 font-bold">{ship.shields.forward}%</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2">
                  <div
                    className="bg-cyan-500 h-2 rounded-full transition-all"
                    style={{ width: `${ship.shields.forward}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-400">Aft Shield:</span>
                  <span className="text-indigo-400 font-bold">{ship.shields.aft}%</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2">
                  <div
                    className="bg-indigo-500 h-2 rounded-full transition-all"
                    style={{ width: `${ship.shields.aft}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            Rule: Always copy every nested level you intend to update.
          </div>
        </div>

        {/* Crew Roster Module */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-emerald-400" /> Active Crew Manifest (Array)
              </span>
              <span className="text-[10px] font-mono text-emerald-400">{ship.crew.length} Personnel</span>
            </div>

            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {ship.crew.map(person => (
                <div
                  key={person.id}
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-semibold text-slate-200">{person.name}</span>
                    <span className="text-slate-500 font-mono text-[11px] ml-2">({person.role})</span>
                  </div>

                  <button
                    onClick={() => handleCorrectRemoveCrew(person.id)}
                    className="p-1 rounded text-slate-500 hover:text-rose-400 transition-colors"
                    title="Remove via .filter()"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3">
            Last Operation: <span className="text-cyan-400">{lastAction}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
