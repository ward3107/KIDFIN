import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

/** What must stay in view: the whole robot with both arms stretched out. */
const WIDTH = 4.7;
const HEIGHT = 4.5;
const CENTER = 1.95;

/** Frames the character for any box shape and gives it a round stage. */
export function PresenterStage() {
  const { camera, size } = useThree();
  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera) || !size.height) return;
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(HEIGHT / 2 / half, WIDTH / 2 / (half * (size.width / size.height)));
    camera.position.set(0, CENTER + 0.5, distance + 0.6);
    camera.lookAt(0, CENTER, 0);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return <group>
    <mesh position={[0, -0.09, 0]} receiveShadow>
      <cylinderGeometry args={[1.5, 1.5, 0.16, 72]} />
      <meshStandardMaterial color="#ffd23f" roughness={0.6} />
    </mesh>
    <mesh position={[0, -0.22, 0]}>
      <cylinderGeometry args={[1.8, 1.8, 0.12, 72]} />
      <meshStandardMaterial color="#19b8a6" roughness={0.6} />
    </mesh>
  </group>;
}
