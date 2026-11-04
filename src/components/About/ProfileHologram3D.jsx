import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function HologramOrb() {
  const meshRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.x += delta * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.5;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x += delta * 0.3;
      ring2Ref.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group>
      {/* Central Core Hologram Node */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial
          color="#070B14"
          emissive="#42E8D8"
          emissiveIntensity={1.2}
          wireframe
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh>
        <sphereGeometry args={[0.6, 24, 24]} />
        <meshStandardMaterial
          color="#B7A4FF"
          emissive="#B7A4FF"
          emissiveIntensity={1.8}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Orbiting Ring 1 */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.7, 0.02, 16, 64]} />
        <meshStandardMaterial
          color="#42E8D8"
          emissive="#42E8D8"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Orbiting Ring 2 */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.9, 0.02, 16, 64]} />
        <meshStandardMaterial
          color="#B7A4FF"
          emissive="#B7A4FF"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

export const ProfileHologram3D = () => {
  return (
    <div className="w-full h-48 sm:h-56">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[2, 2, 2]} intensity={2} color="#42E8D8" />
        <pointLight position={[-2, -2, 2]} intensity={2} color="#B7A4FF" />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <HologramOrb />
        </Float>
      </Canvas>
    </div>
  );
};
