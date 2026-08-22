"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform vec3 uColorD;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;

    vec2 p1 = vec2(0.32 + 0.16 * sin(uTime * 0.22), 0.62 + 0.13 * cos(uTime * 0.18));
    vec2 p2 = vec2(0.72 + 0.18 * cos(uTime * 0.16), 0.32 + 0.15 * sin(uTime * 0.27));
    vec2 p3 = vec2(0.5 + 0.22 * sin(uTime * 0.11 + 2.0), 0.78 + 0.1 * cos(uTime * 0.2 + 1.0));

    float d1 = distance(uv, p1);
    float d2 = distance(uv, p2);
    float d3 = distance(uv, p3);

    float g1 = smoothstep(0.62, 0.0, d1);
    float g2 = smoothstep(0.56, 0.0, d2);
    float g3 = smoothstep(0.5, 0.0, d3);

    vec3 color = uColorA;
    color = mix(color, uColorB, g1);
    color = mix(color, uColorC, g2 * 0.75);
    color = mix(color, uColorD, g3 * 0.45);

    float vignette = smoothstep(0.95, 0.25, distance(uv, vec2(0.5)));
    color *= mix(0.5, 1.0, vignette);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function GradientBackdrop() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, 0, -6]} scale={[30, 18, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthWrite={false}
        uniforms={{
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color("#0b3d66") },
          uColorB: { value: new THREE.Color("#3b9ae1") },
          uColorC: { value: new THREE.Color("#4c9a5a") },
          uColorD: { value: new THREE.Color("#f5a623") },
        }}
      />
    </mesh>
  );
}