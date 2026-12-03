import type { ThreeEvent } from '@react-three/fiber';

const SKIN = '#9a938a';
const SHIRT = '#e8e4d8';
const DARK = '#161616';

interface CharacterBodyProps {
  onBellyDown(event: ThreeEvent<PointerEvent>): void;
  onBellyMove(event: ThreeEvent<PointerEvent>): void;
}

export function CharacterBody({ onBellyDown, onBellyMove }: CharacterBodyProps) {
  return (
    <>
      <mesh position={[-0.17, 0.3, 0]}>
        <cylinderGeometry args={[0.09, 0.1, 0.6, 16]} />
        <meshStandardMaterial color={SKIN} roughness={0.9} />
      </mesh>
      <mesh position={[0.17, 0.3, 0]}>
        <cylinderGeometry args={[0.09, 0.1, 0.6, 16]} />
        <meshStandardMaterial color={SKIN} roughness={0.9} />
      </mesh>
      <mesh position={[-0.17, 0.05, 0.05]}>
        <boxGeometry args={[0.17, 0.1, 0.27]} />
        <meshStandardMaterial color={DARK} roughness={0.8} />
      </mesh>
      <mesh position={[0.17, 0.05, 0.05]}>
        <boxGeometry args={[0.17, 0.1, 0.27]} />
        <meshStandardMaterial color={DARK} roughness={0.8} />
      </mesh>
      <mesh
        position={[0, 0.78, 0.21]}
        scale={[1.15, 0.8, 0.55]}
        onPointerDown={onBellyDown}
        onPointerMove={onBellyMove}
      >
        <sphereGeometry args={[0.26, 32, 24]} />
        <meshStandardMaterial color={SHIRT} roughness={0.9} />
      </mesh>
      <mesh position={[-0.62, 1.28, 0]} rotation={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.11, 0.12, 0.34, 16]} />
        <meshStandardMaterial color={SHIRT} roughness={0.9} />
      </mesh>
      <mesh position={[0.62, 1.28, 0]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.11, 0.12, 0.34, 16]} />
        <meshStandardMaterial color={SHIRT} roughness={0.9} />
      </mesh>
      <mesh position={[-0.72, 1.06, 0]}>
        <sphereGeometry args={[0.09, 16, 12]} />
        <meshStandardMaterial color={SKIN} roughness={0.9} />
      </mesh>
      <mesh position={[0.72, 1.06, 0]}>
        <sphereGeometry args={[0.09, 16, 12]} />
        <meshStandardMaterial color={SKIN} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.56, 0]}>
        <cylinderGeometry args={[0.1, 0.11, 0.16, 16]} />
        <meshStandardMaterial color={SKIN} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.88, 0]}>
        <sphereGeometry args={[0.33, 32, 24]} />
        <meshStandardMaterial color={SKIN} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.76, 0.3]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.12, 0.028, 0.02]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
    </>
  );
}
