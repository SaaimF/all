import { Instance, Instances, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, Color } from "three";
import { lerp, randFloat, randFloatSpread } from "three/src/math/MathUtils.js";

export const StarrySky = ({ nbParticles = 1000 }) => {
  const texture = useTexture("textures/star_07.png");
  const particles = useMemo(
    () =>
      Array.from({ length: nbParticles }, (_, idx) => ({
        position: [randFloat(5, 8), randFloatSpread(10), 0],
        rotation: [0, randFloat(-1, Math.PI * 1.2), 0],
        size: randFloat(0.2, 0.2),
        lifetime: randFloat(1, 6),
      })),
    []
  );

  return (
    <Instances range={nbParticles} limit={nbParticles} instanceColor>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        alphaMap={texture}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
      {particles.map((props, i) => (
        <Particle key={i} {...props} />
      ))}
    </Instances>
  );
};

const colorStart = new Color("blue").multiplyScalar(30);
const colorEnd = new Color("white").multiplyScalar(30);

const Particle = ({ position, size, rotation, lifetime }) => {
  const ref = useRef();
  const age = useRef(0);

  useFrame(({ camera }, delta) => {
    age.current += delta;
    if (!ref.current) {
      return;
    }
    const lifetimeProgression = age.current / lifetime;
    ref.current.scale.x =
      ref.current.scale.y =
      ref.current.scale.z =
        lifetimeProgression < 0.5
          ? lerp(0, size, lifetimeProgression) // scale in
          : lerp(size, 0, lifetimeProgression); // scale out

    ref.current.color.setRGB(
      lerp(colorStart.r, colorEnd.r, lifetimeProgression),
      lerp(colorStart.g, colorEnd.g, lifetimeProgression),
      lerp(colorStart.b, colorEnd.b, lifetimeProgression)
    );

    if (age.current > lifetime) {
      age.current = 0;
    }
    ref.current.lookAt(camera.position);
  });

  return (
    <group rotation={rotation}>
      <Instance ref={ref} position={position} scale={size} />
    </group>
  );
};

useTexture.preload("textures/star_07.png");
