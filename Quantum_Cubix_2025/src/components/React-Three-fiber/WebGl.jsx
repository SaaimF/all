"use client";
import { Environment } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { memo, useRef } from "react";
import { Vector3 } from "three";

import Lightformers from "./Lights/LightFormers";
import { StarrySky } from "./StarryStars";
import { Snowflakes } from "./Snowflakes";
import { Logo } from "./Logo";
import { useIsMobile } from "@/lib/useIsMobile";

const AnimatedSphere = memo(({ isMobile }) => {
  return (
    <mesh position={isMobile ? [0, -1.5, 0] : [2.5, 0, 0]}>
      <sphereGeometry args={isMobile ? [1, 32, 32] : [1.5, 32, 32]} />
      <meshPhysicalMaterial
        roughness={0.4}
        metalness={0.3}
        ior={1}
        thickness={0.1}
        transmission={0.1}
      />
      <Snowflakes />
    </mesh>
  );
});
AnimatedSphere.displayName = "AnimatedSphere";

const CameraRig = memo(() => {
  const { camera, viewport } = useThree();
  const target = useRef(new Vector3(0, 0, 4));

  useFrame(({ mouse }) => {
    const x = mouse.x * viewport.width / 2 * 0.5;
    target.current.set(x, 0, 4);

    camera.position.lerp(target.current, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return null;
});
CameraRig.displayName = "CameraRig";

const WebGl = () => {
  const isMobile = useIsMobile();

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 50, position: isMobile ? [0, 0, 6] : [0, 0, 4] }}
    >
      <AnimatedSphere isMobile={isMobile} />
      <StarrySky />
      <Logo isMobile={isMobile} />
      <CameraRig />

      <Environment frames={Infinity} resolution={256} background blur={1}>
        <Lightformers isMobile={isMobile}/>
      </Environment>

    </Canvas>
  );
};

export default WebGl;
