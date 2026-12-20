import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="dark-panel relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-accent/20" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-accent/10" />

      <div className="container relative mx-auto px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-primary-foreground/15 pb-12 md:flex-row md:items-end">
          <div className="max-w-md">
            <div className="mb-5 flex items-center gap-3">
              <Image
                src="/logo-footer.png"
                alt="Rose City Distribution Group"
                width={80}
                height={80}
                className="h-14 w-14"
              />
              <span className="font-display text-lg font-semibold leading-tight">
                Rose City
                <br />
                Distribution Group
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              Trusted Canadian importer, distributor, and fulfillment partner.
            </p>
          </div>
          <div className="h-px w-24 bg-accent md:ml-auto" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
          <div>
            <h3 className="mb-4 text-sm font-semibold">Services</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/65">
              <li><Link href="/capabilities" className="transition-colors hover:text-primary-foreground">Import &amp; Export</Link></li>
              <li><Link href="/capabilities" className="transition-colors hover:text-primary-foreground">Distribution</Link></li>
              <li><Link href="/logistics" className="transition-colors hover:text-primary-foreground">Warehousing</Link></li>
              <li><Link href="/marketplace" className="transition-colors hover:text-primary-foreground">Brand Partner</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Company</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/65">
              <li><Link href="/" className="transition-colors hover:text-primary-foreground">About Us</Link></li>
              <li><Link href="/capabilities" className="transition-colors hover:text-primary-foreground">Capabilities</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-primary-foreground">Contact</Link></li>
            </ul>
          </div>

          <div className="sm:col-span-2 md:col-span-2">
            <h3 className="mb-4 text-sm font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/65">
              <li>390 Victoria Ave N</li>
              <li>Hamilton, ON, Canada</li>
              <li className="pt-1">
                <a href="mailto:info@rosecitydistributiongroup.com" className="text-primary-foreground transition-colors hover:text-accent">
                  info@rosecitydistributiongroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rose City Distribution Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
