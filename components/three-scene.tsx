"use client"

import { useEffect, useRef } from "react"

type SceneVariant = "home" | "capabilities" | "logistics" | "marketplace" | "contact"

interface ThreeSceneProps {
  variant: SceneVariant
  className?: string
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const idle = (callback: () => void) => {
  const browserWindow = window as Window & {
    requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
    cancelIdleCallback?: (handle: number) => void
  }
  if (typeof browserWindow.requestIdleCallback === "function") {
    const handle = browserWindow.requestIdleCallback(callback, { timeout: 1400 })
    return () => browserWindow.cancelIdleCallback?.(handle)
  }

  const handle = window.setTimeout(callback, 220)
  return () => window.clearTimeout(handle)
}

const routeSets: Record<SceneVariant, [number, number, number][]> = {
  home: [
    [-3.45, -0.94, -0.45],
    [-2.35, -0.12, -0.16],
    [-1.05, -0.62, -0.05],
    [0.2, 0.42, 0.08],
    [1.45, -0.1, 0.18],
    [3.15, 0.84, -0.1],
  ],
  capabilities: [
    [-3.15, 1.2, -0.35],
    [-2.1, 0.26, -0.12],
    [-0.65, -0.34, 0.02],
    [0.65, 0.4, 0.1],
    [2.15, 0.13, -0.1],
    [3.18, 1.22, -0.3],
  ],
  logistics: [
    [-3.5, -0.82, -0.44],
    [-2.1, 0.3, -0.1],
    [-0.82, -0.6, 0.08],
    [0.42, 0.22, 0.12],
    [1.62, -0.28, 0.05],
    [3.3, 1.05, -0.28],
  ],
  marketplace: [
    [-3.05, 1.04, -0.34],
    [-1.9, 0.18, -0.1],
    [-0.52, 0.82, 0.04],
    [0.72, -0.08, 0.14],
    [2.06, 0.58, -0.08],
    [3.15, -0.02, -0.32],
  ],
  contact: [
    [-3.08, -0.36, -0.38],
    [-1.86, 0.58, -0.08],
    [-0.48, -0.1, 0.08],
    [0.86, 0.72, 0.12],
    [2.02, -0.08, -0.08],
    [3.2, 0.82, -0.32],
  ],
}

const sceneSettings: Record<SceneVariant, { x: number; y: number; scale: number; globeX: number; accent: number }> = {
  home: { x: 1.82, y: -0.05, scale: 0.76, globeX: -1.18, accent: 0xffa45d },
  capabilities: { x: 1.76, y: -0.04, scale: 0.73, globeX: -1.12, accent: 0x78edff },
  logistics: { x: 1.92, y: -0.02, scale: 0.8, globeX: -1.26, accent: 0xffa45d },
  marketplace: { x: 1.78, y: -0.05, scale: 0.75, globeX: -1.14, accent: 0xffbe78 },
  contact: { x: 2.04, y: -0.28, scale: 0.58, globeX: -1.02, accent: 0x78edff },
}

const disposeMaterial = (material: unknown) => {
  if (Array.isArray(material)) {
    material.forEach((entry) => disposeMaterial(entry))
    return
  }
  if (material && typeof material === "object" && "dispose" in material) {
    ;(material as { dispose: () => void }).dispose()
  }
}

export function ThreeScene({ variant, className = "" }: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches
    const smallViewport = window.innerWidth < 768
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }).connection
    const constrainedNetwork = Boolean(
      connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g",
    )

    const setFallback = () => {
      container.dataset.webglState = "fallback"
    }

    if (reducedMotion || coarsePointer || smallViewport || constrainedNetwork) {
      setFallback()
      return
    }

    const testContext = canvas.getContext("webgl2") || canvas.getContext("webgl")
    if (!testContext) {
      setFallback()
      return
    }

    let disposed = false
    let frame = 0
    let renderer: import("three").WebGLRenderer | null = null
    let scene: import("three").Scene | null = null
    let resizeObserver: ResizeObserver | null = null
    let intersectionObserver: IntersectionObserver | null = null
    let modelRoot: import("three").Group | null = null
    let modelMeshes: Record<string, import("three").Object3D> = {}
    let world: import("three").Group | null = null
    let routeGroup: import("three").Group | null = null
    let routeCurve: import("three").CatmullRomCurve3 | null = null
    let beacon: import("three").Mesh | null = null
    let beaconRing: import("three").Mesh | null = null
    let globeGroup: import("three").Group | null = null
    let orbitalGroup: import("three").Group | null = null
    let cargoGroup: import("three").Group | null = null
    let particleField: import("three").Points | null = null
    let isVisible = true
    let lastFrame = performance.now()
    let slowFrames = 0
    let scrollQueued = false
    let scrollProgress = 0
    let pointerX = 0
    let pointerY = 0
    let targetPointerX = 0
    let targetPointerY = 0

    const dispose = () => {
      if (disposed) return
      disposed = true
      window.cancelAnimationFrame(frame)
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      scene?.traverse((object) => {
        const mesh = object as import("three").Mesh
        mesh.geometry?.dispose()
        disposeMaterial(mesh.material)
      })
      renderer?.dispose()
      renderer?.forceContextLoss()
      renderer = null
      scene = null
      container.dataset.webglState = "fallback"
    }

    const onScroll = () => {
      if (scrollQueued) return
      scrollQueued = true
      window.requestAnimationFrame(() => {
        scrollQueued = false
        scrollProgress = clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1)
      })
    }

    const onPointerMove = (event: PointerEvent) => {
      targetPointerX = clamp((event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2, -1, 1)
      targetPointerY = clamp((event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2, -1, 1)
    }

    const onPointerLeave = () => {
      targetPointerX = 0
      targetPointerY = 0
    }

    const start = async () => {
      try {
        const THREE = await import("three")
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js")
        if (disposed) return

        const settings = sceneSettings[variant]
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
          precision: "mediump",
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.14
        renderer.setClearColor(0x000000, 0)

        scene = new THREE.Scene()
        scene.fog = new THREE.FogExp2(0x071a2c, 0.035)
        const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100)
        camera.position.set(0.15, 0.22, 8.5)
        camera.lookAt(0.26, 0.05, 0)

        world = new THREE.Group()
        world.name = "RoseCityLogisticsWorld"
        scene.add(world)

        const hemisphere = new THREE.HemisphereLight(0xb7ecff, 0x081526, 2.4)
        scene.add(hemisphere)
        const keyLight = new THREE.DirectionalLight(0xffd3a9, 4.2)
        keyLight.position.set(4.8, 5.8, 5.5)
        scene.add(keyLight)
        const rimLight = new THREE.DirectionalLight(0x50dfff, 3.2)
        rimLight.position.set(-5, 2.2, 4.5)
        scene.add(rimLight)
        const cyanPoint = new THREE.PointLight(0x29d9ff, 16, 8, 2)
        cyanPoint.position.set(-1.9, 0.8, 2.4)
        scene.add(cyanPoint)
        const warmPoint = new THREE.PointLight(settings.accent, 13, 7, 2)
        warmPoint.position.set(2.1, 1.6, 2.2)
        scene.add(warmPoint)

        const atmosphere = new THREE.Mesh(
          new THREE.SphereGeometry(2.7, 18, 14),
          new THREE.MeshBasicMaterial({
            color: 0x22bfe7,
            transparent: true,
            opacity: 0.045,
            side: THREE.BackSide,
            depthWrite: false,
          }),
        )
        atmosphere.position.set(1.12, 0.08, -1.15)
        world.add(atmosphere)

        const grid = new THREE.GridHelper(9, 22, 0x64ddff, 0x24485f)
        grid.position.set(0.46, -1.43, -0.82)
        grid.rotation.z = -0.018
        const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material]
        gridMaterials.forEach((material) => {
          material.transparent = true
          material.opacity = material === gridMaterials[0] ? 0.26 : 0.08
          material.depthWrite = false
        })
        world.add(grid)

        const platform = new THREE.Mesh(
          new THREE.BoxGeometry(3.8, 0.08, 1.85),
          new THREE.MeshStandardMaterial({ color: 0x0b2538, metalness: 0.7, roughness: 0.3, transparent: true, opacity: 0.92 }),
        )
        platform.position.set(1.12, -1.28, 0.12)
        world.add(platform)
        const platformEdge = new THREE.LineSegments(
          new THREE.EdgesGeometry(platform.geometry),
          new THREE.LineBasicMaterial({ color: 0x71e7ff, transparent: true, opacity: 0.36 }),
        )
        platformEdge.position.copy(platform.position)
        world.add(platformEdge)

        const loader = new GLTFLoader()
        const gltf = await loader.loadAsync("/models/rose-city-crate.glb")
        if (disposed || !world) return

        modelRoot = gltf.scene
        modelRoot.scale.setScalar(settings.scale)
        modelRoot.position.set(settings.x, settings.y, 0.2)
        modelRoot.rotation.y = -0.38
        modelRoot.traverse((object) => {
          if (object.name) modelMeshes[object.name] = object
          const mesh = object as import("three").Mesh
          if (mesh.isMesh && mesh.material && !Array.isArray(mesh.material)) {
            const material = mesh.material as import("three").MeshStandardMaterial
            material.metalness = Math.min(0.72, material.metalness + 0.18)
            material.roughness = Math.max(0.25, material.roughness - 0.06)
          }
        })
        world.add(modelRoot)

        const createCargoCase = (color: number, position: [number, number, number], scale: number) => {
          const cargo = new THREE.Group()
          const body = new THREE.Mesh(
            new THREE.BoxGeometry(0.78 * scale, 0.56 * scale, 0.66 * scale),
            new THREE.MeshStandardMaterial({ color, metalness: 0.38, roughness: 0.34 }),
          )
          cargo.add(body)
          const edge = new THREE.LineSegments(
            new THREE.EdgesGeometry(body.geometry),
            new THREE.LineBasicMaterial({ color: 0x9fefff, transparent: true, opacity: 0.3 }),
          )
          cargo.add(edge)
          const strapMaterial = new THREE.MeshStandardMaterial({ color: 0x10283b, metalness: 0.56, roughness: 0.28 })
          const strap = new THREE.Mesh(new THREE.BoxGeometry(0.045 * scale, 0.59 * scale, 0.7 * scale), strapMaterial)
          strap.position.x = 0.12 * scale
          cargo.add(strap)
          const plate = new THREE.Mesh(
            new THREE.BoxGeometry(0.26 * scale, 0.12 * scale, 0.012),
            new THREE.MeshBasicMaterial({ color: 0xcdf7ff, transparent: true, opacity: 0.9 }),
          )
          plate.position.set(-0.18 * scale, 0.02 * scale, 0.34 * scale)
          cargo.add(plate)
          cargo.position.set(...position)
          return cargo
        }

        cargoGroup = new THREE.Group()
        cargoGroup.name = "secondaryFreight"
        cargoGroup.add(createCargoCase(0xb96d43, [0.08, -0.84, -0.62], 0.88))
        cargoGroup.add(createCargoCase(0x2c7890, [2.08, -0.83, -0.56], 0.74))
        cargoGroup.add(createCargoCase(0x647c58, [2.38, -0.22, -0.7], 0.62))
        cargoGroup.position.x = settings.x - 1.48
        world.add(cargoGroup)

        globeGroup = new THREE.Group()
        globeGroup.name = "routeGlobe"
        globeGroup.position.set(settings.globeX, 0.02, -0.82)
        const globeMaterial = new THREE.MeshBasicMaterial({ color: 0x5ddfff, wireframe: true, transparent: true, opacity: 0.16 })
        globeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.25, 18, 12), globeMaterial))
        const latitude = new THREE.Mesh(
          new THREE.TorusGeometry(1.26, 0.012, 5, 64),
          new THREE.MeshBasicMaterial({ color: 0xa6f5ff, transparent: true, opacity: 0.62 }),
        )
        latitude.rotation.x = Math.PI / 2
        globeGroup.add(latitude)
        const longitude = new THREE.Mesh(
          new THREE.TorusGeometry(1.27, 0.009, 5, 64),
          new THREE.MeshBasicMaterial({ color: 0x5ddfff, transparent: true, opacity: 0.42 }),
        )
        longitude.rotation.y = Math.PI / 2
        globeGroup.add(longitude)
        const globeHalo = new THREE.Mesh(
          new THREE.RingGeometry(1.42, 1.47, 64),
          new THREE.MeshBasicMaterial({ color: 0x34c9ed, transparent: true, opacity: 0.22, side: THREE.DoubleSide }),
        )
        globeHalo.rotation.x = Math.PI / 2.4
        globeGroup.add(globeHalo)
        world.add(globeGroup)

        const points = routeSets[variant].map(([x, y, z]) => new THREE.Vector3(x, y, z))
        routeCurve = new THREE.CatmullRomCurve3(points, false, "centripetal", 0.5)
        routeGroup = new THREE.Group()
        routeGroup.name = "aerialRouteNetwork"
        routeGroup.position.set(0.1, 0.14, -0.25)
        world.add(routeGroup)

        const routeMaterial = new THREE.MeshBasicMaterial({ color: 0x62e2ff, transparent: true, opacity: 0.72 })
        const routeGlowMaterial = new THREE.MeshBasicMaterial({ color: 0x278eae, transparent: true, opacity: 0.14 })
        const routeTube = new THREE.Mesh(new THREE.TubeGeometry(routeCurve, 42, 0.015, 6, false), routeMaterial)
        const routeGlow = new THREE.Mesh(new THREE.TubeGeometry(routeCurve, 42, 0.052, 5, false), routeGlowMaterial)
        routeGroup.add(routeGlow, routeTube)

        const secondRoute = new THREE.CatmullRomCurve3(
          [
            new THREE.Vector3(-3.22, 1.18, -0.68),
            new THREE.Vector3(-1.55, 0.68, -0.52),
            new THREE.Vector3(0.35, 1.18, -0.44),
            new THREE.Vector3(2.88, 0.55, -0.48),
          ],
          false,
          "centripetal",
          0.5,
        )
        routeGroup.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(secondRoute, 28, 0.009, 5, false),
            new THREE.MeshBasicMaterial({ color: settings.accent, transparent: true, opacity: 0.46 }),
          ),
        )

        const nodeMaterial = new THREE.MeshStandardMaterial({ color: 0x9df2ff, emissive: 0x22758a, emissiveIntensity: 1.8, metalness: 0.25, roughness: 0.22 })
        points.forEach((point, index) => {
          const node = new THREE.Mesh(new THREE.IcosahedronGeometry(index === 0 || index === points.length - 1 ? 0.085 : 0.055, 1), nodeMaterial)
          node.position.copy(point)
          routeGroup?.add(node)
        })

        beacon = new THREE.Mesh(
          new THREE.SphereGeometry(0.1, 12, 12),
          new THREE.MeshStandardMaterial({ color: settings.accent, emissive: settings.accent, emissiveIntensity: 2.6, metalness: 0.15, roughness: 0.2 }),
        )
        beacon.name = "routeBeacon"
        routeGroup.add(beacon)
        beaconRing = new THREE.Mesh(
          new THREE.RingGeometry(0.13, 0.17, 32),
          new THREE.MeshBasicMaterial({ color: settings.accent, transparent: true, opacity: 0.76, side: THREE.DoubleSide }),
        )
        beaconRing.rotation.x = Math.PI / 2
        routeGroup.add(beaconRing)

        orbitalGroup = new THREE.Group()
        orbitalGroup.name = "cargoOrbitals"
        orbitalGroup.position.set(settings.x, 0.02, 0.05)
        const orbitalOne = new THREE.Mesh(
          new THREE.TorusGeometry(1.68, 0.012, 6, 88),
          new THREE.MeshBasicMaterial({ color: 0x5de2ff, transparent: true, opacity: 0.55 }),
        )
        orbitalOne.rotation.set(0.98, 0.2, -0.22)
        const orbitalTwo = new THREE.Mesh(
          new THREE.TorusGeometry(1.42, 0.009, 6, 88),
          new THREE.MeshBasicMaterial({ color: settings.accent, transparent: true, opacity: 0.48 }),
        )
        orbitalTwo.rotation.set(-0.56, 0.85, 0.35)
        orbitalGroup.add(orbitalOne, orbitalTwo)
        world.add(orbitalGroup)

        const particlePositions = new Float32Array(84 * 3)
        for (let index = 0; index < 84; index += 1) {
          const angle = index * 2.39996
          const radius = 2.8 + (index % 7) * 0.24
          particlePositions[index * 3] = Math.cos(angle) * radius
          particlePositions[index * 3 + 1] = ((index % 11) - 5) * 0.32
          particlePositions[index * 3 + 2] = -1.4 - (index % 5) * 0.25
        }
        const particleGeometry = new THREE.BufferGeometry()
        particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3))
        particleField = new THREE.Points(
          particleGeometry,
          new THREE.PointsMaterial({ color: 0x87ecff, size: 0.035, transparent: true, opacity: 0.52, sizeAttenuation: true }),
        )
        particleField.name = "atmosphericParticles"
        world.add(particleField)

        if (variant === "capabilities") {
          const cargoLight = new THREE.Mesh(
            new THREE.BoxGeometry(0.58, 0.012, 0.42),
            new THREE.MeshBasicMaterial({ color: 0x7befff, transparent: true, opacity: 0.76 }),
          )
          cargoLight.position.set(settings.x, 0.52, 0.24)
          world.add(cargoLight)
        }

        const updateSize = () => {
          const rect = container.getBoundingClientRect()
          renderer?.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false)
          camera.aspect = Math.max(1, rect.width) / Math.max(1, rect.height)
          camera.updateProjectionMatrix()
        }

        resizeObserver = new ResizeObserver(updateSize)
        resizeObserver.observe(container)
        updateSize()

        intersectionObserver = new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting
          },
          { rootMargin: "160px" },
        )
        intersectionObserver.observe(container)

        const startTime = performance.now()
        const render = (now: number) => {
          if (disposed || !renderer || !scene || !world) return
          frame = window.requestAnimationFrame(render)
          if (!isVisible || document.visibilityState === "hidden") return

          const delta = now - lastFrame
          lastFrame = now
          if (delta > 30) slowFrames += 1
          else slowFrames = Math.max(0, slowFrames - 1)
          if (slowFrames > 18 && now - startTime > 4500) {
            dispose()
            return
          }

          pointerX += (targetPointerX - pointerX) * 0.055
          pointerY += (targetPointerY - pointerY) * 0.055
          const elapsed = (now - startTime) * 0.001
          const routeProgress = (elapsed * 0.038 + scrollProgress * 0.42) % 1

          world.rotation.y += (pointerX * 0.048 - world.rotation.y) * 0.035
          world.rotation.x += (pointerY * 0.028 - world.rotation.x) * 0.035
          world.position.y = Math.sin(elapsed * 0.34) * 0.022 - scrollProgress * 0.08

          if (modelRoot) {
            modelRoot.rotation.y += (pointerX * 0.14 - modelRoot.rotation.y + 0.38) * 0.028
            modelRoot.rotation.x += (-pointerY * 0.07 - modelRoot.rotation.x) * 0.028
            modelRoot.position.y = settings.y + Math.sin(elapsed * 0.72) * 0.065
            if (variant === "capabilities") {
              const shell = modelMeshes.crateShell
              const lid = modelMeshes.crateLid
              if (shell) shell.position.x = Math.sin(elapsed * 0.7) * 0.055
              if (lid) lid.position.y = 1.34 + Math.sin(elapsed * 0.7) * 0.09
            }
            if (variant === "marketplace") {
              const label = modelMeshes.crateDestinationLabel
              if (label) label.rotation.z = Math.sin(elapsed * 0.8) * 0.05
            }
          }

          if (globeGroup) {
            globeGroup.rotation.y = elapsed * 0.08 + pointerX * 0.16
            globeGroup.rotation.x = pointerY * 0.08
          }
          if (routeGroup && routeCurve) {
            routeGroup.rotation.z = Math.sin(elapsed * 0.18) * 0.012
            const routePoint = routeCurve.getPointAt(routeProgress)
            beacon?.position.copy(routePoint)
            beaconRing?.position.copy(routePoint)
            if (beacon) beacon.scale.setScalar(0.86 + Math.sin(elapsed * 3) * 0.16)
            if (beaconRing) {
              beaconRing.scale.setScalar(1 + (Math.sin(elapsed * 2.5) * 0.12 + 0.14))
              beaconRing.rotation.z += 0.025
            }
          }
          if (orbitalGroup) {
            orbitalGroup.rotation.y = elapsed * 0.08 + pointerX * 0.08
            orbitalGroup.rotation.x = Math.sin(elapsed * 0.32) * 0.04 + pointerY * 0.06
          }
          if (cargoGroup) {
            cargoGroup.rotation.y = pointerX * -0.12
            cargoGroup.position.y = Math.sin(elapsed * 0.65) * 0.025
          }
          if (particleField) {
            particleField.rotation.y = elapsed * 0.014
            particleField.rotation.x = Math.sin(elapsed * 0.15) * 0.025
          }

          renderer.render(scene, camera)
        }

        container.dataset.webglState = "ready"
        frame = window.requestAnimationFrame(render)
      } catch {
        setFallback()
      }
    }

    const cancelIdle = idle(start)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerleave", onPointerLeave, { passive: true })

    return () => {
      cancelIdle()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerleave", onPointerLeave)
      dispose()
    }
  }, [variant])

  return (
    <div ref={containerRef} className={`webgl-scene ${className}`} data-webgl-state="loading" aria-hidden="true">
      <canvas ref={canvasRef} className="webgl-canvas" />
      <div className={`webgl-fallback webgl-fallback-${variant}`}>
        <span className="webgl-fallback-orbit webgl-fallback-orbit-one" />
        <span className="webgl-fallback-orbit webgl-fallback-orbit-two" />
        <span className="webgl-fallback-grid" />
      </div>
    </div>
  )
}
