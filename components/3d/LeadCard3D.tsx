'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface LeadData {
  name: string;
  email: string;
  quality: number;
  potential: number;
  engagement: number;
}

function FloatingLeadCard({ lead, index }: { lead: LeadData; index: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const time = clock.getElapsedTime();
      // Floating animation
      groupRef.current.position.y = Math.sin(time + index) * 0.3;
      groupRef.current.position.x = Math.cos(time + index * 0.5) * 0.2;
      // Gentle rotation
      groupRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={groupRef} position={[index * 3 - 3, 0, 0]}>
      {/* Card background - glassmorphic */}
      <mesh position={[0, 0, 0]}>
        <THREE.PlaneGeometry args={[2, 2.5]} attach="geometry" />
        <meshStandardMaterial
          color="#1a2332"
          metalness={0.3}
          roughness={0.7}
          transparent
          opacity={0.7}
          emissive="#55ffaa"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Glowing border */}
      <mesh position={[0, 0, 0.01]}>
        <THREE.PlaneGeometry args={[2.05, 2.55]} attach="geometry" />
        <meshBasicMaterial
          color="#55ffaa"
          wireframe={true}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Data point particles */}
      {[0, 1, 2].map((i) => (
        <mesh key={`particle-${i}`} position={[Math.cos(i) * 0.5, Math.sin(i) * 0.5, 0.1]}>
          <THREE.SphereGeometry args={[0.08, 16, 16]} attach="geometry" />
          <meshBasicMaterial color="#3b82ff" emissive="#3b82ff" />
        </mesh>
      ))}

      {/* HTML content overlay */}
      <Html position={[0, 0, 0.5]} scale={0.005} occlude="blending">
        <div className="w-96 bg-black/80 backdrop-blur-md rounded-lg p-4 border border-primary/30 text-white text-xs">
          <h3 className="font-bold text-base mb-2 text-primary">{lead.name}</h3>
          <p className="text-gray-400 mb-3">{lead.email}</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Quality</span>
              <div className="w-16 h-1 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${lead.quality}%` }}
                />
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Potential</span>
              <div className="w-16 h-1 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-secondary"
                  style={{ width: `${lead.potential}%` }}
                />
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Engagement</span>
              <div className="w-16 h-1 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary/70"
                  style={{ width: `${lead.engagement}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}

interface LeadCardsProps {
  leads?: LeadData[];
}

export function LeadCards3D({
  leads = [
    { name: 'Alex Johnson', email: 'alex@techvision.io', quality: 92, potential: 88, engagement: 85 },
    { name: 'Sarah Chen', email: 'sarah@innovate.co', quality: 87, potential: 91, engagement: 79 },
    { name: 'Marcus Davis', email: 'marcus@future.ai', quality: 95, potential: 93, engagement: 88 },
  ],
}: LeadCardsProps) {
  return (
    <div className="w-full h-screen">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 2]}>
        <color attach="background" args={['#0c0f19']} />

        {leads.map((lead, index) => (
          <FloatingLeadCard key={index} lead={lead} index={index} />
        ))}

        <Environment preset="night" />
        <ambientLight intensity={0.5} color="#55ffaa" />
        <pointLight position={[10, 10, 10]} intensity={1} color="#55ffaa" />
        <pointLight position={[-10, -10, 5]} intensity={0.7} color="#3b82ff" />
      </Canvas>
    </div>
  );
}
