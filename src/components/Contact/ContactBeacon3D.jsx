import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function TransmissionBeacon() {
  const crystalRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 0.6;
      crystalRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.4;
      ringRef.current.rotation.y -= delta * 0.3;
    }
  });

  return (
    <group>
      {/* Central Holographic Transmitter Crystal */}
      <mesh ref={crystalRef}>
        <octahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          color="#070B14"
          emissive="#42E8D8"
          emissiveIntensity={1.4}
          wireframe
        />
      </mesh>

      {/* Inner Glowing Light Core */}
      <mesh>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial
          color="#B7A4FF"
          emissive="#B7A4FF"
          emissiveIntensity={2.0}
        />
      </mesh>

      {/* Orbiting Quantum Wave Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.5, 0.02, 16, 60]} />
        <meshStandardMaterial
          color="#8AF7EF"
          emissive="#8AF7EF"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Signal Wave Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.015, 16, 60]} />
        <meshStandardMaterial
          color="#42E8D8"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
}

export const ContactBeacon3D = () => {
  return (
    <div className="w-full h-56 sm:h-72">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[2, 3, 2]} intensity={2.5} color="#42E8D8" />
        <pointLight position={[-2, -2, 2]} intensity={2.0} color="#B7A4FF" />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
          <TransmissionBeacon />
        </Float>
      </Canvas>
    </div>
  );
};
