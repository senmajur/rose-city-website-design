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
    if (!element) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      const moveX = (x / rect.width) * strength
      const moveY = (y / rect.height) * strength

      element.style.transform = `translate(${moveX}px, ${moveY}px)`
    }

    const handleMouseLeave = () => {
      element.style.transform = "translate(0, 0)"
    }

    const parent = element.parentElement
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove)
      parent.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        parent.removeEventListener("mousemove", handleMouseMove)
        parent.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [strength])

  return (
    <div ref={elementRef} className={`transition-transform duration-200 ease-out ${className}`}>
      {children}
    </div>
  )
}
