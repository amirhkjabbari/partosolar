import { useMemo } from 'react';
import * as THREE from 'three';

interface Props {
  size?: number;
}

export function SolarTerrain({ size = 100 }: Props) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(size, size, 64, 64);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      const z =
        Math.sin(x * 0.05) * 0.3 +
        Math.cos(y * 0.07) * 0.25 +
        Math.sin((x + y) * 0.03) * 0.4 -
        dist * 0.005;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, [size]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow geometry={geometry}>
      <meshStandardMaterial
        color="#3a4a3a"
        roughness={0.95}
        metalness={0.05}
      />
    </mesh>
  );
}
