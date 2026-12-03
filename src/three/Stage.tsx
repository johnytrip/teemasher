import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Character } from './Character';
import { useFlingGesture } from './useFlingGesture';
import type { Picks } from '../types';
import type { EggId } from '../quirks/eggs';

interface StageProps {
  picks: Picks;
  onTickle(): void;
  onEgg(egg: EggId): void;
}

export function Stage({ picks, onTickle, onEgg }: StageProps) {
  const shell = useRef<HTMLDivElement>(null);
  useFlingGesture(shell, { onFling: () => onEgg('fling') });

  return (
    <div className="stage" ref={shell}>
      <Canvas flat dpr={[1, 2]} camera={{ position: [0, 1.25, 4.4], fov: 40 }}>
        <color attach="background" args={['#141414']} />
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} />
        <directionalLight position={[-4, 2.5, -3]} intensity={0.45} color="#cfd6de" />
        <Character picks={picks} onTickle={onTickle} onEgg={onEgg} />
        <OrbitControls
          target={[0, 1.05, 0]}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.85}
          zoomSpeed={0.6}
          minDistance={3.1}
          maxDistance={5.6}
          minPolarAngle={0.7}
          maxPolarAngle={2.1}
          touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE }}
        />
      </Canvas>
    </div>
  );
}
