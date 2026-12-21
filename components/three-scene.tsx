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
    const handle = browserWindow.requestIdleCallback(callback, { timeout: 900 })
    return () => browserWindow.cancelIdleCallback?.(handle)
  }

  const handle = window.setTimeout(callback, 180)
  return () => window.clearTimeout(handle)
}

const sceneSettings: Record<SceneVariant, { x: number; y: number; scale: number }> = {
  home: { x: 0.18, y: -1.14, scale: 0.88 },
  capabilities: { x: 0.12, y: -1.14, scale: 0.86 },
  logistics: { x: 0.26, y: -1.14, scale: 0.92 },
  marketplace: { x: 0.18, y: -1.14, scale: 0.88 },
  contact: { x: 0.34, y: -1.14, scale: 0.68 },
}

const disposeMaterial = (material: unknown) => {
  if (Array.isArray(material)) {
    material.forEach((entry) => disposeMaterial(entry))
    return
  }

  if (!material || typeof material !== "object") return

  const typedMaterial = material as {
    map?: { dispose?: () => void } | null
    bumpMap?: { dispose?: () => void } | null
    dispose?: () => void
  }

  typedMaterial.map?.dispose?.()
  if (typedMaterial.bumpMap && typedMaterial.bumpMap !== typedMaterial.map) typedMaterial.bumpMap.dispose?.()
  typedMaterial.dispose?.()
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
    let world: import("three").Group | null = null
    let isVisible = true
    let lastRender = performance.now()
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
        if (disposed) return

        const settings = sceneSettings[variant]
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
          precision: "mediump",
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 0.96
        renderer.setClearColor(0x000000, 0)

        scene = new THREE.Scene()
        scene.fog = new THREE.FogExp2(0x0a151c, 0.018)
        const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100)
        camera.position.set(0.12, 0.12, 8.4)
        camera.lookAt(0.25, -0.42, 0)

        world = new THREE.Group()
        world.name = "RoseCityRealisticFreight"
        scene.add(world)

        const hemisphere = new THREE.HemisphereLight(0xd9e0e3, 0x151c20, 1.55)
        scene.add(hemisphere)
        const keyLight = new THREE.DirectionalLight(0xf5e6d0, 1.7)
        keyLight.position.set(4.6, 6.2, 5.5)
        scene.add(keyLight)
        const fillLight = new THREE.DirectionalLight(0xc8d5db, 0.9)
        fillLight.position.set(-4.5, 2.4, 4.2)
        scene.add(fillLight)

        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(9, 5),
          new THREE.MeshStandardMaterial({ color: 0x1a252a, roughness: 0.98, metalness: 0.01 }),
        )
        floor.rotation.x = -Math.PI / 2
        floor.position.set(0.55, -1.43, -0.32)
        world.add(floor)

        const contactShadow = new THREE.Mesh(
          new THREE.PlaneGeometry(2.7, 1.45),
          new THREE.MeshBasicMaterial({ color: 0x030608, transparent: true, opacity: 0.3, depthWrite: false }),
        )
        contactShadow.rotation.x = -Math.PI / 2
        contactShadow.position.set(settings.x, -1.416, 0.13)
        world.add(contactShadow)

        const createTexture = (kind: "cardboard" | "wood" | "label", baseColor: string) => {
          const textureCanvas = document.createElement("canvas")
          textureCanvas.width = kind === "wood" ? 256 : 192
          textureCanvas.height = kind === "wood" ? 96 : 192
          const context = textureCanvas.getContext("2d")
          if (!context) return null

          context.fillStyle = baseColor
          context.fillRect(0, 0, textureCanvas.width, textureCanvas.height)

          if (kind === "cardboard") {
            context.strokeStyle = "rgba(91, 58, 34, 0.13)"
            context.lineWidth = 1
            for (let line = 0; line < 26; line += 1) {
              const x = (line / 26) * textureCanvas.width
              context.beginPath()
              context.moveTo(x, 0)
              context.lineTo(x + 12, textureCanvas.height)
              context.stroke()
            }
            context.fillStyle = "rgba(255, 235, 202, 0.12)"
            for (let dot = 0; dot < 170; dot += 1) {
              const x = (dot * 47) % textureCanvas.width
              const y = (dot * 83) % textureCanvas.height
              context.fillRect(x, y, 1, 1)
            }
          }

          if (kind === "wood") {
            context.strokeStyle = "rgba(67, 43, 27, 0.34)"
            context.lineWidth = 1.25
            for (let grain = 0; grain < 16; grain += 1) {
              const y = 4 + grain * 6
              context.beginPath()
              context.moveTo(0, y)
              context.bezierCurveTo(70, y - 4, 150, y + 4, textureCanvas.width, y - 1)
              context.stroke()
            }
            context.fillStyle = "rgba(55, 35, 22, 0.22)"
            context.beginPath()
            context.ellipse(54, 28, 18, 5, -0.15, 0, Math.PI * 2)
            context.fill()
            context.beginPath()
            context.ellipse(176, 64, 22, 6, 0.1, 0, Math.PI * 2)
            context.fill()
          }

          if (kind === "label") {
            context.fillStyle = "#e9e4d8"
            context.fillRect(0, 0, textureCanvas.width, textureCanvas.height)
            context.fillStyle = "#30302d"
            context.fillRect(12, 18, 82, 4)
            context.fillRect(12, 32, 112, 3)
            context.fillRect(12, 45, 72, 3)
            for (let bar = 0; bar < 24; bar += 1) {
              const barWidth = bar % 4 === 0 ? 3 : 1
              context.fillRect(12 + bar * 5, 92, barWidth, 54)
            }
            context.strokeStyle = "rgba(48, 48, 45, 0.24)"
            context.strokeRect(8, 8, textureCanvas.width - 16, textureCanvas.height - 16)
          }

          const texture = new THREE.CanvasTexture(textureCanvas)
          texture.colorSpace = THREE.SRGBColorSpace
          texture.anisotropy = 1
          return texture
        }

        const woodTexture = createTexture("wood", "#9a795d")
        const cardboardTexture = createTexture("cardboard", "#aa8b6c")
        const labelTexture = createTexture("label", "#e9e4d8")

        const woodMaterial = new THREE.MeshStandardMaterial({
          color: 0x9d7e61,
          map: woodTexture ?? undefined,
          bumpMap: woodTexture ?? undefined,
          bumpScale: 0.02,
          metalness: 0,
          roughness: 0.97,
        })
        const tapeMaterial = new THREE.MeshStandardMaterial({
          color: 0x8e7259,
          metalness: 0,
          roughness: 0.96,
        })
        const labelMaterial = new THREE.MeshBasicMaterial({
          map: labelTexture ?? undefined,
          transparent: true,
          depthWrite: false,
        })

        const createCarton = (
          width: number,
          height: number,
          depth: number,
          position: [number, number, number],
          tone: number,
          rotationY = 0,
        ) => {
          const carton = new THREE.Group()
          const cartonMaterial = new THREE.MeshStandardMaterial({
            color: tone,
            map: cardboardTexture ?? undefined,
            bumpMap: cardboardTexture ?? undefined,
            bumpScale: 0.018,
            metalness: 0,
            roughness: 0.97,
          })
          const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), cartonMaterial)
          carton.add(body)

          const verticalTape = new THREE.Mesh(new THREE.BoxGeometry(width * 0.075, height * 0.98, 0.014), tapeMaterial)
          verticalTape.position.set(0, 0, depth / 2 + 0.008)
          carton.add(verticalTape)

          const topTape = new THREE.Mesh(new THREE.BoxGeometry(width * 0.075, 0.014, depth * 0.98), tapeMaterial)
          topTape.position.y = height / 2 + 0.008
          carton.add(topTape)

          const label = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.42, height * 0.24), labelMaterial)
          label.position.set(width * 0.16, height * 0.06, depth / 2 + 0.012)
          carton.add(label)

          carton.position.set(...position)
          carton.rotation.y = rotationY
          return carton
        }

        const createRealisticLoad = () => {
          const load = new THREE.Group()
          load.name = "realisticPalletLoad"

          const palletDepth = 1.42
          for (let plank = 0; plank < 6; plank += 1) {
            const deck = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, palletDepth), woodMaterial)
            deck.position.set(-1.02 + plank * 0.408, -0.06, 0)
            load.add(deck)
          }
          for (const x of [-0.94, 0, 0.94]) {
            const support = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.22, palletDepth * 0.92), woodMaterial)
            support.position.set(x, -0.22, 0)
            load.add(support)
          }

          load.add(createCarton(0.94, 0.72, 0.9, [-0.72, 0.38, -0.18], 0xb08f70, -0.04))
          load.add(createCarton(0.86, 0.66, 0.84, [0.28, 0.34, -0.12], 0xa48265, 0.03))
          load.add(createCarton(0.7, 0.58, 0.72, [0.92, 0.3, -0.08], 0xb89b7b, -0.02))
          load.add(createCarton(0.78, 0.58, 0.76, [-0.28, 1.03, -0.08], 0xb59879, -0.02))
          load.add(createCarton(0.64, 0.5, 0.64, [0.56, 0.92, -0.04], 0xa9896b, 0.04))

          load.position.set(settings.x, settings.y, 0.18)
          load.rotation.y = -0.34
          return load
        }

        modelRoot = createRealisticLoad()
        world.add(modelRoot)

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
          { rootMargin: "120px" },
        )
        intersectionObserver.observe(container)

        const startTime = performance.now()
        const render = (now: number) => {
          if (disposed || !renderer || !scene || !world) return
          frame = window.requestAnimationFrame(render)
          if (!isVisible || document.visibilityState === "hidden") return

          const delta = now - lastRender
          if (delta < 1000 / 45) return
          lastRender = now
          if (delta > 38) slowFrames += 1
          else slowFrames = Math.max(0, slowFrames - 1)
          if (slowFrames > 20 && now - startTime > 4500) {
            dispose()
            return
          }

          pointerX += (targetPointerX - pointerX) * 0.045
          pointerY += (targetPointerY - pointerY) * 0.045
          world.rotation.y += (pointerX * 0.028 - world.rotation.y) * 0.03
          world.rotation.x += (pointerY * 0.016 - world.rotation.x) * 0.03
          world.position.y = -scrollProgress * 0.05

          if (modelRoot) {
            modelRoot.rotation.y += (-0.34 + pointerX * 0.045 - modelRoot.rotation.y) * 0.028
            modelRoot.rotation.x += (pointerY * 0.02 - modelRoot.rotation.x) * 0.028
            modelRoot.position.y = settings.y - scrollProgress * 0.03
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
