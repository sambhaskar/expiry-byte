import { Component, useEffect, useMemo, useRef, type ReactNode } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { MeshDistortMaterial } from "@react-three/drei"
import * as THREE from "three"

/**
 * Brand-coloured glossy form that morphs continuously and travels to a new
 * position for each section as the page scrolls. Colours mirror the design
 * tokens (--primary electric blue, --secondary lime).
 */
const BLUE = "#2b4bff"
const LIME = "#d7ff1f"
const INK = "#0a0f2e"

type Key = { p: number; x: number; y: number; s: number; color: string }

const KEYS: Key[] = [
  { p: 0.0, x: 2.1, y: -0.1, s: 1.75, color: BLUE },
  { p: 0.12, x: 3.4, y: 0.9, s: 0.9, color: BLUE },
  { p: 0.3, x: -3.4, y: -0.6, s: 1.0, color: LIME },
  { p: 0.5, x: 3.5, y: 0.6, s: 0.8, color: BLUE },
  { p: 0.7, x: -3.3, y: 0.4, s: 0.95, color: INK },
  { p: 0.88, x: 3.2, y: -0.4, s: 0.85, color: LIME },
  { p: 1.0, x: 0, y: 0.2, s: 1.6, color: BLUE },
]

function sample(p: number) {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i]
    const b = KEYS[i + 1]
    if (p >= a.p && p <= b.p) {
      const t = (p - a.p) / (b.p - a.p || 1)
      const e = t * t * (3 - 2 * t)
      return { a, b, e }
    }
  }
  const last = KEYS[KEYS.length - 1]
  return { a: last, b: last, e: 0 }
}

function Blob({ still }: { still: boolean }) {
  const mesh = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()
  const ca = useMemo(() => new THREE.Color(), [])
  const cb = useMemo(() => new THREE.Color(), [])

  useFrame((state, delta) => {
    const m = mesh.current
    if (!m) return
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const p = Math.min(1, Math.max(0, window.scrollY / max))
    const { a, b, e } = sample(p)
    const narrow = viewport.width < 7 ? viewport.width / 9 : 1
    const tx = THREE.MathUtils.lerp(a.x, b.x, e) * narrow
    const ty = THREE.MathUtils.lerp(a.y, b.y, e)
    const ts = THREE.MathUtils.lerp(a.s, b.s, e) * (viewport.width < 7 ? 0.7 : 1)
    const k = 1 - Math.pow(0.001, delta)
    m.position.x += (tx - m.position.x) * k
    m.position.y += (ty - m.position.y) * k
    const s = m.scale.x + (ts - m.scale.x) * k
    m.scale.setScalar(s)
    if (!still) {
      m.rotation.y += delta * 0.15
      m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, state.pointer.y * 0.4, 0.04)
      m.rotation.z = THREE.MathUtils.lerp(m.rotation.z, -state.pointer.x * 0.25, 0.04)
    }
    const mat = m.material as THREE.MeshPhysicalMaterial
    ca.set(a.color)
    cb.set(b.color)
    mat.color.lerp(ca.lerp(cb, e), 0.08)
  })

  return (
    <mesh ref={mesh} position={[2.1, -0.1, 0]} scale={1.75}>
      <icosahedronGeometry args={[1, 64]} />
      <MeshDistortMaterial color={BLUE} distort={still ? 0.25 : 0.42} speed={still ? 0 : 1.6} roughness={0.12} metalness={0.15} clearcoat={1} clearcoatRoughness={0.15} />
    </mesh>
  )
}

class GLBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function BlobFallback() {
  return <div className="absolute right-[-10%] top-[10%] h-[70vh] w-[70vh] rounded-full bg-primary opacity-80 blur-[30px]" data-oid="dcd0249695" data-oid-component-root="true" />
}

export default function LivingBlob() {
  const still = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, [])
  const supported = useMemo(() => {
    try {
      const c = document.createElement("canvas")
      return Boolean(c.getContext("webgl2") || c.getContext("webgl"))
    } catch {
      return false
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.blob = "on"
    return () => { delete document.documentElement.dataset.blob }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" data-oid="b97a0b11d1" data-oid-component-root="true">
      {supported ? (
        <GLBoundary fallback={<BlobFallback />}>
          <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 40 }} gl={{ antialias: true, alpha: true }}>
            <ambientLight intensity={0.55} />
            <directionalLight position={[4, 5, 6]} intensity={2.6} color="#ffffff" />
            <pointLight position={[-6, -3, 2]} intensity={40} color={LIME} />
            <pointLight position={[6, 2, -2]} intensity={30} color="#9fb3ff" />
            <Blob still={still} />
          </Canvas>
        </GLBoundary>
      ) : (
        <BlobFallback />
      )}
    </div>
  )
}
