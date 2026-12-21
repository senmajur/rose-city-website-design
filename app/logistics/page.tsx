import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Warehouse, Truck, MapPin, Thermometer, Package, BarChart } from "lucide-react"
import Link from "next/link"
import { ThreeScene } from "@/components/three-scene"
import { HeroVideo } from "@/components/hero-video"

export default function LogisticsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="page-hero">
        {/* Video Background */}
        <HeroVideo src="/videos/logistics-lite.mp4" poster="/posters/logistics.webp" />
        <ThreeScene variant="logistics" className="webgl-scene-logistics" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hero-content">
            <div className="hero-copy max-w-3xl">
              <div className="hero-kicker">Logistics &amp; Warehousing</div>
              <h1 className="mb-6 text-balance">Logistics & Warehousing Excellence</h1>
              <p>
              Our 10,000 square foot of temperature-controlled facility in Hamilton, Ontario features professional
              intake procedures, barcoded location systems, organized inventory management, and regular cycle counts.
            </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="section-shell bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">01</span>
                <div className="feature-icon"><Warehouse className="h-6 w-6" /></div>
                <h2 className="mb-4 text-xl font-bold">Professional Facilities</h2>
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  Our 10,000 square foot of temperature-controlled facility in Hamilton, Ontario features professional
                  intake procedures, barcoded location systems, organized inventory management, and regular cycle
                  counts.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  The facility is designed for flexible, scalable capacity to support seasonal demand spikes and product
                  launches.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">02</span>
                <div className="feature-icon"><Truck className="h-6 w-6" /></div>
                <h2 className="mb-4 text-xl font-bold">Nationwide Fulfillment</h2>
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  Canada-wide shipping to retailers, distributors, and end customers across all provinces and
                  territories, including remote and rural addresses.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  We offer parcel, pallet, and LTL options with cartonization and labeling customized to meet each
                  partner's specific requirements and compliance needs.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">03</span>
                <div className="feature-icon"><BarChart className="h-6 w-6" /></div>
                <h2 className="mb-4 text-xl font-bold">Complete Visibility</h2>
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  Simple order status updates throughout the fulfillment process, detailed shipment confirmations with
                  tracking information, and a transparent damage claims process.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Partners receive timely communication at every stage of their orders.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Temperature-Controlled Advantage */}
      <section className="section-shell bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="content-panel mx-auto max-w-4xl">
            <div className="mb-8 flex items-start gap-6">
              <div className="feature-icon m-0 h-14 w-14 shrink-0 rounded-2xl">
                <Thermometer className="h-7 w-7" />
              </div>
              <div>
                <h2 className="mb-4 text-[clamp(2rem,4vw,3.8rem)] font-medium leading-none">Temperature-Controlled Advantage</h2>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  Our climate-controlled environment protects sensitive products including cosmetics, personal care
                  items, and specialty goods that require consistent temperature ranges.
                </p>
              </div>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              This capability ensures product integrity from receiving through final delivery, maintaining quality
              standards and extending shelf life. We understand that temperature-sensitive products require special
              care, and our facility is equipped to handle these requirements with precision.
            </p>
          </div>
        </div>
      </section>

      {/* Warehouse Features */}
      <section className="section-shell bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading section-heading-center mb-14">
            <h2>Warehouse Capabilities</h2>
            <p>
              State-of-the-art systems and processes designed for efficiency and accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Card className="editorial-card">
              <CardContent className="feature-card">
                <div className="feature-icon h-11 w-11 rounded-xl"><Package className="h-5 w-5" /></div>
                <h3>Professional Intake</h3>
                <p>
                  Systematic receiving procedures with quality checks and documentation.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <div className="feature-icon h-11 w-11 rounded-xl"><MapPin className="h-5 w-5" /></div>
                <h3>Barcoded Locations</h3>
                <p>
                  Advanced tracking system for precise inventory management and retrieval.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <div className="feature-icon h-11 w-11 rounded-xl"><BarChart className="h-5 w-5" /></div>
                <h3>Regular Cycle Counts</h3>
                <p>
                  Ongoing inventory accuracy verification to maintain data integrity.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <div className="feature-icon h-11 w-11 rounded-xl"><Warehouse className="h-5 w-5" /></div>
                <h3>Scalable Capacity</h3>
                <p>
                  Flexible space allocation to accommodate growth and seasonal peaks.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <div className="feature-icon h-11 w-11 rounded-xl"><Truck className="h-5 w-5" /></div>
                <h3>Multiple Shipping Options</h3>
                <p>
                  Parcel, pallet, and LTL services to meet diverse delivery requirements.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <div className="feature-icon h-11 w-11 rounded-xl"><Thermometer className="h-5 w-5" /></div>
                <h3>Climate Control</h3>
                <p>
                  Consistent temperature maintenance for product integrity and quality.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-shell bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="content-panel mx-auto max-w-4xl text-center">
            <div className="feature-icon mx-auto mb-6"><MapPin className="h-6 w-6" /></div>
            <h2 className="mb-4 text-[clamp(2rem,4vw,3.8rem)] font-medium leading-none">Strategically Located in Hamilton, Ontario</h2>
            <p className="mb-6 text-base leading-relaxed text-muted-foreground md:text-lg">
              Our facility at 390 Victoria Ave N provides excellent access to major transportation routes, enabling
              efficient distribution across Canada.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Hamilton's central location in the Greater Toronto Area offers proximity to Canada's largest market while
              maintaining cost-effective operations and quick access to national shipping networks.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-shell dark-panel">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Plan Your Next Shipment</h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            Ready to leverage our logistics and warehousing capabilities? Contact us to discuss your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="nav-cta px-7" asChild>
              <Link href="/contact">Contact Our Team</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/35 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
              asChild
            >
              <Link href="/capabilities">View All Capabilities</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
