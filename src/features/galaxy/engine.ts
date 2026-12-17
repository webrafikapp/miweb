import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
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
  interactionTarget?: HTMLElement
  onShape?: (name: ShapeName) => void
}

export interface GalaxyHandle {
  dispose(): void
  setPaused(paused: boolean): void
}

export function createGalaxy(canvas: HTMLCanvasElement, opts: GalaxyOptions): GalaxyHandle {
  const { quality } = opts
  const N = quality.count
  const { shapes } = opts

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality.pixelRatio))
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x04060f)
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
    uMouse: { value: new THREE.Vector3(99, 99, 0) },
    uMS: { value: 0 },
    uSize: { value: quality.bloom ? 24 : 30 },
    uPR: { value: renderer.getPixelRatio() },
    uAlpha: { value: 1 },
    uC1: { value: new THREE.Color(0x22d3ee) },
    uC2: { value: new THREE.Color(0x8b5cf6) },
    uC3: { value: new THREE.Color(0xf0abfc) },
  }
  const material = new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const points = new THREE.Points(geo, material)
  points.frustumCulled = false
  const group = new THREE.Group()
  group.add(points)
  scene.add(group)

  // Bloom (glow) only on capable devices; light mode renders directly.
  const composer = quality.bloom ? new EffectComposer(renderer) : null
  const bloom = quality.bloom ? new UnrealBloomPass(new THREE.Vector2(256, 256), quality.bloom, 0.55, 0.08) : null
  if (composer && bloom) {
    composer.addPass(new RenderPass(scene, camera))
    composer.addPass(bloom)
  }
  const draw = (): void => (composer ? composer.render() : renderer.render(scene, camera))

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

  // --- pointer ---
  const target = opts.interactionTarget ?? canvas
  const mouse = new THREE.Vector2()
  const ray = new THREE.Raycaster()
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
  const hit = new THREE.Vector3()
  let inside = false
  const onMove = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect()
    mouse.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1)
    inside = true
  }
  const onLeave = () => {
    inside = false
  }
  target.addEventListener('pointermove', onMove, { passive: true })
  target.addEventListener('pointerdown', onMove, { passive: true })
  target.addEventListener('pointerleave', onLeave)
  const onUp = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') onLeave()
  }
  target.addEventListener('pointerup', onUp)
  target.addEventListener('pointercancel', onLeave)

  // --- sizing ---
  let mobile = false
  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    composer?.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    mobile = w < 768
    group.position.x = mobile ? 0 : 2.75
    group.position.y = mobile ? 1.7 : 0
    group.scale.setScalar(mobile ? 0.62 : 1)
    u.uAlpha.value = (mobile ? 0.75 : 1) * (quality.bloom ? 1 : 1.9)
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
  let px = 0
  let py = 0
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
    u.uMS.value = easeToward(u.uMS.value, inside ? 1 : 0, 3.7, elapsed)
    if (inside) {
      ray.setFromCamera(mouse, camera)
      if (ray.ray.intersectPlane(plane, hit)) {
        group.worldToLocal(hit)
        u.uMouse.value.copy(hit)
      }
    }
    px = easeToward(px, inside ? mouse.x : 0, 2.45, elapsed)
    py = easeToward(py, inside ? mouse.y : 0, 2.45, elapsed)
    const gal = current === 'galaxy'
    group.rotation.x = easeToward(group.rotation.x, (gal ? 0.95 : 0) - py * 0.3, 2.45, elapsed)
    group.rotation.y = gal
      ? group.rotation.y + elapsed * 0.18
      : easeToward(group.rotation.y, Math.sin(t * 0.5) * 0.2 + px * 0.4, 3.1, elapsed)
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
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerdown', onMove)
      target.removeEventListener('pointerleave', onLeave)
      target.removeEventListener('pointercancel', onLeave)
      target.removeEventListener('pointerup', onUp)
      geo.dispose()
      material.dispose()
      bloom?.dispose()
      composer?.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
