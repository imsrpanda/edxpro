import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { StackCluster } from '../../data/skillGalaxyData';

interface ClusterHubProps {
  cluster: StackCluster;
  isSelected: boolean;
  isDimmed: boolean;
  onSelect: (cluster: StackCluster) => void;
}

export const ClusterHub: React.FC<ClusterHubProps> = ({
  cluster,
  isSelected,
  isDimmed,
  onSelect,
}) => {
  const cageRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pulsePointRef = useRef<THREE.Mesh>(null);

  const clusterColor = useMemo(() => new THREE.Color(cluster.color), [cluster.color]);

  // Animated pulse travelling from central core [0,0,0] to cluster.position
  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (cageRef.current) {
      cageRef.current.rotation.x = t * 0.3;
      cageRef.current.rotation.y = t * 0.4;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.5;
    }

    if (pulsePointRef.current) {
      // Progress from 0 to 1 repeatedly along line from 0,0,0 to cluster.position
      const speed = 0.4;
      const progress = ((t * speed) + (cluster.id.charCodeAt(0) % 5) * 0.2) % 1;
      pulsePointRef.current.position.set(
        cluster.position[0] * progress,
        cluster.position[1] * progress,
        cluster.position[2] * progress
      );
    }
  });

  const baseOpacity = isDimmed ? 0.2 : 1;

  return (
    <group>
      {/* Energy Filament from Core [0,0,0] to Stack Hub */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, 0, 0, ...cluster.position])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={cluster.color}
          transparent
          opacity={isDimmed ? 0.1 : isSelected ? 0.85 : 0.35}
          blending={THREE.AdditiveBlending}
        />
      </line>

      {/* Travelling Photon Pulse along core filament */}
      <mesh ref={pulsePointRef}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={isDimmed ? 0.15 : 0.95}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Cluster Hub Group at its 3D coordinates */}
      <group position={cluster.position}>
        {/* Core Sphere */}
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelect(cluster);
          }}
        >
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshStandardMaterial
            color={cluster.color}
            emissive={cluster.color}
            emissiveIntensity={isSelected ? 1.8 : 1.1}
            roughness={0.2}
            metalness={0.7}
            transparent
            opacity={baseOpacity}
          />
        </mesh>

        {/* Orbiting Halo Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.0, 0.04, 16, 48]} />
          <meshBasicMaterial
            color={cluster.color}
            transparent
            opacity={isDimmed ? 0.15 : isSelected ? 0.9 : 0.55}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Rotating Wireframe Cage */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[2.3, 1]} />
          <meshBasicMaterial
            color={cluster.color}
            wireframe
            transparent
            opacity={isDimmed ? 0.08 : isSelected ? 0.6 : 0.28}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Floating HTML Stack Badge */}
        <Html
          position={[0, 2.5, 0]}
          center
          distanceFactor={36}
          zIndexRange={[0, 15]}
          style={{
            pointerEvents: 'auto',
            transition: 'opacity 0.2s',
            opacity: isDimmed ? 0.3 : 1,
          }}
        >
          <button
            onPointerDown={(e) => {
              e.stopPropagation();
              onSelect(cluster);
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(cluster);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl backdrop-blur-xl border border-white/10 shadow-lg text-left transition-all hover:scale-105 hover:border-white/30 cursor-pointer pointer-events-auto"
            style={{
              background: `linear-gradient(135deg, rgba(15,23,42,0.85), ${cluster.glowColor})`,
              boxShadow: isSelected ? `0 0 20px ${cluster.glowColor}` : '0 4px 15px rgba(0,0,0,0.5)',
            }}
          >
            <div
              className="w-2 h-2 rounded-full animate-pulse shrink-0"
              style={{ backgroundColor: cluster.color }}
            />
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-white tracking-wide leading-tight">
                {cluster.name}
              </span>
              <span
                className={`text-[8px] font-mono font-semibold uppercase tracking-wider ${
                  cluster.status === 'LIVE' ? 'text-emerald-300' : 'text-slate-400'
                }`}
              >
                {cluster.status === 'LIVE' ? '● LIVE' : '○ ROADMAP'}
              </span>
            </div>
          </button>
        </Html>
      </group>
    </group>
  );
};
