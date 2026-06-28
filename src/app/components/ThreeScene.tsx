'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const NODE_COUNT = 10
const PARTICLE_COUNT = 250
const BLUE = new THREE.Color('#3B82F6')
const CYAN = new THREE.Color('#06B6D4')

interface OrbitParams {
  radiusX: number
  radiusZ: number
  yOffset: number
  speed: number
  phase: number
  tilt: number
  color: THREE.Color
  /** Visual radius of the node sphere (memoized so it stays stable across renders). */
  radius: number
}

/** Central pulsing orb with a wireframe overlay. */
function CoreOrb() {
  const solid = useRef<THREE.Mesh>(null)
  const wire = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const pulse = 1 + Math.sin(t * 1.4) * 0.08
    if (solid.current) solid.current.scale.setScalar(pulse)
    if (wire.current) {
      wire.current.scale.setScalar(pulse * 1.08)
      wire.current.rotation.y += 0.002
      wire.current.rotation.x += 0.001
    }
  })

  return (
    <group>
      <mesh ref={solid}>
        <sphereGeometry args={[0.85, 48, 48]} />
        <meshStandardMaterial
          color={CYAN}
          emissive={CYAN}
          emissiveIntensity={1.4}
          roughness={0.3}
          metalness={0.4}
        />
      </mesh>
      <mesh ref={wire}>
        <sphereGeometry args={[0.9, 16, 16]} />
        <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

/** Orbiting nodes + connection lines that fade with distance. */
function Network() {
  const orbits = useMemo<OrbitParams[]>(() => {
    const arr: OrbitParams[] = []
    for (let i = 0; i < NODE_COUNT; i++) {
      arr.push({
        radiusX: 1.8 + Math.random() * 1.6,
        radiusZ: 1.4 + Math.random() * 1.6,
        yOffset: (Math.random() - 0.5) * 2.4,
        speed: 0.15 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        tilt: (Math.random() - 0.5) * 0.8,
        color: Math.random() > 0.5 ? BLUE : CYAN,
        radius: 0.085 + Math.random() * 0.05,
      })
    }
    return arr
  }, [])

  const nodeRefs = useRef<THREE.Mesh[]>([])
  const positions = useMemo(
    () => orbits.map(() => new THREE.Vector3()),
    [orbits]
  )

  // line segments geometry (max pairs)
  const maxPairs = (NODE_COUNT * (NODE_COUNT - 1)) / 2
  const lineGeom = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(maxPairs * 2 * 3), 3)
    )
    g.setAttribute(
      'color',
      new THREE.BufferAttribute(new Float32Array(maxPairs * 2 * 3), 3)
    )
    return g
  }, [maxPairs])

  const linePos = lineGeom.getAttribute('position') as THREE.BufferAttribute
  const lineCol = lineGeom.getAttribute('color') as THREE.BufferAttribute

  useFrame((state) => {
    const t = state.clock.elapsedTime
    orbits.forEach((o, i) => {
      const angle = t * o.speed + o.phase
      const x = Math.cos(angle) * o.radiusX
      const z = Math.sin(angle) * o.radiusZ
      const y = o.yOffset + Math.sin(angle * 1.3) * 0.4 + Math.sin(t + i) * 0.2
      // apply tilt around X
      const yt = y * Math.cos(o.tilt) - z * Math.sin(o.tilt)
      const zt = y * Math.sin(o.tilt) + z * Math.cos(o.tilt)
      positions[i].set(x, yt, zt)
      const node = nodeRefs.current[i]
      if (node) node.position.copy(positions[i])
    })

    // build connection lines for nearby nodes
    let ptr = 0
    const threshold = 3.0
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const d = positions[i].distanceTo(positions[j])
        if (d < threshold) {
          const alpha = 1 - d / threshold
          const a = positions[i]
          const b = positions[j]
          linePos.setXYZ(ptr, a.x, a.y, a.z)
          lineCol.setXYZ(ptr, CYAN.r * alpha, CYAN.g * alpha, CYAN.b * alpha)
          ptr++
          linePos.setXYZ(ptr, b.x, b.y, b.z)
          lineCol.setXYZ(ptr, BLUE.r * alpha, BLUE.g * alpha, BLUE.b * alpha)
          ptr++
        }
      }
    }
    lineGeom.setDrawRange(0, ptr)
    linePos.needsUpdate = true
    lineCol.needsUpdate = true
  })

  return (
    <group>
      {orbits.map((o, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) nodeRefs.current[i] = el
          }}
        >
          <sphereGeometry args={[o.radius, 16, 16]} />
          <meshStandardMaterial
            color={o.color}
            emissive={o.color}
            emissiveIntensity={1.6}
            roughness={0.4}
          />
        </mesh>
      ))}
      <lineSegments geometry={lineGeom}>
        <lineBasicMaterial vertexColors transparent opacity={0.6} />
      </lineSegments>
    </group>
  )
}

