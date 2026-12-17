import * as THREE from 'three'
import { FRAGMENT, VERTEX } from './shaders'
import type { Quality } from './quality'
import type { ShapeName } from './shapes'
import { easeToward, wrapAngle } from './motion'

const SEQUENCE: ShapeName[] = ['galaxy', 'browser', 'phone', 'dashboard', 'logo']
const HOLD = 4.6 // seconds per shape
const MORPH = 1.9 // seconds per transition

export interface GalaxyOptions {
  quality: Quality
  shapes: Record<ShapeName, Float32Array>
  onShape?: (name: ShapeName) => void
}

export interface GalaxyHandle {
  dispose(): void
  setPaused(paused: boolean): void
}

export function createGalaxy(canvas: HTMLCanvasElement, opts: GalaxyOptions): GalaxyHandle {
  const { quality, shapes } = opts
  const N = quality.count

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality.pixelRatio))
  renderer.setClearColor(0xffffff, 1)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
  camera.position.z = 10

  const aA = new Float32Array(shapes.galaxy)
  const aB = new Float32Array(shapes.galaxy)
  const aR = new Float32Array(N * 4)
  for (let i = 0; i < aR.length; i++) aR[i] = Math.random()
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(shapes.galaxy), 3))
  geo.setAttribute('aA', new THREE.BufferAttribute(aA, 3))
  geo.setAttribute('aB', new THREE.BufferAttribute(aB, 3))
  geo.setAttribute('aR', new THREE.BufferAttribute(aR, 4))

  const u = {
    uProg: { value: 1 },
    uTime: { value: 0 },
    uSize: { value: 20 },
    uPR: { value: renderer.getPixelRatio() },
    uC1: { value: new THREE.Color(0x0b0b0c) },
    uC2: { value: new THREE.Color(0x2340e8) },
    uC3: { value: new THREE.Color(0x8a9bff) },
  }
  const material = new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
  })
  const points = new THREE.Points(geo, material)
  points.frustumCulled = false
  const group = new THREE.Group()
  group.add(points)
  scene.add(group)
  const draw = () => renderer.render(scene, camera)

  // --- morphing ---
  let index = 0
  let current: ShapeName = 'galaxy'
  function setShape(name: ShapeName) {
    const p = u.uProg.value
    if (p < 1) {
      for (let i = 0; i < N; i++) {
        let q = Math.min(Math.max((p - aR[i * 4] * 0.4) / 0.6, 0), 1)
        q = q * q * (3 - 2 * q)
        for (let k = 0; k < 3; k++) {
          const j = i * 3 + k
          aA[j] += (aB[j] - aA[j]) * q
        }
      }
    } else aA.set(aB)
    aB.set(shapes[name])
    geo.attributes.aA.needsUpdate = true
    geo.attributes.aB.needsUpdate = true
    u.uProg.value = 0
    // Unwind accumulated spin so the next shape never whirls several turns.
    group.rotation.y = wrapAngle(group.rotation.y)
    current = name
    opts.onShape?.(name)
  }

  // --- sizing ---
  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const mobile = w < 768
    group.position.x = mobile ? 0 : 3.05
    group.position.y = 0
    // On phones the canvas is its own band above the text; the camera always sees ~8.3 units of height,
    // so a fixed scale fills the band (tallest shape, the phone, is ~5.2 units).
    group.scale.setScalar(mobile ? 1.05 : 0.95)
    if (!quality.animate) renderStatic()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)

  function renderStatic() {
    group.rotation.set(0.95, 0.4, 0)
    u.uTime.value = 0
    draw()
  }

  // --- loop ---
  let raf = 0
  let paused = false
  let last = performance.now()
  let hold = 0
  function frame(now: number) {
    raf = requestAnimationFrame(frame)
    const elapsed = Math.min((now - last) / 1000, 0.5)
    last = now
    if (paused) return
    const t = now / 1000
    u.uTime.value = t
    u.uProg.value = Math.min(u.uProg.value + elapsed / MORPH, 1)
    hold += elapsed
    if (hold > HOLD) {
      hold = 0
      index = (index + 1) % SEQUENCE.length
      setShape(SEQUENCE[index])
    }
    const gal = current === 'galaxy'
    group.rotation.x = easeToward(group.rotation.x, gal ? 0.95 : 0, 2.45, elapsed)
    group.rotation.y = gal
      ? group.rotation.y + elapsed * 0.18
      : easeToward(group.rotation.y, Math.sin(t * 0.5) * 0.2, 3.1, elapsed)
    draw()
  }

  resize()
  if (quality.animate) raf = requestAnimationFrame(frame)
  else renderStatic()

  return {
    setPaused(p: boolean) {
      paused = p
      if (!p) last = performance.now()
    },
    dispose() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      geo.dispose()
      material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
