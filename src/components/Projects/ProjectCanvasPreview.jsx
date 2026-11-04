import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Box, Torus, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

// 1. SMARTKART 3D Scene: Barcode Scanner & Holographic Cart
function SmartkartScene() {
  const groupRef = useRef();
  const laserRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5;
    }
    if (laserRef.current) {
      laserRef.current.position.y = Math.sin(state.clock.elapsedTime * 3) * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer Wireframe Shopping Pod */}
      <mesh>
        <boxGeometry args={[1.5, 1.1, 1.2]} />
        <meshStandardMaterial color="#42E8D8" wireframe />
      </mesh>
      {/* Interior Item Blocks */}
      <mesh position={[-0.3, -0.1, 0]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color="#8AF7EF" emissive="#8AF7EF" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0.3, -0.05, 0.2]}>
        <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
        <meshStandardMaterial color="#B7A4FF" emissive="#B7A4FF" emissiveIntensity={0.6} />
      </mesh>
      {/* Dynamic Red / Cyan Laser Scanner Plane */}
      <mesh ref={laserRef} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.4, 1.1]} />
        <meshBasicMaterial color="#42E8D8" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// 2. ARTIVA ECART 3D Scene: Floating Holographic Art Frames & Gem
function ArtivaScene() {
  const groupRef = useRef();
  const gemRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.4;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.2;
    }
    if (gemRef.current) {
      gemRef.current.rotation.y += delta * 0.8;
      gemRef.current.rotation.z += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer Floating Canvas Frame */}
      <mesh>
        <torusGeometry args={[1.0, 0.05, 16, 4]} />
        <meshStandardMaterial color="#B7A4FF" emissive="#B7A4FF" emissiveIntensity={0.8} />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[0.8, 0.04, 16, 4]} />
        <meshStandardMaterial color="#42E8D8" wireframe />
      </mesh>
      {/* Central Rotating Creative Gem */}
      <mesh ref={gemRef}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#B7A4FF"
          emissiveIntensity={1.2}
          wireframe
        />
      </mesh>
    </group>
  );
}

// 3. TRAVELMIND AI 3D Scene: Interactive Globe with Flight Path Ring
function TravelmindScene() {
  const globeRef = useRef();
  const flightRingRef = useRef();

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.45;
    }
    if (flightRingRef.current) {
      flightRingRef.current.rotation.z -= delta * 0.7;
      flightRingRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group>
      {/* Globe Wireframe Core */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[0.9, 18, 18]} />
        <meshStandardMaterial
          color="#070B14"
          emissive="#42E8D8"
          emissiveIntensity={0.9}
          wireframe
        />
      </mesh>
      {/* Inner Atmosphere Core */}
      <mesh>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshStandardMaterial color="#0D1424" roughness={0.5} />
      </mesh>
      {/* Flight Orbit Trajectory Ring */}
      <mesh ref={flightRingRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.25, 0.02, 16, 64]} />
        <meshStandardMaterial color="#8AF7EF" emissive="#8AF7EF" emissiveIntensity={1.6} />
      </mesh>
      {/* Destination Beacon Node */}
      <mesh position={[0.6, 0.6, 0.5]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshBasicMaterial color="#B7A4FF" />
      </mesh>
    </group>
  );
}

// 4. FLOODWISE AI 3D Scene: Hydraulic Wave & Dam Inundation Contour
function FloodwiseScene() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime * 2.5;
      meshRef.current.rotation.z += 0.005;
      const pos = meshRef.current.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const u = pos.getX(i);
        const v = pos.getY(i);
        const z = Math.sin(u * 3 + time) * 0.15 + Math.cos(v * 3 + time) * 0.15;
        pos.setZ(i, z);
      }
      pos.needsUpdate = true;
    }
  });

  return (
    <group rotation={[-Math.PI / 3, 0, 0]}>
      {/* Dynamic Water Plane */}
      <mesh ref={meshRef}>
        <planeGeometry args={[2.0, 2.0, 16, 16]} />
        <meshStandardMaterial
          color="#00A3FF"
          emissive="#38BDF8"
          emissiveIntensity={1.0}
          wireframe
        />
      </mesh>
      {/* Dam Barrier Wireframe */}
      <mesh position={[0, 0.8, 0.2]}>
        <boxGeometry args={[1.8, 0.15, 0.4]} />
        <meshStandardMaterial color="#FFFFFF" wireframe />
      </mesh>
    </group>
  );
}

// 5. PEERLAND 3D Scene: Interlocking Sharing Cubes
function PeerlandScene() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Book / Resource Slab */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.0, 1.3, 0.25]} />
        <meshStandardMaterial color="#F472B6" emissive="#F472B6" emissiveIntensity={0.7} />
      </mesh>
      {/* Peer Sharing Satellite Cube 1 */}
      <mesh position={[-0.8, 0.5, 0.4]}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshStandardMaterial color="#42E8D8" wireframe />
      </mesh>
      {/* Peer Sharing Satellite Cube 2 */}
      <mesh position={[0.8, -0.4, -0.3]}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshStandardMaterial color="#B7A4FF" wireframe />
      </mesh>
      {/* Connectivity Torus Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.015, 16, 48]} />
        <meshStandardMaterial color="#F472B6" wireframe />
      </mesh>
    </group>
  );
}

// 6. STUDENT EVALUATION SYSTEM 3D Scene: Database Cylinders & Analytics Pillars
function EvalSystemScene() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* Database Cylinder Tier 1 */}
      <mesh position={[-0.5, -0.3, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 24]} />
        <meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={0.6} />
      </mesh>
      {/* Database Cylinder Tier 2 */}
      <mesh position={[-0.5, 0.1, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 24]} />
        <meshStandardMaterial color="#FBBF24" wireframe />
      </mesh>
      {/* GPA Bar Chart Columns */}
      <mesh position={[0.3, -0.1, 0.2]}>
        <boxGeometry args={[0.22, 0.7, 0.22]} />
        <meshStandardMaterial color="#42E8D8" emissive="#42E8D8" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.6, 0.2, -0.1]}>
        <boxGeometry args={[0.22, 1.2, 0.22]} />
        <meshStandardMaterial color="#8AF7EF" emissive="#8AF7EF" emissiveIntensity={1.0} />
      </mesh>
    </group>
  );
}

const sceneComponents = {
  smartkart: SmartkartScene,
  artiva: ArtivaScene,
  travelmind: TravelmindScene,
  floodwise: FloodwiseScene,
  peerland: PeerlandScene,
  evalsystem: EvalSystemScene,
};

export const ProjectCanvasPreview = ({ type = 'smartkart', accentColor = '#42E8D8' }) => {
  const SceneComponent = sceneComponents[type] || SmartkartScene;

  return (
    <div className="w-full h-44 sm:h-52 relative overflow-hidden rounded-xl bg-[#070B14]/70">
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 3, 2]} intensity={2.5} color={accentColor} />
        <pointLight position={[-2, -2, 2]} intensity={1.5} color="#B7A4FF" />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
          <SceneComponent />
        </Float>
      </Canvas>
    </div>
  );
};
