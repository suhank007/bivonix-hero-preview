import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// ── World constants ───────────────────────────────────────────────────────────
const MOBILE = typeof window !== 'undefined' && window.innerWidth < 768
const DATA_NODES    = MOBILE ? 28 : 46
const DIGITAL_NODES = MOBILE ? 20 : 32
const MAX_DIST      = 4.8
const MAX_LINES     = 300

function lerp(a, b, t) { return a + (b - a) * t }

export default function ThreeBackground({ activeWorld = 'data' }) {
  const canvasRef  = useRef(null)
  const worldRef   = useRef(activeWorld)   // synced via separate effect — no scene teardown

  // Sync world ref without re-running the main effect
  useEffect(() => { worldRef.current = activeWorld }, [activeWorld])

  // ── Main Three.js effect (runs once) ─────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // ── Renderer ────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)

    // ── Scene & Camera ───────────────────────────────────────────────────────
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x000000)
    scene.fog = new THREE.Fog(0x000000, 30, 80)

    const camera = new THREE.PerspectiveCamera(55, canvas.offsetWidth / canvas.offsetHeight, 0.1, 200)
    camera.position.set(0, 0, 10)

    // ── Lights ───────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.28))
    const lightBlue = new THREE.PointLight(0x3B82F6, 1.4, 70)
    lightBlue.position.set(8, 5, 5)
    scene.add(lightBlue)
    const lightPurple = new THREE.PointLight(0x8B5CF6, 0.8, 70)
    lightPurple.position.set(-8, -5, -5)
    scene.add(lightPurple)
    const lightPink = new THREE.PointLight(0xEC4899, 0, 60)   // starts off, fades in for digital
    lightPink.position.set(0, 4, 3)
    scene.add(lightPink)

    // ── Stars ────────────────────────────────────────────────────────────────
    const STAR_N = 1800
    const starPos = new Float32Array(STAR_N * 3)
    for (let i = 0; i < STAR_N; i++) {
      starPos[i*3]   = (Math.random()-.5) * 120
      starPos[i*3+1] = (Math.random()-.5) * 90
      starPos[i*3+2] = (Math.random()-.5) * 90
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({ size:.055, color: 0xffffff, transparent:true, opacity:.5, sizeAttenuation:true })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // ── ── ── DATA WORLD ── ── ──────────────────────────────────────────────

    // Data network nodes
    const dataMats = []
    const dataNodes = Array.from({ length: DATA_NODES }, (_, i) => {
      const isViolet = i % 4 === 0
      const geo = new THREE.SphereGeometry(isViolet ? 0.1 : 0.07, 7, 7)
      const mat = new THREE.MeshStandardMaterial({
        color: isViolet ? 0x8B5CF6 : 0x3B82F6,
        emissive: isViolet ? 0x8B5CF6 : 0x3B82F6,
        emissiveIntensity: 2.6,
        transparent: true, opacity: 1,
      })
      dataMats.push(mat)
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set((Math.random()-.5)*22, (Math.random()-.5)*12, (Math.random()-.5)*8-2)
      mesh.userData = { origin: mesh.position.clone(), phase: Math.random()*Math.PI*2, speed: Math.random()*.14+.04, ampX: Math.random()*.35+.1, ampY: Math.random()*.55+.12, maxOp: 1, maxEmissive: 2.6 }
      scene.add(mesh)
      return mesh
    })

    // Data edges
    const edgePos  = new Float32Array(MAX_LINES * 6)
    const edgeAttr = new THREE.BufferAttribute(edgePos, 3)
    edgeAttr.setUsage(THREE.DynamicDrawUsage)
    const edgeGeo  = new THREE.BufferGeometry()
    edgeGeo.setAttribute('position', edgeAttr)
    edgeGeo.setDrawRange(0, 0)
    const edgeMat  = new THREE.LineBasicMaterial({ color: 0x3B82F6, transparent: true, opacity: .16 })
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat)
    scene.add(edgeLines)

    // Icosahedron (data world)
    const icoGroup = new THREE.Group()
    icoGroup.position.set(4.5, .5, -7)
    const icoOutGeo = new THREE.IcosahedronGeometry(3.4, 1)
    const icoOutMat = new THREE.MeshBasicMaterial({ color: 0x4F46E5, wireframe:true, transparent:true, opacity:.09 })
    const icoOut = new THREE.Mesh(icoOutGeo, icoOutMat)
    icoGroup.add(icoOut)
    const icoInGeo = new THREE.IcosahedronGeometry(2.1, 1)
    const icoInMat = new THREE.MeshStandardMaterial({ color: 0x7C3AED, emissive: 0x7C3AED, emissiveIntensity:.5, wireframe:true, transparent:true, opacity:.14 })
    const icoIn = new THREE.Mesh(icoInGeo, icoInMat)
    icoGroup.add(icoIn)
    scene.add(icoGroup)

    // Torus ring — data flow (data world)
    const torusGeo = new THREE.TorusGeometry(2.2, .28, 8, 40)
    const torusMat = new THREE.MeshStandardMaterial({ color:0x06B6D4, emissive:0x06B6D4, emissiveIntensity:.6, wireframe:true, transparent:true, opacity:.14 })
    const torus = new THREE.Mesh(torusGeo, torusMat)
    torus.position.set(-5.5, 1.2, -9)
    scene.add(torus)

    // Grid floor (data world)
    const grid = new THREE.GridHelper(70, 70, 0x0A1628, 0x060F1C)
    grid.position.y = -6.5
    scene.add(grid)
    grid.material.transparent = true
    grid.material.opacity = 1

    const dataWorldObjects = [icoGroup, torus, grid, edgeLines, ...dataNodes]

    // ── ── ── DIGITAL WORLD ── ── ──────────────────────────────────────────

    // Torus Knot — digital centerpiece
    const knotGeo = new THREE.TorusKnotGeometry(2.8, .32, 140, 16, 2, 3)
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xEC4899, emissive: 0xEC4899, emissiveIntensity: .7,
      wireframe: true, transparent: true, opacity: 0,
    })
    const knot = new THREE.Mesh(knotGeo, knotMat)
    knot.position.set(1, 0, -5)
    knot.userData = { maxOp: .22, maxEmissive: .7 }
    scene.add(knot)

    // Flowing tubes (digital world)
    const makeTube = (points, color, maxOp) => {
      const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)))
      const geo   = new THREE.TubeGeometry(curve, 60, .06, 8, false)
      const mat   = new THREE.MeshStandardMaterial({
        color, emissive: color, emissiveIntensity: .5, transparent: true, opacity: 0,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.userData = { maxOp, maxEmissive: .5, geo, mat }
      scene.add(mesh)
      return mesh
    }
    const tube1 = makeTube([[-10,-3,-4],[-6,2,-3],[-2,-1,-2],[3,3,-4],[8,0,-6]], 0xA78BFA, .55)
    const tube2 = makeTube([[-8,3,-6],[-3,-2,-4],[2,4,-5],[7,-3,-7]], 0xEC4899, .4)
    const tube3 = makeTube([[9,4,-5],[4,-3,-3],[0,2,-4],[-5,-4,-6],[-9,1,-8]], 0x10B981, .35)

    // Digital nodes (colorful)
    const digitalColors = [0xEC4899, 0xA78BFA, 0x10B981, 0xF59E0B, 0x06B6D4]
    const digitalNodes = Array.from({ length: DIGITAL_NODES }, (_, i) => {
      const c = digitalColors[i % digitalColors.length]
      const geo = new THREE.SphereGeometry(.09, 7, 7)
      const mat = new THREE.MeshStandardMaterial({
        color: c, emissive: c, emissiveIntensity: 2.4, transparent: true, opacity: 0,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set((Math.random()-.5)*26, (Math.random()-.5)*14, (Math.random()-.5)*8-2)
      mesh.userData = {
        origin: mesh.position.clone(),
        phase: Math.random()*Math.PI*2, speed: Math.random()*.12+.04,
        ampX: Math.random()*.4+.1, ampY: Math.random()*.6+.12,
        maxOp: 1, maxEmissive: 2.4
      }
      scene.add(mesh)
      return mesh
    })

    // Digital UI frames (floating wireframe panels)
    const frames = [
      { pos: [-4, 2, -3.5], size: [3.2, 2.1, .05], color: 0x10B981, maxOp: .16 },
      { pos: [ 3.5,-2.5,-4.5], size: [2.8, 1.6, .05], color: 0xA78BFA, maxOp: .16 },
      { pos: [-1, 3.5, -5],  size: [5.0,  .08, .05], color: 0xEC4899, maxOp: .3 },
      { pos: [ 0, -4, -6],   size: [1.4, 0.9, .05], color: 0xF59E0B, maxOp: .18 },
    ].map(f => {
      const geo = new THREE.BoxGeometry(...f.size)
      const mat = new THREE.MeshStandardMaterial({ color: f.color, emissive: f.color, emissiveIntensity: .4, wireframe: true, transparent: true, opacity: 0 })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...f.pos)
      mesh.userData = { maxOp: f.maxOp, maxEmissive: .4, originY: f.pos[1] }
      scene.add(mesh)
      return mesh
    })

    // Large sphere (digital background anchor)
    const sphereGeo = new THREE.SphereGeometry(4.5, 32, 32)
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0xA78BFA, wireframe: true, transparent: true, opacity: 0 })
    const sphere = new THREE.Mesh(sphereGeo, sphereMat)
    sphere.position.set(-4, 0, -12)
    sphere.userData = { maxOp: .06 }
    scene.add(sphere)

    const digitalWorldObjects = [knot, tube1, tube2, tube3, sphere, ...digitalNodes, ...frames]

    // ── Mouse parallax ────────────────────────────────────────────────────────
    const mouse   = { x: 0, y: 0 }
    const camLerp = { x: 0, y: 0 }
    const onMouse = e => {
      mouse.x =  (e.clientX / window.innerWidth  - .5) * 2 * .55
      mouse.y = -(e.clientY / window.innerHeight - .5) * 2 * .32
    }
    window.addEventListener('mousemove', onMouse, { passive: true })

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize, { passive: true })

    // ── Helpers ───────────────────────────────────────────────────────────────
    const tmpA = new THREE.Vector3()
    const tmpB = new THREE.Vector3()
    const clock = new THREE.Clock()

    // World transition alpha: 0 = full data, 1 = full digital
    let da = 0

    // Fade helper: sets opacity and emissiveIntensity based on alpha
    const applyAlpha = (obj, a) => {
      if (!obj) return
      const mop = obj.userData.maxOp ?? 1
      const memi = obj.userData.maxEmissive
      if (obj.material) {
        obj.material.opacity = a * mop
        if (memi !== undefined) obj.material.emissiveIntensity = a * memi
      }
      if (obj.isGroup) {
        obj.children.forEach(c => {
          if (c.material) {
            const cop = c.userData?.maxOp ?? (c === icoOut ? .09 : .14)
            c.material.opacity = a * cop
            if (c.material.emissiveIntensity !== undefined && c !== icoOut)
              c.material.emissiveIntensity = a * .5
          }
        })
      }
      obj.visible = a > 0.005
    }

    // Shared edgeMat for data nodes — control via edgeMat.opacity directly
    const applyEdgeMat = (a) => { edgeMat.opacity = a * .16; edgeLines.visible = a > .01 }
    const applyGridMat = (a) => { grid.material.opacity = a; grid.visible = a > .01 }

    // ── Animation loop ────────────────────────────────────────────────────────
    let raf
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const t = clock.getElapsedTime()

      // World transition
      const target = worldRef.current === 'digital' ? 1 : 0
      da += (target - da) * .028    // ~2 second smooth transition

      const dataA    = 1 - da
      const digitalA = da

      // ── Stars (always on, subtle color shift) ──
      stars.rotation.y = t * .008
      stars.rotation.x = t * .004
      const sc = new THREE.Color()
      sc.lerpColors(new THREE.Color(0xffffff), new THREE.Color(0xffd4ec), da)
      starMat.color.copy(sc)

      // ── Dynamic lights ──
      lightBlue.intensity   = lerp(1.4, .4, da)
      lightPurple.intensity = lerp(.8, .3, da)
      lightPink.intensity   = lerp(0, 1.0, da)

      // ── DATA WORLD ──
      dataNodes.forEach(n => {
        const ud = n.userData
        n.mesh = n   // node IS the mesh
        n.position.x = ud.origin.x + Math.cos(t * ud.speed       + ud.phase) * ud.ampX
        n.position.y = ud.origin.y + Math.sin(t * ud.speed * .7  + ud.phase) * ud.ampY
        if (n.material) {
          n.material.opacity = dataA
          n.material.emissiveIntensity = dataA * ud.maxEmissive
        }
        n.visible = dataA > .005
      })
      applyEdgeMat(dataA)
      applyGridMat(dataA)
      applyAlpha(icoGroup, dataA)
      applyAlpha(torus, dataA)

      // Rebuild data edges
      if (dataA > .01) {
        let c = 0
        for (let i = 0; i < DATA_NODES - 1 && c < MAX_LINES; i++) {
          tmpA.copy(dataNodes[i].position)
          for (let j = i+1; j < DATA_NODES && c < MAX_LINES; j++) {
            tmpB.copy(dataNodes[j].position)
            if (tmpA.distanceTo(tmpB) < MAX_DIST) {
              edgePos[c*6]   = tmpA.x; edgePos[c*6+1] = tmpA.y; edgePos[c*6+2] = tmpA.z
              edgePos[c*6+3] = tmpB.x; edgePos[c*6+4] = tmpB.y; edgePos[c*6+5] = tmpB.z
              c++
            }
          }
        }
        edgeAttr.needsUpdate = true
        edgeGeo.setDrawRange(0, c * 2)
      }

      // Icosahedron rotation
      icoOut.rotation.x = t * .10; icoOut.rotation.y = t * .07
      icoIn.rotation.x  = -t* .08; icoIn.rotation.y  = t * .11
      torus.rotation.x  = t * .18; torus.rotation.z  = t * .06

      // ── DIGITAL WORLD ──
      applyAlpha(knot,    digitalA)
      applyAlpha(tube1,   digitalA)
      applyAlpha(tube2,   digitalA)
      applyAlpha(tube3,   digitalA)
      applyAlpha(sphere,  digitalA)

      knot.rotation.x   = t * .08
      knot.rotation.y   = t * .12
      sphere.rotation.y = t * .04

      digitalNodes.forEach(n => {
        const ud = n.userData
        n.position.x = ud.origin.x + Math.cos(t * ud.speed       + ud.phase) * ud.ampX
        n.position.y = ud.origin.y + Math.sin(t * ud.speed * .75  + ud.phase) * ud.ampY
        if (n.material) {
          n.material.opacity = digitalA
          n.material.emissiveIntensity = digitalA * ud.maxEmissive
        }
        n.visible = digitalA > .005
      })

      frames.forEach((f, i) => {
        f.position.y = f.userData.originY + Math.sin(t * .4 + i * 1.3) * .28
        f.rotation.y = Math.sin(t * .25 + i) * .14
        applyAlpha(f, digitalA)
      })

      // ── Camera parallax ──
      camLerp.x += (mouse.x - camLerp.x) * .04
      camLerp.y += (mouse.y - camLerp.y) * .04
      camera.position.x = camLerp.x
      camera.position.y = camLerp.y
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }
    tick()

    // ── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      dataNodes.forEach(n => { n.geometry.dispose(); n.material.dispose() })
      digitalNodes.forEach(n => { n.geometry.dispose(); n.material.dispose() })
      frames.forEach(f => { f.userData.geo?.dispose(); f.userData.mat?.dispose(); f.geometry?.dispose(); f.material?.dispose() })
      ;[starGeo, edgeGeo, icoOutGeo, icoInGeo, torusGeo, knotGeo, sphereGeo,
        tube1.userData.geo, tube2.userData.geo, tube3.userData.geo].forEach(g => g?.dispose())
      ;[starMat, edgeMat, icoOutMat, icoInMat, torusMat, knotMat, sphereMat,
        tube1.userData.mat, tube2.userData.mat, tube3.userData.mat].forEach(m => m?.dispose())
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', display:'block', zIndex:0, pointerEvents:'none' }}
    />
  )
}
