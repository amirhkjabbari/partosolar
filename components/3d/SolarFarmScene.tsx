'use client';

import { useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { SolarTerrain } from './SolarTerrain';
import { FoundationSystem } from './FoundationSystem';
import { MountingStructure } from './MountingStructure';
import { SolarPanel3D } from './SolarPanel3D';
import { Inverter3D } from './Inverter3D';
import { Transformer3D } from './Transformer3D';
import { BESSContainer } from './BESSContainer';

const ROWS = 8;
const COLS = 10;
const ROW_SPACING = 4;
const COL_SPACING = 2.8;

function generatePositions() {
  const positions: [number, number, number][] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = (c - (COLS - 1) / 2) * COL_SPACING;
      const z = (r - (ROWS - 1) / 2) * ROW_SPACING - 5;
      positions.push([x, 0, z]);
    }
  }
  return positions;
}

function CameraRig({ progress }: { progress: number }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  useFrame(() => {
    const stages = [
      { pos: [25, 15, 25], look: [0, 0, 0] },
      { pos: [18, 8, 18], look: [0, 0, -5] },
      { pos: [15, 6, 15], look: [0, 1, -5] },
      { pos: [10, 5, 10], look: [0, 1.5, -5] },
      { pos: [8, 4, 8], look: [0, 1, -3] },
      { pos: [12, 5, 5], look: [15, 1, 5] },
      { pos: [-10, 5, 10], look: [-15, 1, 5] },
      { pos: [5, 6, -15], look: [0, 2, -20] },
      { pos: [0, 8, -18], look: [0, 2, -20] },
      { pos: [40, 25, 40], look: [0, 0, -5] },
    ];

    const totalStages = stages.length;
    const scaledProgress = progress * (totalStages - 1);
    const stageIndex = Math.min(Math.floor(scaledProgress), totalStages - 2);
    const t = scaledProgress - stageIndex;

    const from = stages[stageIndex];
    const to = stages[stageIndex + 1];

    const smoothT = t * t * (3 - 2 * t);

    const px = THREE.MathUtils.lerp(from.pos[0], to.pos[0], smoothT);
    const py = THREE.MathUtils.lerp(from.pos[1], to.pos[1], smoothT);
    const pz = THREE.MathUtils.lerp(from.pos[2], to.pos[2], smoothT);

    camera.position.set(px, py, pz);
    target.set(
      THREE.MathUtils.lerp(from.look[0], to.look[0], smoothT),
      THREE.MathUtils.lerp(from.look[1], to.look[1], smoothT),
      THREE.MathUtils.lerp(from.look[2], to.look[2], smoothT)
    );
    camera.lookAt(target);
  });

  return null;
}

function SiteBoundary({ visible }: { visible: boolean }) {
  if (!visible) return null;
  const size = 30;
  return (
    <group>
      {[
        [-size, 0, -size],
        [size, 0, -size],
        [size, 0, size],
        [-size, 0, size],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <cylinderGeometry args={[0.1, 0.1, 1, 8]} />
          <meshStandardMaterial color="#F5B82E" emissive="#F5B82E" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function DCCabling({ visible }: { visible: boolean }) {
  if (!visible) return null;
  const positions = generatePositions();
  return (
    <group>
      {positions.map((pos, i) => (
        <mesh key={i} position={[pos[0], 0.3, pos[2]]}>
          <cylinderGeometry args={[0.02, 0.02, 0.6, 6]} />
          <meshStandardMaterial color="#168BFF" emissive="#168BFF" emissiveIntensity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function SceneContent({ progress }: { progress: number }) {
  const positions = useMemo(() => generatePositions(), []);

  const stage = (n: number) => n / 10;

  const showBoundary = progress >= stage(0);
  const showFoundations = progress >= stage(1);
  const showMounting = progress >= stage(2);
  const showPanels = progress >= stage(3);
  const showDC = progress >= stage(4);
  const showInverters = progress >= stage(5);
  const showBESS = progress >= stage(6);
  const showTransformer = progress >= stage(7);

  const panelRevealProgress = Math.max(0, Math.min(1, (progress - stage(3)) / (stage(4) - stage(3))));
  const visiblePanelCount = Math.floor(panelRevealProgress * positions.length);

  return (
    <>
      <CameraRig progress={progress} />

      <ambientLight intensity={0.4} />
      <directionalLight
        position={[30, 40, 20]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={100}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
        color="#fff4e0"
      />
      <directionalLight position={[-20, 20, -10]} intensity={0.3} color="#88aaff" />

      <Sky
        distance={450000}
        sunPosition={[30, 40, 20]}
        inclination={0.5}
        azimuth={0.25}
        rayleigh={0.5}
      />

      <SolarTerrain size={200} />

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.4}
        scale={80}
        blur={2}
        far={20}
      />

      <SiteBoundary visible={showBoundary} />

      {showFoundations && positions.map((pos, i) => (
        <FoundationSystem key={`f-${i}`} position={pos} />
      ))}

      {showMounting && positions.map((pos, i) => (
        <MountingStructure key={`m-${i}`} position={pos} />
      ))}

      {showPanels && positions.slice(0, visiblePanelCount).map((pos, i) => (
        <SolarPanel3D
          key={`p-${i}`}
          position={[pos[0], 1.3, pos[2]]}
          rotation={[-0.35, 0, 0]}
        />
      ))}

      <DCCabling visible={showDC} />

      {showInverters && (
        <group>
          <Inverter3D position={[18, 0.9, 5]} />
          <Inverter3D position={[18, 0.9, 10]} />
          <Inverter3D position={[18, 0.9, 15]} />
        </group>
      )}

      {showBESS && (
        <group>
          <BESSContainer position={[-18, 1.3, 8]} />
          <BESSContainer position={[-18, 1.3, 15]} />
        </group>
      )}

      {showTransformer && (
        <Transformer3D position={[0, 1.1, -22]} />
      )}

      <fog attach="fog" args={['#0a1a2e', 40, 120]} />
    </>
  );
}

interface SolarFarmSceneProps {
  progress: number;
}

export function SolarFarmScene({ progress }: SolarFarmSceneProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{
        antialias: !isMobile,
        powerPreference: 'high-performance',
        alpha: false,
      }}
      camera={{ position: [25, 15, 25], fov: 45, near: 0.1, far: 500 }}
      style={{ background: '#071426' }}
    >
      <SceneContent progress={progress} />
    </Canvas>
  );
}
