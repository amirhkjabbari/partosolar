interface Props {
  position: [number, number, number];
  visible?: boolean;
}

export function Inverter3D({ position, visible = true }: Props) {
  if (!visible) return null;

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.2, 1.8, 0.6]} />
        <meshStandardMaterial color="#e8e8e8" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.31]}>
        <boxGeometry args={[1.1, 1.7, 0.02]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.5, 0.33]}>
        <boxGeometry args={[0.4, 0.2, 0.01]} />
        <meshStandardMaterial color="#168BFF" emissive="#168BFF" emissiveIntensity={0.5} />
      </mesh>
      {[-0.4, 0, 0.4].map((y, i) => (
        <mesh key={i} position={[0, y - 0.3, 0.33]}>
          <boxGeometry args={[0.8, 0.05, 0.01]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      ))}
      <mesh position={[0, -0.6, 0.33]}>
        <boxGeometry args={[0.5, 0.1, 0.01]} />
        <meshStandardMaterial color="#F5B82E" emissive="#F5B82E" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}
