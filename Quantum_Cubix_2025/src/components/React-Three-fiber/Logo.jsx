
import React from 'react'
import { useGLTF } from '@react-three/drei'
import { Color } from 'three';

const colorEnd = new Color("#E3667F").multiplyScalar(90);


export function Logo({isMobile }, props) {
  const { nodes, materials } = useGLTF('/textures/logo-transformed.glb')

  return (
    <group {...props} dispose={null}>
      <group>
        <mesh geometry={nodes.pCube1.geometry}  position={isMobile ? [0, -1, 0] : [2.5, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.2, 0.2]} >
        <meshPhysicalMaterial
        roughness={0.8}
        metalness={0.45}
        envMapIntensity={20}
        color={colorEnd}
        // transmission={1}
        // thickness={0.5}
        // ior={1.5}
      />
        </mesh>
      </group>
    </group>
  )
}

useGLTF.preload('/textures/logo-transformed.glb')
