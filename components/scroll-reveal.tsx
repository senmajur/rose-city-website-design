"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

interface ScrollRevealProps {
  children: ReactNode
  direction?: "up" | "down" | "left" | "right" | "fade"
  delay?: number
  className?: string
}

export function ScrollReveal({ children, direction = "up", delay = 0, className = "" }: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion) {
      element.dataset.revealState = "visible"
      element.classList.add("scroll-reveal-visible")
      return
    }

    const isBelowFold = element.getBoundingClientRect().top > window.innerHeight * 0.92
    if (!isBelowFold) {
      element.dataset.revealState = "visible"
      element.classList.add("scroll-reveal-visible")
      return
    }

    element.dataset.revealState = "pending"

    let timeoutId: number | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            timeoutId = window.setTimeout(() => {
              element.dataset.revealState = "visible"
              element.classList.add("scroll-reveal-visible")
            }, delay)
            observer.unobserve(element)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [delay])

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal ${className}`}
      data-reveal-direction={direction}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties & { "--reveal-delay": string }}
    >
      {children}
    </div>
  )
}
