"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

const links = [
  { href: "/", label: "Home" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/logistics", label: "Logistics" },
  { href: "/marketplace", label: "Brand Partner" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="site-nav-inner">
          <Link href="/" className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Image
              src="/logo.png"
              alt="Rose City Distribution Group"
              width={180}
              height={50}
              className="h-11 w-auto sm:h-12"
              priority
            />
          </Link>

          <div className="hidden items-center gap-7 md:flex lg:gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                data-active={isActive(link.href)}
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
            <Button className="rounded-full bg-accent px-5 text-accent-foreground shadow-[0_8px_22px_oklch(0.66_0.145_47_/_0.2)] hover:bg-accent/90" asChild>
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              className="rounded-full p-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-nav md:hidden">
            <div className="space-y-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link block rounded-lg px-3 py-3 hover:bg-muted"
                  data-active={isActive(link.href)}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Button className="mt-4 w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Get Started
              </Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
