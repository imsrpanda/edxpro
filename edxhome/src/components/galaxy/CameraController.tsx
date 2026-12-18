import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

interface CameraControllerProps {
  targetPosition: [number, number, number] | null;
  controlsRef: React.RefObject<OrbitControlsImpl>;
  isResetting: boolean;
  isDrawerOpen?: boolean;
  onResetComplete: () => void;
}

export const CameraController: React.FC<CameraControllerProps> = ({
  targetPosition,
  controlsRef,
  isResetting,
  isDrawerOpen = false,
  onResetComplete,
}) => {
  const { camera } = useThree();
  const defaultCameraPos = useRef(new THREE.Vector3(0, 14, 30));
  const defaultTarget = useRef(new THREE.Vector3(0, 0, 0));

  const desiredCameraPos = useRef<THREE.Vector3>(defaultCameraPos.current.clone());
  const desiredTarget = useRef<THREE.Vector3>(defaultTarget.current.clone());
  const isTransitioning = useRef<boolean>(false);

  useEffect(() => {
    if (isResetting) {
      desiredCameraPos.current.copy(defaultCameraPos.current);
      desiredTarget.current.copy(defaultTarget.current);
      isTransitioning.current = true;
    } else if (targetPosition) {
      const targetVec = new THREE.Vector3(...targetPosition);
      
      // When the right inspector drawer is open, shift the focus center slightly rightward in world coords,
      // which shifts the viewed planets leftward on screen, completely preventing overlap with the drawer!
      const targetOffset = isDrawerOpen ? new THREE.Vector3(2.5, 0, 0) : new THREE.Vector3(0, 0, 0);
      desiredTarget.current.copy(targetVec.clone().add(targetOffset));

      // Position camera offset from target to frame it nicely with ample breathing room
      const offset = targetVec.clone().normalize().multiplyScalar(15.0);
      offset.y += 5.5;
      if (offset.length() < 12) {
        offset.set(0, 7.5, 15);
      }
      desiredCameraPos.current.copy(targetVec.clone().add(offset).add(targetOffset));
      isTransitioning.current = true;
    }
  }, [targetPosition, isResetting, isDrawerOpen]);

  useFrame((_, delta) => {
    if (!isTransitioning.current) return;

    const lerpFactor = Math.min(delta * 3.5, 0.15);

    camera.position.lerp(desiredCameraPos.current, lerpFactor);

    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, lerpFactor);
      controlsRef.current.update();
    }

    // Check if close enough to finish transition
    const cameraDist = camera.position.distanceTo(desiredCameraPos.current);
    const targetDist = controlsRef.current
      ? controlsRef.current.target.distanceTo(desiredTarget.current)
      : 0;

    if (cameraDist < 0.15 && targetDist < 0.15) {
      isTransitioning.current = false;
      if (isResetting) {
        onResetComplete();
      }
    }
  });

  return null;
};
