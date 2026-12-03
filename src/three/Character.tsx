import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PRINT_SIZE, renderPrint } from '../design/print';
import { SPOT } from '../design/palette';
import type { Picks } from '../types';
import type { EggId } from '../quirks/eggs';
import { CharacterBody } from './CharacterBody';
import { useQuirks } from './useQuirks';

const DARK = '#161616';

interface CharacterProps {
  picks: Picks;
  onTickle(): void;
  onEgg(egg: EggId): void;
}

export function Character({ picks, onTickle, onEgg }: CharacterProps) {
  const root = useRef<THREE.Group>(null);
  const hat = useRef<THREE.Group>(null);
  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);
  const { anim, handlers } = useQuirks(onTickle, onEgg);

  const shirtTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = PRINT_SIZE;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, []);

  useEffect(() => {
    renderPrint(shirtTexture.image as HTMLCanvasElement, picks);
    shirtTexture.needsUpdate = true;
  }, [picks, shirtTexture]);

  const materials = useMemo(() => {
    const side = new THREE.MeshStandardMaterial({ color: '#e8e4d8', roughness: 0.9 });
    const front = new THREE.MeshStandardMaterial({ map: shirtTexture, roughness: 0.85 });
    return [side, side, side, side, front, side];
  }, [shirtTexture]);

  useFrame((state, delta) => {
    const a = anim.current;
    const group = root.current;
    if (!group) return;
    if (a.wiggle > 0) {
      a.wiggle = Math.max(0, a.wiggle - delta * 1.4);
      group.rotation.z = Math.sin(state.clock.elapsedTime * 30) * 0.1 * a.wiggle;
    } else {
      group.rotation.z = 0;
    }
    if (a.spinLeft > 0) {
      const step = Math.min(a.spinLeft, delta * 5);
      group.rotation.y += step;
      a.spinLeft -= step;
    }
    group.position.y = Math.sin(state.clock.elapsedTime * 1.3) * 0.012;
    if (hat.current) {
      a.hat = Math.max(0, a.hat - delta * 0.8);
      hat.current.position.y = 2.24 + (a.hat > 0 ? Math.sin((1 - a.hat) * Math.PI) * 0.7 : 0);
      hat.current.rotation.z = a.hat > 0 ? Math.sin((1 - a.hat) * Math.PI * 2) * 0.5 : 0;
    }
    a.blinkIn -= delta;
    if (a.blinkIn <= 0) {
      a.blinkFor = 0.12;
      a.blinkIn = 2.4 + Math.random() * 2.6;
    }
    a.blinkFor = Math.max(0, a.blinkFor - delta);
    a.squint = Math.max(0, a.squint - delta);
    const eyeScale = a.squint > 0 ? 0.18 : a.blinkFor > 0 ? 0.12 : 1;
    if (eyeL.current) eyeL.current.scale.y = eyeScale;
    if (eyeR.current) eyeR.current.scale.y = eyeScale;
  });

  return (
    <group
      ref={root}
      onPointerDown={handlers.onDown}
      onPointerMove={handlers.onMove}
      onPointerUp={handlers.onUp}
      onPointerLeave={handlers.onUp}
    >
      <CharacterBody onBellyDown={handlers.onBellyDown} onBellyMove={handlers.onBellyMove} />
      <mesh position={[0, 1, 0]} material={materials}>
        <boxGeometry args={[1.05, 1.05, 0.55]} />
      </mesh>
      <mesh ref={eyeL} position={[-0.12, 1.94, 0.29]}>
        <sphereGeometry args={[0.038, 12, 10]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
      <mesh ref={eyeR} position={[0.12, 1.94, 0.29]}>
        <sphereGeometry args={[0.038, 12, 10]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
      <group ref={hat} position={[0, 2.24, 0]}>
        <mesh>
          <cylinderGeometry args={[0.37, 0.37, 0.035, 24]} />
          <meshStandardMaterial color={DARK} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.23, 0.26, 0.21, 24]} />
          <meshStandardMaterial color={DARK} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.265, 0.265, 0.05, 24]} />
          <meshStandardMaterial color={SPOT} />
        </mesh>
      </group>
    </group>
  );
}
