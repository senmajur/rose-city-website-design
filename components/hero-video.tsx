"use client"

import { useEffect, useState } from "react"

interface HeroVideoProps {
  src: string
  poster?: string
}

export function HeroVideo({ src, poster }: HeroVideoProps) {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }).connection
    const constrainedNetwork = Boolean(
      connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g",
    )

    if (reducedMotion || coarsePointer || constrainedNetwork) return

    const handle = window.setTimeout(() => setEnabled(true), 180)
    return () => window.clearTimeout(handle)
  }, [])

  return (
    <video
      autoPlay={enabled}
      loop
      muted
      playsInline
      preload={enabled ? "metadata" : "none"}
      poster={poster}
      className="hero-video"
      aria-hidden="true"
    >
      {enabled ? <source src={src} type="video/mp4" /> : null}
    </video>
  )
}
