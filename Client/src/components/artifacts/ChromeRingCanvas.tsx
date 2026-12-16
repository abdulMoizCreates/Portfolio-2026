"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type * as THREE from "three";

function RingMesh() {
  const mesh = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (!mesh.current) return;

    const targetY = 0.22 + pointer.current.x * 0.5;
    const targetX = 0.5 - pointer.current.y * 0.24;

    mesh.current.rotation.y += (targetY - mesh.current.rotation.y) * 0.045;
    mesh.current.rotation.x += (targetX - mesh.current.rotation.x) * 0.045;
    mesh.current.rotation.z += delta * 0.015;
    mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.055;
  });

  return (
    <mesh ref={mesh} rotation={[0.5, 0.22, 0.12]}>
      <torusGeometry args={[1.08, 0.38, 64, 160]} />
      <meshStandardMaterial
        color="#d9d2c8"
        metalness={1}
        roughness={0.16}
        envMapIntensity={1.85}
      />
    </mesh>
  );
}

export default function ChromeRingCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.1], fov: 33 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} />
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          color="#fff7ea"
          intensity={5}
          position={[0, 3.4, 2.2]}
          scale={[6, 2.2, 1]}
        />
        <Lightformer
          form="rect"
          color="#d6c6b4"
          intensity={3}
          position={[-3.4, 0.2, 2.2]}
          scale={[2.2, 4.4, 1]}
        />
        <Lightformer
          form="ring"
          color="#8c7d6f"
          intensity={3.6}
          position={[3.2, -0.8, 2.4]}
          scale={2.1}
        />
        <Lightformer
          form="rect"
          color="#ffffff"
          intensity={2.2}
          position={[0, -3.2, 1.4]}
          scale={[6, 1.1, 1]}
        />
      </Environment>
      <RingMesh />
    </Canvas>
  );
}
