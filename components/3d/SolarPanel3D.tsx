import { useRef, useMemo } from 'react';
import * as THREE from 'three';

interface Props {
  position: [number, number, number];
  rotation?: [number, number, number];
  visible?: boolean;
  opacity?: number;
}

export function SolarPanel3D({ position, rotation = [-0.35, 0, 0], visible = true, opacity = 1 }: Props) {
  const group = useRef<THREE.Group>(null);

  const panelTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 160;
    const ctx = canvas.getContext('2d')!;

    const grad = ctx.createLinearGradient(0, 0, 256, 160);
    grad.addColorStop(0, '#0a1a3a');
    grad.addColorStop(0.5, '#0f2a5a');
    grad.addColorStop(1, '#0a1a3a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 160);

    const cols = 12;
    const rows = 6;
    const cellW = 256 / cols;
    const cellH = 160 / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cellW;
        const y = r * cellH;

        const cellGrad = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
        cellGrad.addColorStop(0, '#1a3a7a');
        cellGrad.addColorStop(0.5, '#2a5aaa');
        cellGrad.addColorStop(1, '#1a3a7a');
        ctx.fillStyle = cellGrad;
        ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);

        ctx.strokeStyle = '#c0c0c0';
        ctx.lineWidth = 0.5;
        for (let i = 1; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(x + (cellW / 4) * i, y + 1);
          ctx.lineTo(x + (cellW / 4) * i, y + cellH - 1);
          ctx.stroke();
        }
      }
    }

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.5;
    for (let c = 1; c < cols; c++) {
      ctx.beginPath();
      ctx.moveTo(c * cellW, 0);
      ctx.lineTo(c * cellW, 160);
      ctx.stroke();
    }
    for (let r = 1; r < rows; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * cellH);
      ctx.lineTo(256, r * cellH);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    return tex;
  }, []);

  if (!visible) return null;

  return (
    <group ref={group} position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.08, 1.35]} />
        <meshStandardMaterial color="#b8bcc2" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.041, 0]} castShadow>
        <boxGeometry args={[2.22, 0.005, 1.27]} />
        <meshPhysicalMaterial
          map={panelTexture}
          color="#ffffff"
          metalness={0.3}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.05}
          reflectivity={0.8}
          transparent
          opacity={opacity}
        />
      </mesh>
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[2.22, 0.005, 1.27]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.06, 0.5]} castShadow>
        <boxGeometry args={[0.2, 0.04, 0.12]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.6} />
      </mesh>
    </group>
  );
}
