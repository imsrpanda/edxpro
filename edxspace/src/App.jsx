import React, { useCallback, useEffect, useState } from 'react';
import CosmosCanvas from './components/CosmosCanvas';
import HUD from './components/HUD';
import { cosmosAudio } from './audio/cosmosAudio';

export default function App() {
  const [logScale, setLogScale] = useState(2.2); // Start in Full Solar System view
  const [selectedObject, setSelectedObject] = useState(null);
  const [surfaceTarget, setSurfaceTarget] = useState(null);
  const [autoCruise, setAutoCruise] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [multiverseDepth, setMultiverseDepth] = useState(1);

  // Sync procedural Web Audio synth with current zoom scale & surface mode
  useEffect(() => {
    cosmosAudio.updateScale(logScale, Boolean(surfaceTarget));
  }, [logScale, surfaceTarget]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => cosmosAudio.dispose();
  }, []);

  const handleToggleAudio = useCallback(async () => {
    const playing = await cosmosAudio.toggle();
    setAudioEnabled(playing);
  }, []);

  const handleSelectObject = useCallback((obj) => {
    setSelectedObject(obj);
    if (obj) {
      setAutoCruise(false);
    }
  }, []);

  const handleZoomToSurface = useCallback((obj) => {
    if (!obj) return;
    setAutoCruise(false);
    setSurfaceTarget(obj);
    setLogScale(0.35);
  }, []);

  const handleReturnToScale = useCallback(() => {
    if (surfaceTarget) {
      const targetScale = surfaceTarget.recommendedLogScale ?? surfaceTarget.scaleLevel + 0.45;
      setSurfaceTarget(null);
      setLogScale(targetScale);
    } else {
      setSelectedObject(null);
    }
  }, [surfaceTarget]);

  const handleMultiverseLoop = useCallback(() => {
    setMultiverseDepth((d) => d + 1);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#020308] select-none">
      <CosmosCanvas
        logScale={logScale}
        onLogScaleChange={setLogScale}
        selectedObject={selectedObject}
        onSelectObject={handleSelectObject}
        surfaceTarget={surfaceTarget}
        autoCruise={autoCruise}
        onMultiverseLoop={handleMultiverseLoop}
      />

      <HUD
        logScale={logScale}
        onSelectScale={setLogScale}
        selectedObject={selectedObject}
        onSelectObject={handleSelectObject}
        surfaceTarget={surfaceTarget}
        onZoomToSurface={handleZoomToSurface}
        onReturnToScale={handleReturnToScale}
        autoCruise={autoCruise}
        onToggleAutoCruise={() => setAutoCruise((prev) => !prev)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        multiverseDepth={multiverseDepth}
      />
    </main>
  );
}
