import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface ConstellationProps {
  count?: number;
  connectionDistance?: number;
}

export const ParticleConstellation: React.FC<ConstellationProps> = ({ 
  count = 200, 
  connectionDistance = 3.2 
}) => {
  const pointsRef = useRef<THREE.Points>(null!);
  const linesRef = useRef<THREE.LineSegments>(null!);
  const { mouse } = useThree();

  // Generate particle positions and random velocity vectors
  const [particles, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;

      vel.push({
        x: (Math.random() - 0.5) * 0.008,
        y: (Math.random() - 0.5) * 0.008,
        z: (Math.random() - 0.5) * 0.004,
      });
    }
    return [pos, vel];
  }, [count]);

  // Dynamic lines buffer
  const maxLines = count * 6;
  const linePositions = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);
  const lineColors = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();
    const positionAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const posArray = positionAttr.array as Float32Array;

    let lineIndex = 0;

    // Update particle positions with gentle wave and boundary wrap
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      posArray[i3] += velocities[i].x + Math.sin(time * 0.2 + i) * 0.002;
      posArray[i3 + 1] += velocities[i].y + Math.cos(time * 0.2 + i) * 0.002;
      posArray[i3 + 2] += velocities[i].z;

      // Mouse influence
      posArray[i3] += (mouse.x * 3 - posArray[i3]) * 0.0003;
      posArray[i3 + 1] += (mouse.y * 3 - posArray[i3 + 1]) * 0.0003;

      // Boundary bouncing/wrapping
      if (Math.abs(posArray[i3]) > 14) velocities[i].x *= -1;
      if (Math.abs(posArray[i3 + 1]) > 10) velocities[i].y *= -1;
      if (Math.abs(posArray[i3 + 2]) > 7) velocities[i].z *= -1;
    }
    positionAttr.needsUpdate = true;

    // Connect close points with filaments
    if (linesRef.current) {
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          if (lineIndex >= maxLines * 6 - 6) break;

          const dx = posArray[i * 3] - posArray[j * 3];
          const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1];
          const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < connectionDistance) {
            const alpha = 1.0 - dist / connectionDistance;

            // Line vertex 1
            linePositions[lineIndex] = posArray[i * 3];
            linePositions[lineIndex + 1] = posArray[i * 3 + 1];
            linePositions[lineIndex + 2] = posArray[i * 3 + 2];

            // Line vertex 2
            linePositions[lineIndex + 3] = posArray[j * 3];
            linePositions[lineIndex + 4] = posArray[j * 3 + 1];
            linePositions[lineIndex + 5] = posArray[j * 3 + 2];

            // Color gradient (cyan to purple/green)
            lineColors[lineIndex] = 0.0;
            lineColors[lineIndex + 1] = 0.9;
            lineColors[lineIndex + 2] = 1.0;

            lineColors[lineIndex + 3] = 0.13;
            lineColors[lineIndex + 4] = 0.77;
            lineColors[lineIndex + 5] = 0.36;

            lineIndex += 6;
          }
        }
      }

      const lineGeo = linesRef.current.geometry;
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate = true;
      lineGeo.setDrawRange(0, lineIndex / 3);
    }
  });

  return (
    <group>
      {/* Neural Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          color="#00E5FF"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Connecting Filaments */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={lineColors.length / 3}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
};
