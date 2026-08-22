"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

import type { Poster } from "@/data/types";
import { createPosterTexture } from "./PosterTexture";

interface PosterPlaneProps {
  poster: Poster;
  index: number;
  activeIndex: number;
  total: number;
  onSelect: (index: number) => void;
}

const RADIUS = 4.2;
const PLANE_WIDTH = 2.5;
const PLANE_HEIGHT = PLANE_WIDTH * (4 / 3);
const LERP = 0.08;

export function PosterPlane({
  poster,
  index,
  activeIndex,
  total,
  onSelect,
}: PosterPlaneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const texture = useMemo(() => createPosterTexture(poster, index), [poster, index]);

  const isActive = index === activeIndex;

  useFrame((state) => {
    const group = groupRef.current;
    const mesh = meshRef.current;
    const material = materialRef.current;
    if (!group || !mesh || !material) return;

    let diff = index - activeIndex;
    const half = total / 2;
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;

    const angle = (diff / total) * Math.PI * 2;
    const targetX = Math.sin(angle) * RADIUS;
    const targetZ = Math.cos(angle) * RADIUS - RADIUS;
    const targetScale = isActive ? 1 : 0.6;
    const targetOpacity = isActive ? 1 : 0.35;
    const targetGroupRotY = -angle * 0.9;

    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, LERP);
    group.position.z = THREE.MathUtils.lerp(group.position.z, targetZ, LERP);
    group.position.y = Math.sin(state.clock.elapsedTime * 0.6 + index * 1.3) * 0.08;
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetGroupRotY, LERP);

    const scale = THREE.MathUtils.lerp(group.scale.x || targetScale, targetScale, LERP);
    group.scale.setScalar(scale);

    material.opacity = THREE.MathUtils.lerp(material.opacity, targetOpacity, LERP);

    // mouse-reactive parallax tilt, strongest on the active poster
    const tiltStrength = isActive ? 1 : 0.15;
    const targetTiltX = -state.pointer.y * 0.28 * tiltStrength;
    const targetTiltY = state.pointer.x * 0.32 * tiltStrength;
    // mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, targetTiltX, 0.06);
    // mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetTiltY, 0.06);
  });

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(index);
  }

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <planeGeometry args={[PLANE_WIDTH, PLANE_HEIGHT]} />
        <meshBasicMaterial
          ref={materialRef}
          map={texture}
          transparent
          opacity={0.6}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* soft backing card for depth */}
      <mesh position={[0, 0, -0.03]}>
        <planeGeometry args={[PLANE_WIDTH + 0.14, PLANE_HEIGHT + 0.14]} />
        <meshBasicMaterial color="#061c30" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}