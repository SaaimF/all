
import { useGLTF } from '@react-three/drei'
import { useEffect, useRef } from 'react';
import { Vector3 } from 'three';

export function Logo(props) {
  const { nodes, materials } = useGLTF('/QC_LOGO.glb')
    const modelRef = useRef();

  useEffect(() => {
    if (modelRef.current) {
      // Traverse the model to find the mesh and adjust its geometry
      modelRef.current.traverse((child) => {
        if (child.isMesh) {
          child.geometry.computeBoundingBox();
          const boundingBox = child.geometry.boundingBox;
          const center = new Vector3();
          boundingBox.getCenter(center);
          // child.geometry.translate(-center.x, -center.y, -center.z);
          // Now the geometry's origin is at its center
        }
      });
    }
  }, []);
  return (
    <group {...props} dispose={null} ref={modelRef}>
      <mesh name="Curve019" geometry={nodes.Curve019.geometry}  >
        <meshPhysicalMaterial
        roughness={0.4}
        metalness={0.1}
        ior={1}
        transmission={1}
      />
      </mesh>
      <mesh name="Curve019_1" geometry={nodes.Curve019_1.geometry}  >
        <meshPhysicalMaterial
        roughness={0.4}
        metalness={0.7}
        ior={1}
        transmission={1}
      />
      </mesh>
    </group>
  )
}

useGLTF.preload('/QC_LOGO.glb')
