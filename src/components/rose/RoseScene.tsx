import { Float, OrbitControls, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, type Group, type Mesh } from 'three'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { createPetalTexture } from './petalTexture'

const PETAL_COUNT = 14
const LAYER_COUNT = 4

function Petal({
  index,
  layer,
  bloomRef,
}: {
  index: number
  layer: number
  bloomRef: React.MutableRefObject<{ v: number }>
}) {
  const meshRef = useRef<Mesh>(null)
  const texture = useMemo(() => {
    const canvas = createPetalTexture('I LOVE YOU MONIE')
    const tex = new CanvasTexture(canvas)
    tex.needsUpdate = true
    return tex
  }, [])

  const angle = (index / PETAL_COUNT) * Math.PI * 2 + layer * 0.2
  const tilt = 0.35 + layer * 0.12
  const scale = 0.55 + layer * 0.14

  useFrame(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const bloom = bloomRef.current.v
    mesh.rotation.z = angle + bloom * 0.45
    mesh.rotation.x = Math.PI / 2 - bloom * tilt
  })

  return (
    <mesh
      ref={meshRef}
      position={[Math.cos(angle) * layer * 0.08, layer * 0.06, Math.sin(angle) * layer * 0.08]}
      scale={[scale, scale, scale]}
    >
      <sphereGeometry args={[0.55, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
      <meshStandardMaterial
        map={texture}
        roughness={0.45}
        metalness={0.05}
        emissive="#3d0a18"
        emissiveIntensity={0.15}
      />
    </mesh>
  )
}

function RoseModel({ active }: { active: boolean }) {
  const groupRef = useRef<Group>(null)
  const bloomRef = useRef({ v: 0 })
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!active) return
    bloomRef.current.v = reduced ? 1 : 0
    gsap.to(bloomRef.current, {
      v: 1,
      duration: reduced ? 0 : 5,
      ease: 'power2.out',
    })
  }, [active, reduced])

  useFrame(() => {
    const g = groupRef.current
    if (!g) return
    g.rotation.y += active && !reduced ? 0.003 : 0
  })

  return (
    <group ref={groupRef}>
      {Array.from({ length: LAYER_COUNT }).map((_, layer) =>
        Array.from({ length: PETAL_COUNT }).map((_, i) => (
          <Petal
            key={`${layer}-${i}`}
            index={i}
            layer={layer}
            bloomRef={bloomRef}
          />
        )),
      )}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 1.4, 12]} />
        <meshStandardMaterial color="#1f5c2e" roughness={0.8} />
      </mesh>
      <mesh position={[0.35, -0.2, 0.1]} rotation={[0.4, 0.6, 0.8]}>
        <sphereGeometry args={[0.22, 8, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color="#2a7a3d" />
      </mesh>
    </group>
  )
}

function SceneContent({ active }: { active: boolean }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <spotLight position={[4, 6, 4]} angle={0.4} intensity={1.4} color="#f2a7c6" />
      <pointLight position={[-3, 2, -2]} intensity={0.6} color="#bba4ed" />
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
        <RoseModel active={active} />
      </Float>
      <Sparkles count={40} scale={4} size={2} speed={0.2} opacity={0.35} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 3}
      />
    </>
  )
}

export function RoseScene() {
  const { ref, inView } = useInView(0.2)

  return (
    <div className="rose-canvas-wrap" ref={ref as React.RefObject<HTMLDivElement>}>
      <Suspense fallback={<div className="rose-fallback">Blooming…</div>}>
        <Canvas
          camera={{ position: [0, 0.5, 3.2], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <SceneContent active={inView} />
        </Canvas>
      </Suspense>
    </div>
  )
}