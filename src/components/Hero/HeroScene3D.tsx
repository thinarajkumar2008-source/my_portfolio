import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface HeroScene3DProps {
  mouseOffset: { x: number; y: number };
  reducedMotion: boolean;
}

const OrbitalStage: React.FC<HeroScene3DProps> = ({ mouseOffset, reducedMotion }) => {
  const stageRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const prismGroupRef = useRef<THREE.Group>(null);

  const trailGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.4, -1.6, -1.4),
      new THREE.Vector3(-0.8, 0.2, 0.4),
      new THREE.Vector3(1.6, 1.5, -0.8),
      new THREE.Vector3(3.1, 0.4, 0.2),
      new THREE.Vector3(1.9, -1.5, -1.1),
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.012, 8, false);
  }, []);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    if (stageRef.current) {
      const targetX = mouseOffset.x * 0.22;
      const targetY = -mouseOffset.y * 0.16;
      stageRef.current.rotation.y = THREE.MathUtils.lerp(
        stageRef.current.rotation.y,
        targetX,
        0.04
      );
      stageRef.current.rotation.x = THREE.MathUtils.lerp(
        stageRef.current.rotation.x,
        targetY,
        0.04
      );
    }

    if (!reducedMotion) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z += delta * 0.12;
        outerRingRef.current.rotation.x = Math.sin(elapsed * 0.28) * 0.16 + 0.35;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.z -= delta * 0.18;
        innerRingRef.current.rotation.y = Math.cos(elapsed * 0.32) * 0.22 - 0.3;
      }
      if (prismGroupRef.current) {
        prismGroupRef.current.rotation.y += delta * 0.1;
      }
    }
  });

  return (
    <group ref={stageRef}>
      {/* Subtle Metallic-Gold Circular 3D Rings strictly behind the portrait */}
      <group position={[1.85, 0.05, -1.5]}>
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.25, 0.018, 16, 128]} />
          <meshStandardMaterial
            color="#C9A24D"
            emissive="#C9A24D"
            emissiveIntensity={0.7}
            roughness={0.28}
            metalness={0.92}
          />
        </mesh>

        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.68, 0.012, 16, 108]} />
          <meshStandardMaterial
            color="#C9A24D"
            emissive="#C9A24D"
            emissiveIntensity={0.85}
            roughness={0.24}
            metalness={0.9}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.6, -0.35, 0]}>
          <torusGeometry args={[2.65, 0.008, 12, 128]} />
          <meshBasicMaterial color="#17324A" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Subtle Steel-Navy & Metallic-Gold Geometric Structures */}
      <group ref={prismGroupRef}>
        <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.5} floatIntensity={0.65}>
          <mesh position={[-2.9, 1.5, -2.1]}>
            <icosahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color="#17324A"
              roughness={0.25}
              metalness={0.75}
              wireframe
              transparent
              opacity={0.65}
            />
          </mesh>
        </Float>

        <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={0.6} floatIntensity={0.7}>
          <mesh position={[3.8, 1.8, -2.1]}>
            <octahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial
              color="#C9A24D"
              emissive="#C9A24D"
              emissiveIntensity={0.25}
              metalness={0.88}
              roughness={0.26}
              transparent
              opacity={0.8}
            />
          </mesh>
        </Float>
      </group>

      {/* Subtle gold arc behind scene */}
      <mesh geometry={trailGeometry} position={[0.7, 0.1, -2.5]}>
        <meshBasicMaterial color="#C9A24D" transparent opacity={0.16} />
      </mesh>

      {/* Refined floating particles */}
      <Sparkles
        count={reducedMotion ? 22 : 52}
        scale={[10, 6, 5]}
        size={1.4}
        speed={reducedMotion ? 0 : 0.25}
        opacity={0.45}
        color="#C9A24D"
      />
      <Sparkles
        count={reducedMotion ? 14 : 36}
        scale={[9, 6, 4]}
        size={1.3}
        speed={reducedMotion ? 0 : 0.2}
        opacity={0.35}
        color="#FFFFFF"
      />
    </group>
  );
};

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ mouseOffset, reducedMotion }) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.65} color="#17324A" />
        <directionalLight position={[4, 5, 4]} intensity={1.1} color="#FFFFFF" />
        <pointLight position={[-4, -2, 3]} intensity={0.95} color="#C9A24D" />
        <pointLight position={[2.2, 1.5, 2]} intensity={1.05} color="#C9A24D" />
        <OrbitalStage mouseOffset={mouseOffset} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
};
