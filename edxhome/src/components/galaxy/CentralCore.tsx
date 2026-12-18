import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

interface CentralCoreProps {
  onSelect: () => void;
  isFocused?: boolean;
}

export const CentralCore: React.FC<CentralCoreProps> = ({ onSelect, isFocused }) => {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.4;
      outerRingRef.current.rotation.x = Math.sin(t * 0.5) * 0.3;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.6;
      innerRingRef.current.rotation.y = Math.cos(t * 0.5) * 0.3;
    }
    if (coreRef.current) {
      const scale = 1 + Math.sin(t * 2) * 0.05;
      coreRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Core Sun */}
      <mesh
        ref={coreRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
      >
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={2.2}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* Atmospheric Corona */}
      <mesh>
        <sphereGeometry args={[2.0, 32, 32]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Concentric Orbital Rings */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.2, 0.04, 16, 64]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={innerRingRef} rotation={[-Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.5, 0.03, 16, 64]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Central Core Label */}
      <Html
        position={[0, 2.7, 0]}
        center
        distanceFactor={24}
        zIndexRange={[0, 15]}
        style={{ pointerEvents: 'auto' }}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="flex flex-col items-center select-none text-center whitespace-nowrap cursor-pointer hover:scale-105 transition-transform"
        >
          <div className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <span className="text-[10px] uppercase tracking-widest font-mono text-cyan-300 font-bold block">
              edxpro.in // Atlas
            </span>
          </div>
          <span className="text-xs text-slate-300 font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mt-0.5">
            Knowledge Galaxy
          </span>
        </div>
      </Html>
    </group>
  );
};
