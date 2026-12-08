interface Props {
  position: [number, number, number];
  visible?: boolean;
}

export function MountingStructure({ position, visible = true }: Props) {
  if (!visible) return null;

  return (
    <group position={position}>
      {[-0.9, 0.9].map((x, i) => (
        <mesh key={i} position={[x, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.05, 1, 8]} />
          <meshStandardMaterial color="#6a7080" metalness={0.8} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 0.7, 0]} rotation={[0, 0, 0.35]} castShadow>
        <boxGeometry args={[1.8, 0.03, 0.03]} />
        <meshStandardMaterial color="#6a7080" metalness={0.8} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[2.2, 0.04, 0.04]} />
        <meshStandardMaterial color="#8a90a0" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.5, 0.4]} castShadow>
        <boxGeometry args={[2.2, 0.04, 0.04]} />
        <meshStandardMaterial color="#8a90a0" metalness={0.9} roughness={0.3} />
      </mesh>
    </group>
  );
}
