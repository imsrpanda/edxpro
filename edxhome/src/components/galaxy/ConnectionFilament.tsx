import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { PrerequisiteLink, getSubdomainById, STACK_CLUSTERS } from '../../data/skillGalaxyData';

interface ConnectionFilamentProps {
  link: PrerequisiteLink;
  isDimmed: boolean;
  isHighlighted: boolean;
}

export const ConnectionFilament: React.FC<ConnectionFilamentProps> = ({
  link,
  isDimmed,
  isHighlighted,
}) => {
  const sourceNode = getSubdomainById(link.source);
  const targetNode = getSubdomainById(link.target);
  const pulseRef = useRef<THREE.Mesh>(null);

  const { curve, points, filamentColor } = useMemo(() => {
    if (!sourceNode || !targetNode) {
      return { curve: null, points: [], filamentColor: '#06b6d4' };
    }

    const vStart = new THREE.Vector3(...sourceNode.position);
    const vEnd = new THREE.Vector3(...targetNode.position);

    // Calculate midpoint with slight arched lift outward from center
    const vMid = new THREE.Vector3().addVectors(vStart, vEnd).multiplyScalar(0.5);
    const midLift = vMid.clone().normalize().multiplyScalar(1.2);
    vMid.add(midLift);

    const bezier = new THREE.QuadraticBezierCurve3(vStart, vMid, vEnd);
    const pts = bezier.getPoints(24);

    const cluster = STACK_CLUSTERS[sourceNode.stackId];
    return {
      curve: bezier,
      points: pts,
      filamentColor: cluster?.color || '#06b6d4',
    };
  }, [sourceNode, targetNode]);

  useFrame((state) => {
    if (!curve || !pulseRef.current) return;
    const t = state.clock.getElapsedTime();
    // Unique phase offset per link
    const charCodeSum = (link.id.charCodeAt(5) || 0) + (link.id.charCodeAt(8) || 0);
    const speed = 0.35;
    const progress = ((t * speed) + charCodeSum * 0.1) % 1;

    const pointOnCurve = curve.getPoint(progress);
    pulseRef.current.position.copy(pointOnCurve);
  });

  if (!curve || points.length === 0) return null;

  const linePositions = new Float32Array(points.flatMap((p) => [p.x, p.y, p.z]));
  const opacity = isHighlighted ? 0.9 : isDimmed ? 0.08 : 0.32;

  return (
    <group>
      {/* 3D Smooth Bezier Line */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={filamentColor}
          transparent
          opacity={opacity}
          blending={THREE.AdditiveBlending}
          linewidth={isHighlighted ? 2 : 1}
        />
      </line>

      {/* Traveling Energy Pulse Packet */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[isHighlighted ? 0.22 : 0.14, 12, 12]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={isDimmed ? 0.1 : isHighlighted ? 1 : 0.85}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};
