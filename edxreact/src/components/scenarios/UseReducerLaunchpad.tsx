import React, { useReducer, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, ShieldAlert, CheckCircle, AlertOctagon, Flame, ArrowRight, RotateCcw } from 'lucide-react';
import { sounds } from '../../utils/sound';

type MissionStage = 'IDLE' | 'ARMED' | 'FUELING' | 'COUNTDOWN' | 'LIFTOFF' | 'ORBIT' | 'ABORTED';

type Action =
  | { type: 'ARM' }
  | { type: 'FUEL' }
  | { type: 'START_COUNT' }
  | { type: 'IGNITE' }
  | { type: 'REACH_ORBIT' }
  | { type: 'ABORT'; reason: string }
  | { type: 'RESET' };

interface MissionState {
  stage: MissionStage;
  fuelLevel: number;
  countdown: number;
  log: string;
}

const initialState: MissionState = {
  stage: 'IDLE',
  fuelLevel: 0,
  countdown: 10,
  log: 'Pad systems standby. Awaiting ARM command.',
};

function fsmReducer(state: MissionState, action: Action): MissionState {
  if (action.type === 'RESET') {
    return initialState;
  }

  if (action.type === 'ABORT') {
    return {
      ...state,
      stage: 'ABORTED',
      log: `🚨 EMERGENCY ABORT TRIGGERED: ${action.reason}`,
    };
  }

  switch (state.stage) {
    case 'IDLE':
      if (action.type === 'ARM') {
        return { ...state, stage: 'ARMED', log: 'Telemetry armed. Pad secured.' };
      }
      return state;

    case 'ARMED':
      if (action.type === 'FUEL') {
        return { ...state, stage: 'FUELING', fuelLevel: 100, log: 'Liquid oxygen & RP-1 tanks fully pressurized.' };
      }
      return state;

    case 'FUELING':
      if (action.type === 'START_COUNT') {
        return { ...state, stage: 'COUNTDOWN', countdown: 10, log: 'Terminal countdown initiated. T-minus 10s.' };
      }
      return state;

    case 'COUNTDOWN':
      if (action.type === 'IGNITE') {
        return { ...state, stage: 'LIFTOFF', log: 'Main engines ignited! We have liftoff!' };
      }
      return state;

    case 'LIFTOFF':
      if (action.type === 'REACH_ORBIT') {
        return { ...state, stage: 'ORBIT', log: 'Stage separation confirmed. Spacecraft established in parking orbit.' };
      }
      return state;

    default:
      return state;
  }
}

const STAGES: MissionStage[] = ['IDLE', 'ARMED', 'FUELING', 'COUNTDOWN', 'LIFTOFF', 'ORBIT'];