/** Drifting particle field. */
function Particles() {
  const ref = useRef<THREE.Points>(null)
  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const sizes = new Float32Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = 4 + Math.random() * 6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      sizes[i] = Math.random() * 0.06 + 0.01
    }
    return { positions, sizes }
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02
      ref.current.rotation.x = state.clock.elapsedTime * 0.008
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={PARTICLE_COUNT}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        color={CYAN}
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.6}
        depthWrite={false}
      />
    </points>
  )
}

/** Slowly rotating wireframe geometric shapes. */
function FloatingShapes() {
  const shapes = useMemo(
    () => [
      { pos: [3.2, 1.8, -1.5], type: 'ico', scale: 0.55 },
      { pos: [-3.4, -1.2, -1], type: 'octa', scale: 0.6 },
      { pos: [2.6, -2.2, 0.5], type: 'torus', scale: 0.5 },
      { pos: [-2.8, 2.2, 0.8], type: 'ico', scale: 0.45 },
      { pos: [0.5, 3.2, -2], type: 'octa', scale: 0.5 },
    ],
    []
  )
  const refs = useRef<THREE.Mesh[]>([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    refs.current.forEach((m, i) => {
      if (!m) return
      m.rotation.x = t * (0.1 + i * 0.02)
      m.rotation.y = t * (0.12 + i * 0.015)
      m.position.y += Math.sin(t * 0.6 + i) * 0.001
    })
  })

  return (
    <group>
      {shapes.map((s, i) => (
        <mesh
          key={i}
          position={s.pos as [number, number, number]}
          scale={s.scale}
          ref={(el) => {
            if (el) refs.current[i] = el
          }}
        >
          {s.type === 'ico' && <icosahedronGeometry args={[1, 0]} />}
          {s.type === 'octa' && <octahedronGeometry args={[1, 0]} />}
          {s.type === 'torus' && <torusGeometry args={[0.7, 0.25, 12, 32]} />}
          <meshBasicMaterial
            color={i % 2 === 0 ? BLUE : CYAN}
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}
    </group>
  )
}

/** Rotates the whole scene to follow the mouse with damping. */
function MouseRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()
  const maxX = THREE.MathUtils.degToRad(15)
  const maxY = THREE.MathUtils.degToRad(10)

  useFrame(() => {
    if (!group.current) return
    const targetY = pointer.x * maxY
    const targetX = -pointer.y * maxX
    group.current.rotation.x +=
      (targetX - group.current.rotation.x) * 0.05
    group.current.rotation.y +=
      (targetY - group.current.rotation.y) * 0.05
  })

  return <group ref={group}>{children}</group>
}

export default function ThreeScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: 'transparent' }}
      frameloop={active ? 'always' : 'never'}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color={CYAN} />
      <pointLight position={[-5, -3, 2]} intensity={0.8} color={BLUE} />
      <MouseRig>
        <CoreOrb />
        <Network />
        <Particles />
        <FloatingShapes />
      </MouseRig>
      <EffectComposer>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  )
}
