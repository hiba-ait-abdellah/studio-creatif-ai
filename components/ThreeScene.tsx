"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stage, Center } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

interface ModelProps {
  modelType: "bottle" | "jar";
  labelUrl?: string;
  paletteColors?: Array<{ hex: string }>;
}

function ModelFallback({ modelType, paletteColors }: { modelType: "bottle" | "jar"; paletteColors?: Array<{ hex: string }> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const color = paletteColors?.[0]?.hex || "#F97316";

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5; // Auto-rotation
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      {modelType === "bottle" ? (
        // Standard Bottle cylinder approximation
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
      ) : (
        // Standard Jar wider cylinder approximation
        <cylinderGeometry args={[0.8, 0.8, 1.4, 32]} />
      )}
      <meshStandardMaterial
        color={color}
        roughness={0.1}
        metalness={0.1}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

export default function ThreeScene({ modelType, labelUrl, paletteColors }: ModelProps) {
  return (
    <div className="w-full h-full relative" style={{ minHeight: "350px" }}>
      <Canvas shadows camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <directionalLight position={[-5, 5, -5]} intensity={0.5} />
        <Suspense fallback={null}>
          <Stage environment="studio" intensity={0.6}>
            <Center>
              <ModelFallback modelType={modelType} paletteColors={paletteColors} />
            </Center>
          </Stage>
        </Suspense>
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={2}
          maxDistance={10}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}
