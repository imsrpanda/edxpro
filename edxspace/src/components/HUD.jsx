import React, { useMemo, useState } from 'react';
import {
  Compass,
  Crosshair,
  Infinity as InfinityIcon,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { COSMOS_OBJECTS, FILTER_GROUPS, SCALE_BANDS } from '../data/cosmosData';

export default function HUD({
  logScale,
  onSelectScale,
  selectedObject,
  onSelectObject,
  surfaceTarget,
  onZoomToSurface,
  onReturnToScale,
  autoCruise,
  onToggleAutoCruise,
  audioEnabled,
  onToggleAudio,
  multiverseDepth,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);

  const currentBand = useMemo(() => {
    if (surfaceTarget) return SCALE_BANDS[0];
    return (
      SCALE_BANDS.find((b) => logScale >= b.min && logScale < b.max) ||
      SCALE_BANDS[SCALE_BANDS.length - 1]
    );
  }, [logScale, surfaceTarget]);

  const filteredObjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COSMOS_OBJECTS.filter((obj) => {
      const matchesGroup = activeFilter === 'All' || obj.filterGroup === activeFilter;
      const matchesQuery =
        !q ||
        obj.name.toLowerCase().includes(q) ||
        obj.category.toLowerCase().includes(q) ||
        obj.summary.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [searchQuery, activeFilter]);

  const handleJumpToObject = (obj) => {
    setSearchOpen(false);
    setSearchQuery('');
    onSelectObject(obj);
    if (surfaceTarget) {
      onReturnToScale();
    }
    onSelectScale(obj.recommendedLogScale ?? obj.scaleLevel + 0.45);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-5">
      {/* TOP BAR: Brand, Search, Audio & Auto-Cruise */}
      <header className="flex flex-wrap items-start justify-between gap-3">
        {/* Brand & Current Scale Readout */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/65 px-4 py-2.5 backdrop-blur-xl shadow-2xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-indigo-500/30 border border-cyan-400/30 text-cyan-300">
            <InfinityIcon className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold tracking-[0.18em] text-white">
                INFINITE COSMOS
              </h1>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                Universe #{multiverseDepth}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: currentBand.accent }}
              />
              <span className="font-medium text-cyan-200">{currentBand.label}</span>
              <span className="text-slate-500">•</span>
              <span className="font-mono text-[11px] text-slate-400">
                {surfaceTarget ? `Surface: ${surfaceTarget.name}` : `log ${logScale.toFixed(2)} (${currentBand.unit})`}
              </span>
            </div>
          </div>
        </div>

        {/* Right Controls: Search + Auto-Cruise + Audio */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          {/* Search Trigger / Input */}
          <div className="relative">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 backdrop-blur-xl shadow-lg focus-within:border-cyan-400/50">
              <Search className="h-4 w-4 text-cyan-400" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search planets, JWST exoplanets, galaxies..."
                className="w-40 sm:w-64 bg-transparent text-xs sm:text-sm text-slate-100 placeholder-slate-400 outline-none"
              />
              {(searchQuery || searchOpen) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  className="text-slate-400 hover:text-white"
                  aria-label="Close search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Search Dropdown */}
            {searchOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-white/15 bg-slate-950/90 p-3 backdrop-blur-2xl shadow-2xl">
                <div className="mb-2.5 flex flex-wrap gap-1.5">
                  {FILTER_GROUPS.map((group) => (
                    <button
                      key={group}
                      onClick={() => setActiveFilter(group)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                        activeFilter === group
                          ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40'
                          : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
                <div className="cosmos-scroll max-h-64 space-y-1 overflow-y-auto pr-1">
                  {filteredObjects.length === 0 ? (
                    <p className="py-4 text-center text-xs text-slate-400">
                      No matching celestial objects found.
                    </p>
                  ) : (
                    filteredObjects.map((obj) => (
                      <button
                        key={obj.id}
                        onClick={() => handleJumpToObject(obj)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-white/10"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: obj.visualConfig.baseColor }}
                          />
                          <div className="truncate">
                            <div className="text-xs font-semibold text-slate-100 truncate">
                              {obj.name}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">
                              {obj.stats.distanceFromEarth}
                            </div>
                          </div>
                        </div>
                        <span className="ml-2 shrink-0 rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium text-cyan-300">
                          {obj.category}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Auto-Cruise Toggle */}
          <button
            onClick={onToggleAutoCruise}
            className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold backdrop-blur-xl transition shadow-lg ${
              autoCruise
                ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                : 'border-white/10 bg-slate-950/70 text-slate-200 hover:border-white/25 hover:bg-slate-900/80'
            }`}
            title="Toggle Auto-Cruise Cosmic Tour"
          >
            {autoCruise ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{autoCruise ? 'Cruising' : 'Auto-Cruise'}</span>
          </button>

          {/* Web Audio Synth Toggle */}
          <button
            onClick={onToggleAudio}
            className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold backdrop-blur-xl transition shadow-lg ${
              audioEnabled
                ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                : 'border-white/10 bg-slate-950/70 text-slate-300 hover:border-white/25 hover:bg-slate-900/80'
            }`}
            title="Toggle Procedural Space Soundscape"
          >
            {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{audioEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>
        </div>
      </header>

      {/* MIDDLE ROW: Left Vertical Scale Slider + Right Info Card */}
      <div className="relative flex flex-1 items-center justify-between my-3">
        {/* Left Vertical Logarithmic Zoom Slider (Desktop) */}
        <aside className="pointer-events-auto hidden md:flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/60 px-2.5 py-4 backdrop-blur-xl shadow-2xl">
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
            ∞
          </span>
          <div className="relative flex h-52 w-6 items-center justify-center">
            <input
              type="range"
              min="0"
              max="8.5"
              step="0.02"
              value={logScale}
              onChange={(e) => {
                if (surfaceTarget) onReturnToScale();
                onSelectScale(parseFloat(e.target.value));
              }}
              className="cosmos-slider w-52 -rotate-90 cursor-pointer accent-cyan-400"
              aria-label="Cosmic logarithmic zoom scale"
            />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">
            0.0
          </span>
        </aside>

        {/* Right / Bottom Glassmorphic Info Card */}
        {selectedObject && (
          <section className="pointer-events-auto ml-auto mt-auto md:mt-0 w-full max-w-sm rounded-2xl border border-white/15 bg-slate-950/75 p-4 sm:p-5 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  <Sparkles className="h-2.5 w-2.5" />
                  {selectedObject.category}
                </span>
                <h2 className="mt-1.5 text-lg sm:text-xl font-bold text-white">
                  {selectedObject.name}
                </h2>
              </div>
              <button
                onClick={() => {
                  if (surfaceTarget) onReturnToScale();
                  onSelectObject(null);
                }}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close inspector"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Stats Grid */}
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl border border-white/5 bg-white/[0.04] p-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Distance</div>
                <div className="mt-0.5 font-medium text-slate-100 truncate">
                  {selectedObject.stats.distanceFromEarth}
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.04] p-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Radius / Size</div>
                <div className="mt-0.5 font-medium text-slate-100 truncate">
                  {selectedObject.stats.radius}
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.04] p-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Temp / Mass</div>
                <div className="mt-0.5 font-medium text-slate-100 truncate">
                  {selectedObject.stats.temperature}
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.04] p-2">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Orbit / Region</div>
                <div className="mt-0.5 font-medium text-slate-100 truncate">
                  {selectedObject.stats.orbitalPeriod}
                </div>
              </div>
            </div>

            {/* Scientific Discovery Summary */}
            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {selectedObject.summary}
            </p>
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>Discovered: {selectedObject.stats.discoveredBy}</span>
              <span className="font-mono text-slate-300">{selectedObject.stats.discoveryYear}</span>
            </div>

            {/* Primary Action Buttons */}
            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={() => onZoomToSurface(selectedObject)}
                disabled={surfaceTarget?.id === selectedObject.id}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                  surfaceTarget?.id === selectedObject.id
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40 cursor-default'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:brightness-110'
                }`}
              >
                <Maximize2 className="h-3.5 w-3.5" />
                {surfaceTarget?.id === selectedObject.id ? 'Inspecting Surface' : 'Zoom to Surface'}
              </button>
              <button
                onClick={onReturnToScale}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Return to Scale
              </button>
            </div>
          </section>
        )}
      </div>

      {/* BOTTOM BAR: Quick-Jump Scale Pills + Hint */}
      <footer className="flex flex-col items-center gap-2">
        <div className="pointer-events-auto cosmos-scroll flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70 p-1.5 backdrop-blur-xl shadow-2xl">
          {SCALE_BANDS.map((band) => {
            const isActive = !surfaceTarget && currentBand.level === band.level;
            return (
              <button
                key={band.level}
                onClick={() => {
                  if (surfaceTarget) onReturnToScale();
                  if (selectedObject && selectedObject.scaleLevel !== band.level) {
                    onSelectObject(null);
                  }
                  const mid = band.level === 0 ? 0.5 : (band.min + band.max) / 2;
                  onSelectScale(mid);
                }}
                className={`shrink-0 rounded-xl px-2.5 py-1.5 text-[11px] font-medium transition ${
                  isActive
                    ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40 shadow-inner'
                    : 'text-slate-400 hover:bg-white/10 hover:text-slate-100'
                }`}
              >
                <span className="mr-1 font-mono text-[10px] opacity-60">{band.level + 1}.</span>
                {band.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-3 rounded-full border border-white/5 bg-slate-950/60 px-3.5 py-1 text-[11px] text-slate-300 backdrop-blur-md">
          <span className="flex items-center gap-1">
            <Compass className="h-3 w-3 text-cyan-400" /> Drag to orbit 360°
          </span>
          <span>•</span>
          <span>Scroll or pinch to traverse 8 cosmic scales</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Crosshair className="h-3 w-3 text-cyan-400" /> Click any celestial body to inspect
          </span>
        </div>
      </footer>
    </div>
  );
}
