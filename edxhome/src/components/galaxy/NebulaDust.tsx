import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export const NebulaDust: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const count = 1800;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#06b6d4'), // Cyan
      new THREE.Color('#10b981'), // Emerald
      new THREE.Color('#8b5cf6'), // Violet
      new THREE.Color('#f59e0b'), // Amber
      new THREE.Color('#f43f5e'), // Rose
      new THREE.Color('#38bdf8'), // Sky
    ];

    for (let i = 0; i < count; i++) {
      // Create spiral arms & cloud clusters
      const angle = Math.random() * Math.PI * 2;
      const radius = 6 + Math.pow(Math.random(), 1.5) * 26;
      const spreadY = (Math.random() - 0.5) * 10;

      pos[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = spreadY;
      pos[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 4;

      const baseColor = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = baseColor.r;
      col[i * 3 + 1] = baseColor.g;
      col[i * 3 + 2] = baseColor.b;
    }

    return [pos, col];
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        vertexColors
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};
