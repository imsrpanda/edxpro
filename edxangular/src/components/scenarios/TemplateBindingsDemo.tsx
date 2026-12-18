import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Lightbulb, Lock, Unlock, Thermometer, UserPlus, Zap } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const TemplateBindingsDemo: React.FC = () => {
  const [lightsOn, setLightsOn] = useState<boolean>(true);
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [thermostatTemp, setThermostatTemp] = useState<number>(22);
  const [guestName, setGuestName] = useState<string>('');
  const [admittedGuests, setAdmittedGuests] = useState<string[]>(['Sarah Connor']);

  const handleToggleLights = () => {
    sounds.playSwitch();
    setLightsOn(prev => !prev);
  };

  const handleToggleLock = () => {
    sounds.playClick();
    setIsLocked(prev => !prev);
  };

  const handleTempChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    sounds.playClick();
    setThermostatTemp(Number(e.target.value));
  };

  const handleAdmitGuest = (name: string) => {
    if (!name.trim()) return;
    sounds.playSuccess();
    setAdmittedGuests(prev => [...prev, name.trim()]);
    setGuestName('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Home className="w-5 h-5 text-rose-500" /> Smart Home Terminal: Template Bindings Laboratory
          </h3>
          <p className="text-xs text-slate-400">
            Interact with live controls to inspect how Angular's grammar binds Component state to the DOM.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300">
          <Zap className="w-3.5 h-3.5" /> Direct DOM Property Binding
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Interactive Smart Home Controls */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-5">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Live Component View
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 1. Property & Event Binding (Lights) */}
            <div className={`p-4 rounded-xl border transition-all ${
              lightsOn ? 'bg-amber-950/20 border-amber-500/40 shadow-lg shadow-amber-950/20' : 'bg-slate-950 border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 font-semibold">
                  <Lightbulb className={`w-4 h-4 ${lightsOn ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                  Living Room Lamp
                </span>
                <span className="text-[10px] font-mono text-slate-500">(click)</span>
              </div>
              <button
                onClick={handleToggleLights}
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  lightsOn ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                (click)="toggleLights()" → {lightsOn ? 'Turn OFF' : 'Turn ON'}
              </button>
            </div>

            {/* 2. Property Binding (Lock Button) */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 font-semibold">
                  {isLocked ? <Lock className="w-4 h-4 text-rose-400" /> : <Unlock className="w-4 h-4 text-emerald-400" />}
                  Front Security Gate
                </span>
                <span className="text-[10px] font-mono text-slate-500">[disabled]</span>
              </div>
              <button
                onClick={handleToggleLock}
                className="w-full py-2 px-3 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all mb-2"
              >
                Toggle Lock: {isLocked ? 'LOCKED' : 'UNLOCKED'}
              </button>
              <button
                disabled={isLocked}
                className={`w-full py-1.5 px-3 rounded-lg text-[11px] font-semibold transition-all ${
                  isLocked ? 'bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-800' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
              >
                [disabled]="isLocked" (Open Gate)
              </button>
            </div>
          </div>

          {/* 3. Two-Way Binding [(ngModel)] */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 flex items-center gap-1.5 font-semibold">
                <Thermometer className="w-4 h-4 text-cyan-400" /> Central Thermostat Slider
              </span>
              <span className="text-xs font-mono font-bold text-cyan-300">
                {thermostatTemp}°C
              </span>
            </div>
            <input
              type="range"
              min="16"
              max="32"
              value={thermostatTemp}
              onChange={handleTempChange}
              className="w-full accent-rose-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-mono">
              <span>[(ngModel)]="temp"</span>
              <span>16°C (Cold) — 32°C (Warm)</span>
            </div>
          </div>

          {/* 4. Template Reference Variable (#guestInput) */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 flex items-center gap-1.5 font-semibold">
              <UserPlus className="w-4 h-4 text-purple-400" /> Template Ref Variable: <code className="text-purple-300">#visitorInput</code>
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={guestName}
                onChange={e => setGuestName(e.target.value)}
                placeholder="Enter visitor name..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-rose-500 font-mono"
              />
              <button
                onClick={() => handleAdmitGuest(guestName)}
                className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all"
              >
                (click)="admit(input.value)"
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {admittedGuests.map((g, idx) => (
                <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30">
                  ✓ {g}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Real-time Template Telemetry */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Syntactic De-Sugar Telemetry
          </span>

          <div className="space-y-3 font-mono text-xs">
            {/* Interpolation Inspector */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-500 text-[11px]">// 1. Interpolation Grammar:</div>
              <div className="text-slate-300">
                &lt;h1&gt;Temp: <span className="text-cyan-400 font-bold">&#123;&#123; thermostatTemp &#125;&#125;</span>°C&lt;/h1&gt;
              </div>
              <div className="text-emerald-400 text-[11px] pt-1">
                ↳ Evaluates to: "Temp: {thermostatTemp}°C" (DOM textContent)
              </div>
            </div>

            {/* Property Binding Inspector */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-500 text-[11px]">// 2. Property Binding (Component → DOM):</div>
              <div className="text-slate-300">
                &lt;button <span className="text-rose-400 font-bold">[disabled]="isLocked"</span>&gt;
              </div>
              <div className="text-emerald-400 text-[11px] pt-1">
                ↳ live DOM property: <code className="text-white">button.disabled = {String(isLocked)}</code>
              </div>
            </div>

            {/* Banana in a Box Inspector */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-500 text-[11px]">// 3. Banana-in-a-Box [(...)] De-Sugared:</div>
              <div className="text-slate-400">
                &lt;input <span className="text-amber-400 font-bold">[(ngModel)]="temp"</span> /&gt;
              </div>
              <div className="text-purple-300 text-[11px] pt-1">
                ≡ &lt;input <br />
                &nbsp;&nbsp;<span className="text-cyan-400">[ngModel]="temp"</span> <br />
                &nbsp;&nbsp;<span className="text-rose-400">(ngModelChange)="temp = $event"</span> /&gt;
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
