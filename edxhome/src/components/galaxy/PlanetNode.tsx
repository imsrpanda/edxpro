import React, { useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { SubdomainNode, STACK_CLUSTERS } from '../../data/skillGalaxyData';
import { ExternalLink, BookOpen, Clock, Award } from 'lucide-react';

interface PlanetNodeProps {
  node: SubdomainNode;
  isSelected: boolean;
  isDimmed: boolean;
  isHighlighted: boolean;
  onSelect: (node: SubdomainNode) => void;
}

export const PlanetNode: React.FC<PlanetNodeProps> = ({
  node,
  isSelected,
  isDimmed,
  isHighlighted,
  onSelect,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const cluster = STACK_CLUSTERS[node.stackId];
  const nodeColor = useMemo(() => new THREE.Color(cluster?.color || '#38bdf8'), [cluster]);

  const isLive = node.status === 'LIVE';
  const radius = isLive ? 0.75 : 0.6;

  // Calculate label offset radiating outward from cluster center so neighboring labels never collide
  const labelOffset = useMemo(() => {
    if (!cluster?.position) return [0, radius + 1.1, 0] as [number, number, number];
    const dx = node.position[0] - cluster.position[0];
    const dy = node.position[1] - cluster.position[1];
    const dz = node.position[2] - cluster.position[2];
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
    // Radial displacement outward from cluster center + slight Y lift
    const dist = radius + 1.35;
    return [
      (dx / len) * dist,
      (dy / len) * dist + 0.3,
      (dz / len) * dist,
    ] as [number, number, number];
  }, [node.position, cluster, radius]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.6;
    }
    if (atmosphereRef.current && isLive) {
      const pulse = 1 + Math.sin(t * 3 + node.position[0]) * 0.08;
      atmosphereRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  const opacity = isDimmed && !isHighlighted ? 0.18 : 1;
  const showActiveSelection = isSelected || isHighlighted;

  return (
    <group position={node.position}>
      {/* Node Planet Sphere */}
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        scale={hovered ? 1.25 : 1}
      >
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial
          color={cluster?.color || '#38bdf8'}
          emissive={cluster?.color || '#38bdf8'}
          emissiveIntensity={showActiveSelection ? 2.0 : isLive ? 1.0 : 0.5}
          roughness={0.3}
          metalness={0.6}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Pulsing Atmosphere for LIVE tracks */}
      {isLive && (
        <mesh ref={atmosphereRef}>
          <sphereGeometry args={[radius * 1.35, 24, 24]} />
          <meshBasicMaterial
            color={cluster?.color}
            transparent
            opacity={isDimmed ? 0.05 : hovered ? 0.4 : 0.2}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Glowing Target Ring on Selected or Hovered */}
      {(showActiveSelection || hovered) && (
        <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[radius * 1.7, 0.04, 16, 48]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.85}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* Compact Node Label Badge (Always Clickable) */}
      <Html
        position={labelOffset}
        center
        distanceFactor={36}
        zIndexRange={[0, 25]}
        style={{
          pointerEvents: 'auto',
          opacity: isDimmed && !hovered && !showActiveSelection ? 0.35 : 1,
          transition: 'opacity 0.2s, transform 0.2s',
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
        }}
      >
        <div
          className={`group flex flex-col items-center select-none pointer-events-auto ${
            hovered ? 'z-50' : showActiveSelection ? 'z-40' : 'z-20'
          }`}
        >
          {/* Main Title Badge - Explicit Clickable Button with pointerdown capture */}
          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
              onSelect(node);
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(node);
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`px-2 py-0.5 rounded-lg backdrop-blur-xl border transition-all flex items-center gap-1.5 shadow-lg whitespace-nowrap cursor-pointer hover:scale-105 active:scale-95 pointer-events-auto ${
              showActiveSelection
                ? 'bg-slate-900/95 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.6)] text-white ring-2 ring-cyan-400/40'
                : 'bg-slate-900/85 border-white/15 hover:border-cyan-400 text-slate-100 hover:text-white hover:bg-slate-900/95'
            }`}
            title={`Click to inspect ${node.title}`}
          >
            <span
              className="w-2 h-2 rounded-full inline-block shrink-0 shadow-[0_0_6px_currentColor]"
              style={{ backgroundColor: cluster?.color }}
            />
            <span className="text-[11px] font-bold tracking-wide">
              {node.shortName}
            </span>

            {isLive ? (
              <span className="text-[8px] px-1 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-mono font-bold border border-cyan-500/30">
                LIVE
              </span>
            ) : (
              <span className="text-[8px] px-1 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                {node.lessonsCount}L
              </span>
            )}
          </button>

          {/* Expanded Rich Tooltip Card on Hover */}
          {hovered && (
            <div
              onPointerDown={(e) => {
                e.stopPropagation();
                onSelect(node);
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(node);
              }}
              className="mt-2 p-3 w-64 rounded-xl bg-slate-950/95 border border-cyan-500/40 backdrop-blur-2xl shadow-2xl text-left pointer-events-auto cursor-pointer transition-all animate-in fade-in zoom-in-95"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <h4 className="text-xs font-bold text-white leading-snug">
                    {node.title}
                  </h4>
                  <div className="text-[10px] font-mono text-cyan-400 flex items-center gap-1">
                    {node.domain}
                  </div>
                </div>
                <span
                  className={`text-[9px] uppercase font-mono px-1.5 py-0.5 rounded font-bold ${
                    isLive
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  {node.status === 'LIVE' ? 'LIVE' : 'COMING SOON'}
                </span>
              </div>

              <p className="text-[11px] text-slate-300 line-clamp-2 my-2 leading-relaxed">
                {node.summary}
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-white/10 text-[10px] text-slate-400">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-cyan-400" />
                  {node.lessonsCount} Lessons
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {node.estimatedHours}
                </span>
                <span className="flex items-center gap-1">
                  <Award className="w-3 h-3 text-purple-400" />
                  {node.difficulty}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-[10px] text-cyan-300 font-medium">Click to inspect</span>
                {isLive && (
                  <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                    Launch <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </Html>
    </group>
  );
};
