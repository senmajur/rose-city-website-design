"use client"

import { useEffect, useRef, type ReactNode } from "react"

interface ParallaxScrollProps {
  children: ReactNode
  speed?: number
  className?: string
}

export function ParallaxScroll({ children, speed = 0.5, className = "" }: ParallaxScrollProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    let active = true
    let elementTop = element.getBoundingClientRect().top + window.scrollY

    const updateBounds = () => {
      elementTop = element.getBoundingClientRect().top + window.scrollY
      schedule()
    }

    const render = () => {
      frame = 0
      if (!active) return
      const offset = (window.scrollY - elementTop + window.innerHeight) * speed
      element.style.setProperty("--parallax-scroll-y", `${offset.toFixed(2)}px`)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render)
    }

    const handleScroll = () => {
      schedule()
    }

    const resizeObserver = new ResizeObserver(updateBounds)
    resizeObserver.observe(element)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      if (active) schedule()
    }, { rootMargin: "200px" })
    intersectionObserver.observe(element)
    window.addEventListener("scroll", handleScroll, { passive: true })
    updateBounds()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [speed])

  return (
    <div ref={elementRef} className={`parallax-scroll ${className}`}>
      {children}
    </div>
  )
}
