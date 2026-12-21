"use client"

import { useEffect, useRef, type ReactNode } from "react"

interface ParallaxMouseProps {
  children: ReactNode
  strength?: number
  className?: string
}

export function ParallaxMouse({ children, strength = 20, className = "" }: ParallaxMouseProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    const parent = element?.parentElement
    if (!element || !parent) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return

    let frame = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * strength
      targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * strength
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        currentX += (targetX - currentX) * 0.25
        currentY += (targetY - currentY) * 0.25
        element.style.setProperty("--parallax-x", `${currentX.toFixed(2)}px`)
        element.style.setProperty("--parallax-y", `${currentY.toFixed(2)}px`)
      })
    }

    const handleMouseLeave = () => {
      targetX = 0
      targetY = 0
      element.style.setProperty("--parallax-x", "0px")
      element.style.setProperty("--parallax-y", "0px")
    }

    parent.addEventListener("mousemove", handleMouseMove, { passive: true })
    parent.addEventListener("mouseleave", handleMouseLeave, { passive: true })

    return () => {
      parent.removeEventListener("mousemove", handleMouseMove)
      parent.removeEventListener("mouseleave", handleMouseLeave)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [strength])

  return (
    <div ref={elementRef} className={`parallax-mouse ${className}`}>
      {children}
    </div>
  )
}
