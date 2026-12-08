interface Props {
  position: [number, number, number];
  visible?: boolean;
}

export function Transformer3D({ position, visible = true }: Props) {
  if (!visible) return null;

  return (
    <group position={position}>
      {/* Main tank */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 2.2, 1.5]} />
        <meshStandardMaterial color="#4a5a6a" metalness={0.6} roughness={0.5} />
      </mesh>
      {/* Radiators */}
      {[-1, 1].map((side, i) => (
        <mesh key={i} position={[side * 1.4, 0, 0]} castShadow>
          <boxGeometry args={[0.3, 2, 1.3]} />
          <meshStandardMaterial color="#3a4a5a" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}
      {/* HV Bushings */}
      {[-0.6, 0, 0.6].map((x, i) => (
        <mesh key={i} position={[x, 1.5, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.12, 0.8, 12]} />
          <meshStandardMaterial color="#c8a878" roughness={0.7} />
        </mesh>
      ))}
      {/* Conservator tank */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 1.2, 12]} />
        <meshStandardMaterial color="#4a5a6a" metalness={0.6} roughness={0.5} />
      </mesh>
    </group>
  );
}