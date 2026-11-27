import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface AboutCanvas3DProps {
  reducedMotion: boolean;
}

const GeometricCore: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x += delta * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.25;
    }
  });

  return (
    <group>
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.3} floatIntensity={0.55}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#FFFFFF"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>
        <mesh scale={0.62}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#C9A24D"
            emissive="#C9A24D"
            emissiveIntensity={0.25}
            metalness={0.88}
            roughness={0.26}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[1.75, 0.015, 16, 96]} />
        <meshStandardMaterial
          color="#C9A24D"
          emissive="#C9A24D"
          emissiveIntensity={0.7}
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
};

export const AboutCanvas3D: React.FC<AboutCanvas3DProps> = ({ reducedMotion }) => {
  return (
    <div className="h-[220px] w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.4], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} color="#17324A" />
        <pointLight position={[3, 3, 3]} intensity={1.1} color="#FFFFFF" />
        <pointLight position={[-3, -2, 2]} intensity={1.1} color="#C9A24D" />
        <GeometricCore reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
};
