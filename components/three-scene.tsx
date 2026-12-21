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

export function ThreeScene({ variant, className = "" }: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }).connection
    const constrainedNetwork = Boolean(
      connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g",
    )

    const setFallback = () => {
      container.dataset.webglState = "fallback"
    }

    if (reducedMotion || coarsePointer || constrainedNetwork) {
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
    let resizeObserver: ResizeObserver | null = null
    let intersectionObserver: IntersectionObserver | null = null
    let modelRoot: import("three").Group | null = null
    let modelMeshes: Record<string, import("three").Object3D> = {}
    let networkGroup: import("three").Group | null = null
    let beacon: import("three").Mesh | null = null
    let isVisible = true
    let lastFrame = performance.now()
    let slowFrames = 0
    let scrollQueued = false
    let pointerQueued = false
    let scrollProgress = 0
    let pointerX = 0
    let pointerY = 0
    let targetPointerX = 0
    let targetPointerY = 0
    let width = 1
    let height = 1

    const dispose = () => {
      if (disposed) return
      disposed = true
      window.cancelAnimationFrame(frame)
      renderer?.dispose()
      renderer = null
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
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
      if (pointerQueued) return
      pointerQueued = true
      window.requestAnimationFrame(() => {
        pointerQueued = false
      })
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

        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
          precision: "mediump",
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.08

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
        camera.position.set(0.25, 0.4, 8.2)
        camera.lookAt(0, 0.15, 0)

        const world = new THREE.Group()
        world.name = "RoseCityWorld"
        scene.add(world)

        scene.add(new THREE.HemisphereLight(0xbfe7ff, 0x14283a, 2.3))
        const keyLight = new THREE.DirectionalLight(0xffe1c1, 3.1)
        keyLight.position.set(4, 5, 5)
        scene.add(keyLight)
        const fillLight = new THREE.DirectionalLight(0x56c9ff, 1.6)
        fillLight.position.set(-4, 1, 3)
        scene.add(fillLight)

        const loader = new GLTFLoader()
        const gltf = await loader.loadAsync("/models/rose-city-crate.glb")
        if (disposed) return

        modelRoot = gltf.scene
        modelRoot.scale.setScalar(variant === "contact" ? 0.56 : 0.64)
        modelRoot.position.set(variant === "contact" ? 2.05 : 0.98, variant === "contact" ? -0.38 : -0.05, 0)
        modelRoot.rotation.y = -0.4
        modelRoot.traverse((object) => {
          if (object.name) modelMeshes[object.name] = object
        })
        world.add(modelRoot)

        const routes: Record<SceneVariant, [number, number, number][]> = {
          home: [[-3.2, -1.3, -0.2], [-1.8, -0.55, 0.1], [-0.7, -1.25, -0.1], [0.8, -0.62, 0], [2.65, -1.05, -0.2]],
          capabilities: [[-2.75, 1.3, -0.4], [-1.55, 0.2, 0], [1.35, 0.45, -0.2], [2.8, 1.45, -0.35]],
          logistics: [[-3.1, -1.1, -0.3], [-1.7, -0.15, -0.1], [-0.2, -0.9, 0], [1.3, -0.1, -0.2], [3.05, 1.05, -0.4]],
          marketplace: [[-2.75, 1.12, -0.4], [-1.2, 0.36, 0], [0.65, 1.25, -0.15], [2.7, 0.4, -0.35]],
          contact: [[-2.65, -0.45, -0.3], [-1.1, 0.55, 0], [1.15, -0.15, -0.15], [2.7, 0.78, -0.35]],
        }
        const route = routes[variant].map(([x, y, z]) => new THREE.Vector3(x, y, z))
        networkGroup = new THREE.Group()
        networkGroup.name = "routeNetwork"
        networkGroup.position.set(0.15, 0.15, -0.35)
        world.add(networkGroup)

        const lineMaterial = new THREE.LineBasicMaterial({ color: 0x62d6ff, transparent: true, opacity: 0.42 })
        for (let index = 1; index < route.length; index += 1) {
          const geometry = new THREE.BufferGeometry().setFromPoints([route[index - 1], route[index]])
          networkGroup.add(new THREE.Line(geometry, lineMaterial))
        }

        const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x91e7ff, transparent: true, opacity: 0.9 })
        for (const point of route) {
          const node = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), nodeMaterial)
          node.position.copy(point)
          networkGroup.add(node)
        }

        beacon = new THREE.Mesh(
          new THREE.SphereGeometry(0.075, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xffb26b, transparent: true, opacity: 1 }),
        )
        beacon.name = "routeBeacon"
        networkGroup.add(beacon)

        const updateSize = () => {
          const rect = container.getBoundingClientRect()
          width = Math.max(1, rect.width)
          height = Math.max(1, rect.height)
          renderer?.setSize(width, height, false)
          camera.aspect = width / height
          camera.updateProjectionMatrix()
        }

        resizeObserver = new ResizeObserver(updateSize)
        resizeObserver.observe(container)
        updateSize()

        intersectionObserver = new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting
          },
          { rootMargin: "120px" },
        )
        intersectionObserver.observe(container)

        const startTime = performance.now()
        const render = (now: number) => {
          if (disposed) return
          frame = window.requestAnimationFrame(render)
          if (!renderer || !isVisible || document.visibilityState === "hidden") return

          const delta = now - lastFrame
          lastFrame = now
          if (delta > 30) slowFrames += 1
          else slowFrames = Math.max(0, slowFrames - 1)
          if (slowFrames > 18 && now - startTime > 4500) {
            dispose()
            return
          }

          pointerX += (targetPointerX - pointerX) * 0.06
          pointerY += (targetPointerY - pointerY) * 0.06
          const elapsed = (now - startTime) * 0.001
          const routeProgress = (elapsed * 0.045 + scrollProgress * 0.55) % 1

          if (modelRoot) {
            modelRoot.rotation.y += (pointerX * 0.18 - modelRoot.rotation.y + 0.4) * 0.025
            modelRoot.rotation.x += (-pointerY * 0.08 - modelRoot.rotation.x) * 0.025
            modelRoot.position.y = -0.05 + Math.sin(elapsed * 0.65) * 0.045
            if (variant === "capabilities") {
              const shell = modelMeshes.crateShell
              const lid = modelMeshes.crateLid
              if (shell) shell.position.x = Math.sin(elapsed * 0.7) * 0.045
              if (lid) lid.position.y = 1.34 + Math.sin(elapsed * 0.7) * 0.06
            }
            if (variant === "marketplace") {
              const label = modelMeshes.crateDestinationLabel
              if (label) label.rotation.z = Math.sin(elapsed * 0.8) * 0.04
            }
          }

          world.rotation.y = pointerX * 0.045
          world.rotation.x = pointerY * 0.025
          if (networkGroup) networkGroup.rotation.z = Math.sin(elapsed * 0.18) * 0.012

          if (beacon) {
            const segment = clamp((route.length - 1) * routeProgress, 0, route.length - 1.000001)
            const index = Math.min(route.length - 2, Math.max(0, Math.floor(segment)))
            const local = segment - index
            const startPoint = route[index]
            const endPoint = route[index + 1]
            if (startPoint && endPoint) beacon.position.lerpVectors(startPoint, endPoint, local)
            beacon.scale.setScalar(0.85 + Math.sin(elapsed * 3) * 0.18)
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
    document.addEventListener("visibilitychange", onScroll)

    return () => {
      cancelIdle()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerleave", onPointerLeave)
      document.removeEventListener("visibilitychange", onScroll)
      dispose()
    }
  }, [variant])

  return (
    <div ref={containerRef} className={`webgl-scene ${className}`} data-webgl-state="loading" aria-hidden="true">
      <canvas ref={canvasRef} className="webgl-canvas" />
      <div className={`webgl-fallback webgl-fallback-${variant}`} />
    </div>
  )
}
