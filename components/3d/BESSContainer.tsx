interface Props {
  position: [number, number, number];
  visible?: boolean;
}

export function BESSContainer({ position, visible = true }: Props) {
  if (!visible) return null;

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[6, 2.6, 2.4]} />
        <meshStandardMaterial color="#e8e8e8" metalness={0.3} roughness={0.6} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[-2.75 + i * 0.5, 0, 1.21]}>
          <boxGeometry args={[0.02, 2.5, 0.02]} />
          <meshStandardMaterial color="#c8c8c8" />
        </mesh>
      ))}
      <mesh position={[3.01, 0, 0]}>
        <boxGeometry args={[0.02, 2.4, 2.2]} />
        <meshStandardMaterial color="#d0d0d0" />
      </mesh>
      <mesh position={[0, 0.5, 1.22]}>
        <boxGeometry args={[2, 0.3, 0.01]} />
        <meshStandardMaterial color="#F5B82E" emissive="#F5B82E" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[2, 1.5, 0]} castShadow>
        <boxGeometry args={[0.8, 0.4, 0.6]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>
    </group>
  );
}
