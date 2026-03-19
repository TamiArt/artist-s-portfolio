import { GroupProps } from "@react-three/fiber";

type BenchProps = GroupProps;

export function Bench(props: BenchProps) {
  return (
    <group {...props}>
      <mesh castShadow receiveShadow position={[0, 0.17, 0]}>
        <capsuleGeometry args={[0.72, 1.05, 6, 24]} />
        <meshStandardMaterial color="#7e7670" roughness={0.94} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.08, 0]}>
        <capsuleGeometry args={[0.66, 0.9, 6, 18]} />
        <meshStandardMaterial color="#6b645f" roughness={0.97} />
      </mesh>
    </group>
  );
}
