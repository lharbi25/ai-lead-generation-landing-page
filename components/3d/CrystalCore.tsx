'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

function CrystalCoreGeometry() {
  const meshRef = useRef<THREE.Group>(null);

  const createCrystal = () => {
    const geometry = new THREE.IcosahedronGeometry(1.5, 5);
    return geometry;
  };

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.0003;
      meshRef.current.rotation.y += 0.0005;
      meshRef.current.rotation.z += 0.0002;

      // Pulsing scale effect
      const scale = 1 + Math.sin(clock.getElapsedTime() * 1.5) * 0.1;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={meshRef}>
      {/* Main crystal */}
      <mesh geometry={createCrystal()}>
        <meshPhysicalMaterial
          color="#55ffaa"
          metalness={0.7}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.9}
          emissive="#55ffaa"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Inner glow crystal */}
      <mesh scale={0.8} position={[0, 0, 0]}>
        <THREE.SphereGeometry args={[1.2, 32, 32]} attach="geometry" />
        <meshStandardMaterial
          color="#3b82ff"
          emissive="#3b82ff"
          emissiveIntensity={0.4}
          transparent
          opacity={0.4}
          wireframe={true}
        />
      </mesh>

      {/* Outer energy field */}
      <mesh scale={2.2}>
        <THREE.IcosahedronGeometry args={[1, 3]} attach="geometry" />
        <meshBasicMaterial
          color="#55ffaa"
          wireframe={true}
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}

export function CrystalCore() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 60 }} dpr={[1, 2]}>
        <color attach="background" args={['#0c0f19']} />
        <CrystalCoreGeometry />
        <Environment preset="night" />
        
        {/* Multi-colored lighting for dramatic effect */}
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#55ffaa" />
        <pointLight position={[-5, -5, 5]} intensity={1} color="#3b82ff" />
        <pointLight position={[0, 5, -5]} intensity={0.8} color="#55ffaa" />
      </Canvas>
    </div>
  );
}
