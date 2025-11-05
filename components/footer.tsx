import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/logo-footer.png"
                alt="Rose City Distribution Group"
                width={80}
                height={80}
                className="h-16 w-16"
              />
              <span className="font-semibold text-lg leading-tight">
                Rose City
                <br />
                Distribution Group
              </span>
            </div>
            {/* </CHANGE> */}
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Trusted Canadian importer, distributor, and fulfillment partner.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/capabilities" className="hover:text-primary-foreground transition-colors">
                  Import & Export
                </Link>
              </li>
              <li>
                <Link href="/capabilities" className="hover:text-primary-foreground transition-colors">
                  Distribution
                </Link>
              </li>
              <li>
                <Link href="/logistics" className="hover:text-primary-foreground transition-colors">
                  Warehousing
                </Link>
              </li>
              <li>
                <Link href="/marketplace" className="hover:text-primary-foreground transition-colors">
                  Brand Partner
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/" className="hover:text-primary-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/capabilities" className="hover:text-primary-foreground transition-colors">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>390 Victoria Ave N</li>
              <li>Hamilton, ON, Canada</li>
              <li className="pt-2">
                <a
                  href="mailto:info@rosecitydistributiongroup.com"
                  className="hover:text-primary-foreground transition-colors"
                >
                  info@rosecitydistributiongroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-sm text-primary-foreground/60 text-center">
          <p>© {new Date().getFullYear()} Rose City Distribution Group. All rights reserved.</p>
        </div>
        {/* </CHANGE> */}
      </div>
    </footer>
  )
}
