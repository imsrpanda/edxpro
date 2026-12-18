import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  STACK_CLUSTERS,
  SUBDOMAIN_NODES,
  PREREQUISITE_LINKS,
  StackId,
  SubdomainNode,
  StackCluster,
} from '../../data/skillGalaxyData';
import { CentralCore } from './CentralCore';
import { ClusterHub } from './ClusterHub';
import { PlanetNode } from './PlanetNode';
import { ConnectionFilament } from './ConnectionFilament';
import { CameraController } from './CameraController';
import { NebulaDust } from './NebulaDust';

interface SkillGalaxy3DProps {
  selectedNode: SubdomainNode | null;
  selectedStack: StackId | null;
  searchFilteredNodeIds: string[] | null;
  autoRotate: boolean;
  isResettingCamera: boolean;
  onSelectNode: (node: SubdomainNode) => void;
  onSelectCluster: (cluster: StackCluster) => void;
  onResetCore: () => void;
  onResetComplete: () => void;
}

export const SkillGalaxy3D: React.FC<SkillGalaxy3DProps> = ({
  selectedNode,
  selectedStack,
  searchFilteredNodeIds,
  autoRotate,
  isResettingCamera,
  onSelectNode,
  onSelectCluster,
  onResetCore,
  onResetComplete,
}) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  // Compute camera target coordinates
  const cameraTarget: [number, number, number] | null = selectedNode
    ? selectedNode.position
    : selectedStack
    ? STACK_CLUSTERS[selectedStack]?.position || null
    : null;

  return (
    <div className="relative w-full h-full bg-[#050816] overflow-hidden">
      <Canvas
        camera={{ position: [0, 14, 30], fov: 48 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onPointerMissed={() => {
          // When clicking empty space, unselect node
        }}
      >
        <color attach="background" args={['#050816']} />

        {/* Ambient Space Fog */}
        <fog attach="fog" args={['#050816', 25, 80]} />

        {/* Dynamic Space Lights */}
        <ambientLight intensity={0.8} color="#1e293b" />
        <pointLight position={[0, 0, 0]} intensity={3.5} distance={75} color="#38bdf8" />
        <directionalLight position={[15, 20, 15]} intensity={0.9} color="#cbd5e1" />
        <directionalLight position={[-15, -20, -15]} intensity={0.4} color="#3b82f6" />

        {/* Particle Starfield & Nebula Dust */}
        <Stars
          radius={120}
          depth={60}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={0.8}
        />
        <NebulaDust />

        {/* Central Core Sun */}
        <CentralCore onSelect={onResetCore} isFocused={!selectedNode && !selectedStack} />

        {/* 5 Major Stack Cluster Hubs */}
        {Object.values(STACK_CLUSTERS).map((cluster) => {
          const isSelected = selectedStack === cluster.id;
          const isDimmed = selectedStack !== null && selectedStack !== cluster.id;
          return (
            <ClusterHub
              key={cluster.id}
              cluster={cluster}
              isSelected={isSelected}
              isDimmed={isDimmed}
              onSelect={onSelectCluster}
            />
          );
        })}

        {/* Subdomain Planet Nodes */}
        {SUBDOMAIN_NODES.map((node) => {
          const isSelected = selectedNode?.id === node.id;
          const isDimmedByStack = selectedStack !== null && selectedStack !== node.stackId;
          const isDimmedBySearch =
            searchFilteredNodeIds !== null && !searchFilteredNodeIds.includes(node.id);
          const isDimmed = isDimmedByStack || isDimmedBySearch;
          const isHighlighted = searchFilteredNodeIds !== null && searchFilteredNodeIds.includes(node.id);

          return (
            <PlanetNode
              key={node.id}
              node={node}
              isSelected={isSelected}
              isDimmed={isDimmed}
              isHighlighted={isHighlighted}
              onSelect={onSelectNode}
            />
          );
        })}

        {/* Prerequisite Filaments & Travelling Photons */}
        {PREREQUISITE_LINKS.map((link) => {
          const isLinkedToSelected =
            selectedNode !== null &&
            (selectedNode.id === link.source || selectedNode.id === link.target);

          const isDimmed =
            (selectedStack !== null &&
              selectedStack !== STACK_CLUSTERS[selectedStack]?.id) ||
            (selectedNode !== null && !isLinkedToSelected);

          return (
            <ConnectionFilament
              key={link.id}
              link={link}
              isDimmed={isDimmed}
              isHighlighted={isLinkedToSelected}
            />
          );
        })}

        {/* Smooth Camera Interpolation Controller */}
        <CameraController
          targetPosition={cameraTarget}
          controlsRef={controlsRef}
          isResetting={isResettingCamera}
          isDrawerOpen={selectedNode !== null}
          onResetComplete={onResetComplete}
        />

        {/* Smooth Orbit & Zoom Controls */}
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.6}
          zoomSpeed={0.8}
          minDistance={8}
          maxDistance={70}
          autoRotate={autoRotate}
          autoRotateSpeed={0.4}
        />
      </Canvas>
    </div>
  );
};
