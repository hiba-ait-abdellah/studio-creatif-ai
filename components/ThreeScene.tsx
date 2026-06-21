// "use client";

// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls, Stage, Center } from "@react-three/drei";
// import { useRef, Suspense } from "react";
// import * as THREE from "three";

// interface ModelProps {
//   modelType: "bottle" | "jar";
//   labelUrl?: string;
//   paletteColors?: Array<{ hex: string }>;
// }

// function ModelFallback({ modelType, paletteColors }: { modelType: "bottle" | "jar"; paletteColors?: Array<{ hex: string }> }) {
//   const meshRef = useRef<THREE.Mesh>(null);
//   const color = paletteColors?.[0]?.hex || "#F97316";

//   useFrame((state, delta) => {
//     if (meshRef.current) {
//       meshRef.current.rotation.y += delta * 0.5; // Auto-rotation
//     }
//   });

//   return (
//     <mesh ref={meshRef} castShadow receiveShadow>
//       {modelType === "bottle" ? (
//         // Standard Bottle cylinder approximation
//         <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
//       ) : (
//         // Standard Jar wider cylinder approximation
//         <cylinderGeometry args={[0.8, 0.8, 1.4, 32]} />
//       )}
//       <meshStandardMaterial
//         color={color}
//         roughness={0.1}
//         metalness={0.1}
//         transparent
//         opacity={0.9}
//       />
//     </mesh>
//   );
// }

// export default function ThreeScene({ modelType, labelUrl, paletteColors }: ModelProps) {
//   return (
//     <div className="w-full h-full relative" style={{ minHeight: "350px" }}>
//       <Canvas shadows camera={{ position: [0, 0, 4], fov: 45 }}>
//         <ambientLight intensity={0.7} />
//         <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
//         <directionalLight position={[-5, 5, -5]} intensity={0.5} />
//         <Suspense fallback={null}>
//           <Stage environment="studio" intensity={0.6}>
//             <Center>
//               <ModelFallback modelType={modelType} paletteColors={paletteColors} />
//             </Center>
//           </Stage>
//         </Suspense>
//         <OrbitControls
//           enableZoom={true}
//           enablePan={false}
//           minDistance={2}
//           maxDistance={10}
//           autoRotate={false}
//         />
//       </Canvas>
//     </div>
//   );
// }


"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

interface ModelProps {
  modelType: "bottle" | "jar";
  labelUrl?: string;
  paletteColors?: Array<{ hex: string }>;
}

// ─── Bottle with texture ──────────────────────────────────────────────────────
function BottleWithTexture({ labelUrl, primaryColor, secondaryColor }: {
  labelUrl: string; primaryColor: string; secondaryColor: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const capRef = useRef<THREE.Mesh>(null);
  const texture = useTexture(labelUrl);

  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.4;
    if (capRef.current) capRef.current.rotation.y += delta * 0.4;
  });

  return (
    <group>
      <mesh ref={meshRef} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.42, 2.2, 64]} />
        <meshStandardMaterial map={texture} color="#ffffff" roughness={0.08} metalness={0.15} transparent opacity={0.92} />
      </mesh>
      <mesh castShadow position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.18, 0.32, 0.35, 32]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.1} metalness={0.2} />
      </mesh>
      <mesh ref={capRef} castShadow position={[0, 1.62, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.22, 32]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.2} metalness={0.5} />
      </mesh>
      <mesh castShadow position={[0, -1.15, 0]}>
        <cylinderGeometry args={[0.42, 0.4, 0.08, 32]} />
        <meshStandardMaterial color={primaryColor} roughness={0.3} metalness={0.1} />
      </mesh>
    </group>
  );
}

// ─── Bottle without texture ───────────────────────────────────────────────────
function BottlePlain({ primaryColor, secondaryColor }: { primaryColor: string; secondaryColor: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const capRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.4;
    if (capRef.current) capRef.current.rotation.y += delta * 0.4;
  });

  return (
    <group>
      <mesh ref={meshRef} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.42, 2.2, 64]} />
        <meshStandardMaterial color={primaryColor} roughness={0.08} metalness={0.15} transparent opacity={0.92} />
      </mesh>
      <mesh castShadow position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.18, 0.32, 0.35, 32]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.1} metalness={0.2} />
      </mesh>
      <mesh ref={capRef} castShadow position={[0, 1.62, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.22, 32]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.2} metalness={0.5} />
      </mesh>
      <mesh castShadow position={[0, -1.15, 0]}>
        <cylinderGeometry args={[0.42, 0.4, 0.08, 32]} />
        <meshStandardMaterial color={primaryColor} roughness={0.3} metalness={0.1} />
      </mesh>
    </group>
  );
}

