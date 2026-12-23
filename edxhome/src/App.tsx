import React, { useState, useCallback } from 'react';
import {
  StackId,
  SubdomainNode,
  StackCluster,
} from './data/skillGalaxyData';
import { SkillGalaxy3D } from './components/galaxy/SkillGalaxy3D';
import { D3RoadmapView } from './components/roadmap/D3RoadmapView';
import { NavbarHUD } from './components/hud/NavbarHUD';
import { SearchModal } from './components/hud/SearchModal';
import { NodeInspectorDrawer } from './components/hud/NodeInspectorDrawer';
import { TelemetryBar } from './components/hud/TelemetryBar';
import { ConstellationLegend } from './components/hud/ConstellationLegend';

export function App() {
  const [viewMode, setViewMode] = useState<'3d' | 'roadmap'>('3d');
  const [selectedNode, setSelectedNode] = useState<SubdomainNode | null>(null);
  const [selectedStack, setSelectedStack] = useState<StackId | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchFilteredNodeIds, setSearchFilteredNodeIds] = useState<string[] | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isResettingCamera, setIsResettingCamera] = useState(false);

  // Handlers
  const handleSelectNode = useCallback((node: SubdomainNode) => {
    setSelectedNode(node);
    setSelectedStack(node.stackId);
    setAutoRotate(false);
  }, []);

  const handleSelectCluster = useCallback((cluster: StackCluster) => {
    setSelectedStack((prev) => (prev === cluster.id ? null : cluster.id));
    setSelectedNode(null);
  }, []);

  const handleResetCore = useCallback(() => {
    setSelectedNode(null);
    setSelectedStack(null);
    setSearchFilteredNodeIds(null);
    setIsResettingCamera(true);
  }, []);

  const handleResetCamera = useCallback(() => {
    handleResetCore();
    setAutoRotate(true);
  }, [handleResetCore]);

  const handleResetComplete = useCallback(() => {
    setIsResettingCamera(false);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#050816] select-none">
      {/* Top Floating Glass Navigation HUD */}
      <NavbarHUD
        viewMode={viewMode}
        selectedStack={selectedStack}
        onToggleViewMode={setViewMode}
        onSelectStack={(stackId) => {
          setSelectedStack(stackId);
          setSelectedNode(null);
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Canvas / Viewport + Telemetry - contracts on desktop for side-by-side Constellation Legend or Node Inspector Drawer */}
      <div
        className={`relative z-0 h-full overflow-hidden transition-all duration-300 ease-out ${
          selectedNode
            ? 'w-full lg:w-[calc(100vw-480px)]'
            : viewMode === '3d'
            ? 'w-full lg:w-[calc(100vw-400px)] xl:w-[calc(100vw-440px)]'
            : 'w-full'
        }`}
      >
        <main className="relative w-full h-full pt-16 pb-12 overflow-hidden">
          {viewMode === '3d' ? (
            <SkillGalaxy3D
              selectedNode={selectedNode}
              selectedStack={selectedStack}
              searchFilteredNodeIds={searchFilteredNodeIds}
              autoRotate={autoRotate}
              isResettingCamera={isResettingCamera}
              onSelectNode={handleSelectNode}
              onSelectCluster={handleSelectCluster}
              onResetCore={handleResetCore}
              onResetComplete={handleResetComplete}
            />
          ) : (
            <D3RoadmapView
              selectedNode={selectedNode}
              selectedStack={selectedStack}
              searchQuery=""
              onSelectNode={handleSelectNode}
              onSelectStack={setSelectedStack}
            />
          )}
        </main>

        {/* Bottom Telemetry Bar (Aligned within the Neural Network viewport) */}
        {viewMode === '3d' ? (
          <TelemetryBar
            autoRotate={autoRotate}
            selectedStack={selectedStack}
            onToggleAutoRotate={() => setAutoRotate((prev) => !prev)}
            onResetCamera={handleResetCamera}
            onSelectStack={(stackId) => {
              setSelectedStack(stackId);
              setSelectedNode(null);
            }}
          />
        ) : (
          <footer className="absolute bottom-0 left-0 right-0 z-20 px-4 py-2 bg-slate-950/90 border-t border-white/10 backdrop-blur-xl flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-400">
            <a href="/about/" className="hover:text-emerald-400 transition-colors">
              About
            </a>
            <span className="text-slate-700" aria-hidden="true">·</span>
            <a href="/privacy-policy/" className="hover:text-emerald-400 transition-colors">
              Privacy Policy
            </a>
            <span className="text-slate-700" aria-hidden="true">·</span>
            <a href="/terms/" className="hover:text-emerald-400 transition-colors">
              Terms
            </a>
            <span className="text-slate-700" aria-hidden="true">·</span>
            <a href="/contact/" className="hover:text-emerald-400 transition-colors">
              Contact
            </a>
          </footer>
        )}
      </div>

      {/* Constellation Legend (Mobile: Floating Popup | Desktop: Side-by-Side Primary Panel) */}
      {viewMode === '3d' && (
        <ConstellationLegend
          selectedStack={selectedStack}
          selectedNode={selectedNode}
          onSelectStack={(stackId) => {
            setSelectedStack(stackId);
            setSelectedNode(null);
          }}
          onSelectNode={handleSelectNode}
          onResetCamera={handleResetCamera}
        />
      )}

      {/* Slide-over / Bottom-sheet Node Inspector */}
      <NodeInspectorDrawer
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
        onSelectNode={handleSelectNode}
      />

      {/* Instant Cmd+K Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectNode={(node) => {
          handleSelectNode(node);
          setSearchFilteredNodeIds([node.id]);
        }}
      />
    </div>
  );
}

export default App;
