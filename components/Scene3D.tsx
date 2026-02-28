"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} scale={2.5}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        color="#6366f1"
        metalness={0.8}
        roughness={0.2}
        emissive="#6366f1"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function FloatingShapes() {
  const shapes = Array.from({ length: 5 }, (_, i) => ({
    key: i,
    position: [
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
    ] as [number, number, number],
    color: `hsl(${200 + i * 20}, 70%, 60%)`,
  }));

  return (
    <>
      {shapes.map((shape) => (
        <FloatingShape
          key={shape.key}
          position={shape.position}
          color={shape.color}
        />
      ))}
    </>
  );
}

function FloatingShape({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[0.3, 0.1, 16, 100]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function OrbitControls() {
  const controlsRef = useRef<any>(null);

  useFrame(({ camera, gl }) => {
    if (controlsRef.current) {
      const time = Date.now() * 0.0005;
      camera.position.x = Math.cos(time) * 5;
      camera.position.z = Math.sin(time) * 5;
      camera.lookAt(0, 0, 0);
    }
  });

  return null;
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        <AnimatedSphere />
        <FloatingShapes />
        <OrbitControls />
      </Canvas>
    </div>
  );
}
