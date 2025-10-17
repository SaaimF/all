import { Instance, Instances, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, Color, Vector3 } from "three";
import { lerp, randFloat } from "three/src/math/MathUtils.js";

export const Snowflakes = ({ nbParticles = 100 }) => {
  const texture = useTexture("textures/magic_04.png");
  const particles = useMemo(
    () =>
      Array.from({ length: nbParticles }, () => {
        const dir = new Vector3().randomDirection();
        const radius = randFloat(1, 4); // sphere radius
        const pos = dir.multiplyScalar(radius);
        return {
          position: [pos.x, pos.y, pos.z],
          size: randFloat(0.1, 0.1),
          lifetime: randFloat(1, 6),
          speed: randFloat(0.1, 1),
        };
      }),
    []
  );

  return (
    <Instances range={nbParticles} limit={nbParticles} instanceColor scale={0.3} position={[0,0.9,0]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        alphaMap={texture}
        // transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
      {particles.map((props, i) => (
        <Particle key={i} {...props} />
      ))}
    </Instances>
  );
};

const colorStart = new Color("#D62E49").multiplyScalar(70); // orange
const colorEnd = new Color("#D62E49").multiplyScalar(70);  // purple

const Particle = ({ position, size, lifetime, speed }) => {
  const ref = useRef();
  const age = useRef(0);

  useFrame(({ camera }, delta) => {
    age.current += delta;
    if (!ref.current) return;

    // abstract orbit-like motion
    ref.current.position.y -= speed * delta * 0.9;
    ref.current.position.x += Math.sin(age.current * speed + position[0]) * 0.9 * delta;
    ref.current.position.z += Math.cos(age.current * speed + position[2]) * 0.9 * delta;

    // rotation for abstract feeling
    ref.current.rotation.y += speed * delta * 0.3;
    ref.current.rotation.z += speed * delta * 0.5;

    if (age.current > lifetime) {
      ref.current.position.set(position[0], position[1], position[2]);
      age.current = 0;
    }

    const lifetimeProgression = age.current / lifetime;
    ref.current.scale.setScalar(
      lifetimeProgression < 0.5
        ? lerp(0, size, lifetimeProgression)
        : lerp(size, 0, lifetimeProgression)
    );

    ref.current.color.r = lerp(colorStart.r, colorEnd.r, lifetimeProgression);
    ref.current.color.g = lerp(colorStart.g, colorEnd.g, lifetimeProgression);
    ref.current.color.b = lerp(colorStart.b, colorEnd.b, lifetimeProgression);

    ref.current.lookAt(camera.position);
  });

  return <Instance ref={ref} position={position} scale={size} />;
};

useTexture.preload("textures/magic_04.png");
