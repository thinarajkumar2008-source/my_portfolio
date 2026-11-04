import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Box, Torus, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Particle Field
function ParticleField({ count = 280 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color('#42E8D8');
    const purple = new THREE.Color('#B7A4FF');
    const white = new THREE.Color('#FFFFFF');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 16;
      pos[i3 + 1] = (Math.random() - 0.5) * 12;
      pos[i3 + 2] = (Math.random() - 0.5) * 12;

      // Color distribution
      const rand = Math.random();
      const chosenColor = rand > 0.6 ? cyan : rand > 0.3 ? purple : white;
      col[i3] = chosenColor.r;
      col[i3 + 1] = chosenColor.g;
      col[i3 + 2] = chosenColor.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.065}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

// 3D Developer Workspace Model (Procedural High-Tech Computer Setup)
function FuturisticWorkspace() {
  const groupRef = useRef();
  const screenRef = useRef();
  const ringsRef = useRef();
  const coreRef = useRef();

  useFrame((state, delta) => {
    // Smooth mouse parallax lerp
    const targetX = state.pointer.x * 0.45;
    const targetY = -state.pointer.y * 0.25;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetY,
        0.05
      );
    }

    // Screen pulse
    if (screenRef.current) {
      screenRef.current.material.emissiveIntensity =
        0.7 + Math.sin(state.clock.elapsedTime * 2.5) * 0.25;
    }

    // Floating rings rotation
    if (ringsRef.current) {
      ringsRef.current.rotation.z += delta * 0.4;
      ringsRef.current.rotation.x += delta * 0.2;
    }

    // Quantum core rotation
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.8;
      coreRef.current.rotation.x -= delta * 0.4;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* --- Monitor Screen Chassis --- */}
      {/* Outer Bezel */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[3.4, 2.1, 0.12]} />
        <meshStandardMaterial
          color="#0D1424"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Screen Display Panel */}
      <mesh ref={screenRef} position={[0, 0.4, 0.07]}>
        <planeGeometry args={[3.2, 1.9]} />
        <meshStandardMaterial
          color="#070B14"
          emissive="#42E8D8"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Futuristic Code/Matrix Visual Bar on Screen */}
      <mesh position={[0, 0.4, 0.08]}>
        <planeGeometry args={[2.8, 1.5]} />
        <meshBasicMaterial
          color="#42E8D8"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Screen Stand Arm */}
      <mesh position={[0, -0.75, -0.15]}>
        <cylinderGeometry args={[0.07, 0.09, 0.8, 16]} />
        <meshStandardMaterial color="#162544" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Stand Base */}
      <mesh position={[0, -1.15, 0.05]}>
        <cylinderGeometry args={[0.55, 0.6, 0.06, 32]} />
        <meshStandardMaterial
          color="#0D1424"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Floating Mechanical Keyboard */}
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.2}>
        <group position={[0, -1.05, 0.85]} rotation={[-0.25, 0, 0]}>
          <mesh>
            <boxGeometry args={[2.2, 0.08, 0.9]} />
            <meshStandardMaterial
              color="#0D1424"
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
          {/* Keybed Glow */}
          <mesh position={[0, 0.045, 0]}>
            <planeGeometry args={[2.0, 0.75]} />
            <meshStandardMaterial
              color="#070B14"
              emissive="#B7A4FF"
              emissiveIntensity={0.5}
            />
          </mesh>
        </group>
      </Float>

      {/* Futuristic Tower / Quantum Workstation Cube */}
      <group position={[2.2, -0.2, -0.4]} rotation={[0, -0.4, 0]}>
        {/* Transparent Chassis */}
        <mesh>
          <boxGeometry args={[0.8, 1.8, 1.3]} />
          <meshStandardMaterial
            color="#070B14"
            transparent
            opacity={0.65}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
        {/* Chassis Glowing Edges */}
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(0.8, 1.8, 1.3)]} />
          <lineBasicMaterial color="#42E8D8" transparent opacity={0.6} />
        </lineSegments>

        {/* Quantum Energy Core (Rotating inside tower) */}
        <mesh ref={coreRef} position={[0, 0.1, 0]}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#42E8D8"
            emissive="#42E8D8"
            emissiveIntensity={1.8}
            wireframe
          />
        </mesh>
      </group>

      {/* Floating Holographic Gyroscopic Rings */}
      <group ref={ringsRef} position={[-2.1, 0.6, 0.2]}>
        <mesh>
          <torusGeometry args={[0.55, 0.02, 16, 60]} />
          <meshStandardMaterial
            color="#42E8D8"
            emissive="#42E8D8"
            emissiveIntensity={1.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.015, 16, 50]} />
          <meshStandardMaterial
            color="#B7A4FF"
            emissive="#B7A4FF"
            emissiveIntensity={1.4}
          />
        </mesh>
        {/* Floating Center Crystal */}
        <mesh>
          <icosahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#8AF7EF"
            emissiveIntensity={1.5}
            wireframe
          />
        </mesh>
      </group>

      {/* Floating Geometric Structure (Right floating prism) */}
      <Float speed={3} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh position={[2.4, 1.2, 0.5]}>
          <dodecahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial
            color="#B7A4FF"
            emissive="#B7A4FF"
            emissiveIntensity={0.8}
            wireframe
          />
        </mesh>
      </Float>

      {/* Floating Geometric Structure (Left bottom octahedron) */}
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh position={[-2.3, -0.8, 0.8]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color="#42E8D8"
            emissive="#42E8D8"
            emissiveIntensity={0.9}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

export const DeveloperWorkspace3D = () => {
  return (
    <div className="w-full h-full min-h-[460px] sm:min-h-[580px] lg:min-h-[660px]">
      <Canvas
        camera={{ position: [0, 0.2, 5.2], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <ambientLight intensity={0.4} />
        
        {/* Screen Glow Lights */}
        <pointLight position={[0, 0.4, 1.2]} intensity={2.2} color="#42E8D8" distance={5} />
        <pointLight position={[2.2, 0, 0.8]} intensity={1.8} color="#8AF7EF" distance={4} />
        <pointLight position={[-2, 0.5, 0.5]} intensity={1.8} color="#B7A4FF" distance={4} />
        <directionalLight position={[3, 5, 4]} intensity={0.8} color="#FFFFFF" />

        {/* 3D Scene Components */}
        <FuturisticWorkspace />
        <ParticleField count={220} />
      </Canvas>
    </div>
  );
};
