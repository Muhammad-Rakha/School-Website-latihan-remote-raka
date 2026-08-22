"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

import type { Poster } from "@/data/types";
import { GradientBackdrop } from "./GradientBackdrop";
import { PosterPlane } from "./PosterPlane";

interface PosterSceneProps {
  posters: Poster[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

function CarouselGroup({ posters, activeIndex, onSelect }: PosterSceneProps) {
  return (
    <group>
      {posters.map((poster, index) => (
        <PosterPlane
          key={poster.id}
          poster={poster}
          index={index}
          activeIndex={activeIndex}
          total={posters.length}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

function SceneParallax({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const targetRotY = state.pointer.x * 0.12;
    const targetRotX = -state.pointer.y * 0.05;
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 0.05);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 0.05);
  });

  return <group ref={groupRef}>{children}</group>;
}

export function PosterScene({ posters, activeIndex, onSelect }: PosterSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#061c30"]} />
      <GradientBackdrop />

      <Sparkles
        count={55}
        scale={[10, 6, 5]}
        size={3}
        speed={0.3}
        color="#4c9a5a"
        opacity={0.6}
      />
      <Sparkles
        count={22}
        scale={[10, 6, 5]}
        size={2.5}
        speed={0.22}
        color="#f5a623"
        opacity={0.45}
      />

      <SceneParallax>
        <CarouselGroup posters={posters} activeIndex={activeIndex} onSelect={onSelect} />
      </SceneParallax>
    </Canvas>
  );
}