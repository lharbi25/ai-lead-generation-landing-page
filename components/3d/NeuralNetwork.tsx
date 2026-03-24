'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface NeuralNetworkProps {
  scale?: number;
  autoRotate?: boolean;
}

function NeuralNetworkGeometry({ autoRotate = true }: Omit<NeuralNetworkProps, 'scale'>) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { positions, connections } = useMemo(() => {
    const positions: number[] = [];
    const connections: number[] = [];
    const layers = 5;
    const nodesPerLayer = 12;

    // Create nodes in a neural network pattern
    for (let layer = 0; layer < layers; layer++) {
      const angle = (layer / layers) * Math.PI * 2;
      const radius = 2 + layer * 0.8;

      for (let i = 0; i < nodesPerLayer; i++) {
        const theta = (i / nodesPerLayer) * Math.PI * 2;
        const x = Math.cos(theta) * radius * Math.cos(angle);
        const y = Math.sin(theta) * radius * Math.sin(angle);
        const z = (layer - layers / 2) * 1.5;

        positions.push(x, y, z);

        // Connect to next layer
        if (layer < layers - 1) {
          const nextLayerStart = (layer + 1) * nodesPerLayer;
          for (let j = 0; j < 3; j++) {
            const nextNode = nextLayerStart + ((i + j) % nodesPerLayer);
            connections.push((layer * nodesPerLayer) + i);
            connections.push(nextNode);
          }
        }
      }
    }

    return { positions, connections };
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current && autoRotate) {
      pointsRef.current.rotation.x += 0.0005;
      pointsRef.current.rotation.y += 0.0008;
    }

    if (pointsRef.current) {
      const material = pointsRef.current.material as PointMaterial;
      const hue = (clock.getElapsedTime() * 0.1) % 1;
      const emeraldColor = new THREE.Color().setHSL(0.42, 1, 0.55);
      material.color.copy(emeraldColor);
    }
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  lineGeometry.setIndex(new THREE.BufferAttribute(new Uint32Array(connections), 1));

  return (
    <>
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial size={0.15} sizeAttenuation color="#55ffaa" transparent opacity={0.8} />
      </points>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#55ffaa" transparent opacity={0.3} linewidth={1} />
      </lineSegments>
    </>
  );
}

export function NeuralNetwork({ scale = 1, autoRotate = true }: NeuralNetworkProps) {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 2]}>
        <color attach="background" args={['#0c0f19']} />
        <group scale={scale}>
          <NeuralNetworkGeometry autoRotate={autoRotate} />
        </group>
        <Environment preset="night" />
        <ambientLight intensity={0.6} color="#55ffaa" />
        <pointLight position={[10, 10, 10]} intensity={1} color="#55ffaa" />
        <pointLight position={[-10, -10, 5]} intensity={0.5} color="#3b82ff" />
      </Canvas>
    </div>
  );
}
