import { Float, Lightformer } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { Color, Depth, LayerMaterial } from "lamina"
import { useRef, useMemo } from "react"
import { BackSide } from "three"

export default function Lightformers({ positions = [2, 0, 2, 0] }) {
  const group = useRef()

  // cache positions to avoid re-creating on rerender
  const cachedPositions = useMemo(() => positions, [positions])

  useFrame((_, delta) => {
    if (!group.current) return
    group.current.position.z += delta * 10
    if (group.current.position.z > 20) group.current.position.z = -60
  })

  return (
    <>

      {/* Moving red lightformers */}
      <group rotation={[0, 0.5, 0]}>
        <group ref={group}>
          {cachedPositions.map((x, i) => (
            <Lightformer
              key={i}
              form="circle"
              color={"#D62E49"}
              intensity={15} // thoda kam intensity (perf + subtle look)
              rotation={[Math.PI / 2, 0, 0]}
              position={[x, 4, i * 4]}
              scale={[2.5, 2.5, 2.5]} // thoda chhota for perf
            />
          ))}
        </group>
      </group>

 
    </>
  )
}