export const UseReducerLaunchpad: React.FC = () => {
  const [state, dispatch] = useReducer(fsmReducer, initialState);
  const [invalidAttemptMsg, setInvalidAttemptMsg] = useState<string | null>(null);

  const attemptAction = (action: Action, requiredStage: MissionStage) => {
    if (state.stage !== requiredStage && action.type !== 'ABORT' && action.type !== 'RESET') {
      sounds.playError();
      setInvalidAttemptMsg(`Illegal transition: Cannot execute ${action.type} from ${state.stage} stage!`);
      setTimeout(() => setInvalidAttemptMsg(null), 3500);
      return;
    }

    setInvalidAttemptMsg(null);
    sounds.playSwitch();
    dispatch(action);

    if (action.type === 'IGNITE') {
      sounds.playLevelUp();
    }
  };

  return (
    <div className="space-y-6">
      {/* Console Header */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Rocket className="w-4 h-4 text-cyan-400" /> Falcon Orbital Mission Control: Finite State Machine
            </h4>
            <p className="text-xs text-slate-400">
              State transitions are governed by a strict <code className="text-cyan-300">useReducer</code> state machine. Impossible states are mathematically eliminated.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sounds.playError();
                dispatch({ type: 'ABORT', reason: 'Manual operator abort' });
              }}
              disabled={state.stage === 'ORBIT' || state.stage === 'ABORTED'}
              className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-rose-600/20"
            >
              <AlertOctagon className="w-3.5 h-3.5" /> Emergency Abort
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                dispatch({ type: 'RESET' });
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>

        {/* FSM Visual Pipeline Nodes */}
        <div className="pt-2 border-t border-slate-800 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-[600px] py-2">
            {STAGES.map((stg, i) => {
              const isCurrent = state.stage === stg;
              const isPast = STAGES.indexOf(state.stage) > i && state.stage !== 'ABORTED';

              return (
                <React.Fragment key={stg}>
                  <div className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                    isCurrent
                      ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30 ring-2 ring-cyan-400'
                      : isPast
                      ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
                      : 'bg-slate-950 text-slate-600 border border-slate-800'
                  }`}>
                    {isPast && <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" />}
                    {isCurrent && <span className="w-2 h-2 rounded-full bg-slate-950 animate-ping" />}
                    {stg}
                  </div>
                  {i < STAGES.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-700 shrink-0" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {invalidAttemptMsg && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-xs flex items-center gap-2"
        >
          <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{invalidAttemptMsg}</span>
        </motion.div>
      )}

      {/* Main Interactive Stage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Launchpad Telemetry View */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                Launchpad Telemetry
              </span>
              <span className={`text-xs font-mono px-2 py-0.5 rounded font-bold ${
                state.stage === 'ORBIT' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                state.stage === 'ABORTED' ? 'bg-rose-950 text-rose-400 border border-rose-800' :
                'bg-cyan-950 text-cyan-400 border border-cyan-800'
              }`}>
                Stage: {state.stage}
              </span>
            </div>

            <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 text-center relative overflow-hidden min-h-[160px] flex flex-col items-center justify-center">
              {state.stage === 'LIFTOFF' || state.stage === 'ORBIT' ? (
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: state.stage === 'ORBIT' ? -40 : 0, opacity: 1 }}
                  transition={{ type: 'spring', damping: 12 }}
                  className="flex flex-col items-center"
                >
                  <Rocket className="w-12 h-12 text-cyan-400 transform -rotate-45" />
                  <Flame className="w-6 h-6 text-amber-500 animate-pulse mt-1" />
                </motion.div>
              ) : state.stage === 'ABORTED' ? (
                <div className="text-rose-400 font-mono font-bold text-sm flex items-center gap-2">
                  <AlertOctagon className="w-5 h-5" /> LAUNCH ABORTED
                </div>
              ) : (
                <div className="text-slate-400 font-mono text-xs">
                  Spacecraft on launch rail. Pad clear.
                </div>
              )}

              <div className="mt-4 font-mono text-xs text-slate-300">
                {state.log}
              </div>
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            Fuel: {state.fuelLevel}% | Countdown: {state.countdown}s
          </div>
        </div>

        {/* Command Dispatcher */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block mb-3">
              FSM Step Sequencer
            </span>
            <p className="text-xs text-slate-400 mb-4">
              Click the commands in sequential order. Try skipping ahead to test invalid transition shielding.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={() => attemptAction({ type: 'ARM' }, 'IDLE')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold text-left transition-all border ${
                  state.stage === 'IDLE'
                    ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                1. ARM Pad Systems
              </button>

              <button
                onClick={() => attemptAction({ type: 'FUEL' }, 'ARMED')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold text-left transition-all border ${
                  state.stage === 'ARMED'
                    ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                2. Pressurize Fuel
              </button>

              <button
                onClick={() => attemptAction({ type: 'START_COUNT' }, 'FUELING')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold text-left transition-all border ${
                  state.stage === 'FUELING'
                    ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                3. Start T-10 Countdown
              </button>

              <button
                onClick={() => attemptAction({ type: 'IGNITE' }, 'COUNTDOWN')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold text-left transition-all border ${
                  state.stage === 'COUNTDOWN'
                    ? 'bg-amber-950/60 border-amber-500 text-amber-200'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                4. Engine Ignition (Liftoff)
              </button>

              <button
                onClick={() => attemptAction({ type: 'REACH_ORBIT' }, 'LIFTOFF')}
                className={`col-span-1 sm:col-span-2 py-2 px-3 rounded-lg text-xs font-semibold text-left transition-all border ${
                  state.stage === 'LIFTOFF'
                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                5. Confirm Orbital Insertion
              </button>
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            dispatch(&#123; type: 'ACTION' &#125;) sends intent, reducer guarantees validity.
          </div>
        </div>
      </div>
    </div>
  );
};
