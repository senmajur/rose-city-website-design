"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

function DarkModeStartup({ children }: { children: ReactNode }) {
  const hasStarted = useRef(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    if (hasStarted.current || !resolvedTheme) return
    hasStarted.current = true
    if (resolvedTheme !== "dark") setTheme("dark")
  }, [resolvedTheme, setTheme])

  return children
}

export function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <DarkModeStartup>{children}</DarkModeStartup>
    </NextThemesProvider>
  )
}