// ─── Jar with texture ────────────────────────────────────────────────────────
function JarWithTexture({ labelUrl, primaryColor, secondaryColor }: {
  labelUrl: string; primaryColor: string; secondaryColor: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const capRef = useRef<THREE.Mesh>(null);
  const texture = useTexture(labelUrl);

  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.4;
    if (capRef.current) capRef.current.rotation.y += delta * 0.4;
  });

  return (
    <group>
      <mesh ref={meshRef} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.65, 1.2, 64]} />
        <meshStandardMaterial map={texture} color="#ffffff" roughness={0.08} metalness={0.1} transparent opacity={0.92} />
      </mesh>
      <mesh ref={capRef} castShadow position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.76, 0.76, 0.22, 64]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.15} metalness={0.4} />
      </mesh>
      <mesh castShadow position={[0, 0.84, 0]}>
        <cylinderGeometry args={[0.76, 0.76, 0.02, 64]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.1} metalness={0.6} />
      </mesh>
      <mesh castShadow position={[0, -0.65, 0]}>
        <cylinderGeometry args={[0.65, 0.62, 0.08, 32]} />
        <meshStandardMaterial color={primaryColor} roughness={0.3} metalness={0.1} />
      </mesh>
    </group>
  );
}

// ─── Jar without texture ─────────────────────────────────────────────────────
function JarPlain({ primaryColor, secondaryColor }: { primaryColor: string; secondaryColor: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const capRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.4;
    if (capRef.current) capRef.current.rotation.y += delta * 0.4;
  });

  return (
    <group>
      <mesh ref={meshRef} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.65, 1.2, 64]} />
        <meshStandardMaterial color={primaryColor} roughness={0.08} metalness={0.1} transparent opacity={0.92} />
      </mesh>
      <mesh ref={capRef} castShadow position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.76, 0.76, 0.22, 64]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.15} metalness={0.4} />
      </mesh>
      <mesh castShadow position={[0, 0.84, 0]}>
        <cylinderGeometry args={[0.76, 0.76, 0.02, 64]} />
        <meshStandardMaterial color={secondaryColor} roughness={0.1} metalness={0.6} />
      </mesh>
      <mesh castShadow position={[0, -0.65, 0]}>
        <cylinderGeometry args={[0.65, 0.62, 0.08, 32]} />
        <meshStandardMaterial color={primaryColor} roughness={0.3} metalness={0.1} />
      </mesh>
    </group>
  );
}

// ─── Scene router ─────────────────────────────────────────────────────────────
function SceneContent({ modelType, labelUrl, primaryColor, secondaryColor }: {
  modelType: "bottle" | "jar"; labelUrl?: string; primaryColor: string; secondaryColor: string;
}) {
  if (modelType === "bottle") {
    if (labelUrl) {
      return <BottleWithTexture labelUrl={labelUrl} primaryColor={primaryColor} secondaryColor={secondaryColor} />;
    }
    return <BottlePlain primaryColor={primaryColor} secondaryColor={secondaryColor} />;
  }
  if (labelUrl) {
    return <JarWithTexture labelUrl={labelUrl} primaryColor={primaryColor} secondaryColor={secondaryColor} />;
  }
  return <JarPlain primaryColor={primaryColor} secondaryColor={secondaryColor} />;
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function ThreeScene({ modelType, labelUrl, paletteColors }: ModelProps) {
  const primaryColor = paletteColors?.[0]?.hex || "#F97316";
  const secondaryColor = paletteColors?.[1]?.hex || "#D4A017";

  return (
    <div className="w-full relative rounded-2xl overflow-hidden" style={{ minHeight: "420px", background: "transparent" }}>
      <Canvas
        shadows
        camera={{ position: [0, 1, 4.5], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 6, 3]} intensity={1.4} color="#FFF5E0" castShadow />
        <pointLight position={[-3, -2, 2]} intensity={0.5} color="#F97316" />
        <pointLight position={[3, -2, -2]} intensity={0.3} color="#D4A017" />

        <Suspense fallback={null}>
          <SceneContent
            modelType={modelType}
            labelUrl={labelUrl}
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.8}
          autoRotate={false}
        />
      </Canvas>

      {/* Live badge */}
      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider"
        style={{ background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.3)", color: "#F97316" }}>
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
        3D Live
      </div>
    </div>
  );
}