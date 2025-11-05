import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Warehouse, Truck, MapPin, Thermometer, Package, BarChart } from "lucide-react"
import Link from "next/link"

export default function LogisticsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24 relative overflow-hidden">
        {/* Video Background */}
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/videos/logistics.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-primary/80 dark:bg-primary/65" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-2xl md:text-5xl font-bold mb-6 text-balance">Logistics & Warehousing Excellence</h1>
            <p className="text-base md:text-lg text-primary-foreground/90 leading-relaxed">
              Our 10,000 square foot of temperature-controlled facility in Hamilton, Ontario features professional
              intake procedures, barcoded location systems, organized inventory management, and regular cycle counts.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="p-8">
                <Warehouse className="h-12 w-12 text-accent mb-4" />
                <h2 className="text-lg md:text-xl font-bold mb-4">Professional Facilities</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our 10,000 square foot of temperature-controlled facility in Hamilton, Ontario features professional
                  intake procedures, barcoded location systems, organized inventory management, and regular cycle
                  counts.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The facility is designed for flexible, scalable capacity to support seasonal demand spikes and product
                  launches.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <Truck className="h-12 w-12 text-accent mb-4" />
                <h2 className="text-lg md:text-xl font-bold mb-4">Nationwide Fulfillment</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Canada-wide shipping to retailers, distributors, and end customers across all provinces and
                  territories, including remote and rural addresses.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We offer parcel, pallet, and LTL options with cartonization and labeling customized to meet each
                  partner's specific requirements and compliance needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <BarChart className="h-12 w-12 text-accent mb-4" />
                <h2 className="text-lg md:text-xl font-bold mb-4">Complete Visibility</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Simple order status updates throughout the fulfillment process, detailed shipment confirmations with
                  tracking information, and a transparent damage claims process.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Partners receive timely communication at every stage of their orders.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Temperature-Controlled Advantage */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-6 mb-8">
              <div className="bg-accent/10 p-4 rounded-lg">
                <Thermometer className="h-10 w-10 text-accent" />
              </div>
              <div>
                <h2 className="text-2xl md:text-4xl font-bold mb-4">Temperature-Controlled Advantage</h2>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Our climate-controlled environment protects sensitive products including cosmetics, personal care
                  items, and specialty goods that require consistent temperature ranges.
                </p>
              </div>
            </div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              This capability ensures product integrity from receiving through final delivery, maintaining quality
              standards and extending shelf life. We understand that temperature-sensitive products require special
              care, and our facility is equipped to handle these requirements with precision.
            </p>
          </div>
        </div>
      </section>

      {/* Warehouse Features */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Warehouse Capabilities</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              State-of-the-art systems and processes designed for efficiency and accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-border">
              <CardContent className="p-6">
                <Package className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-semibold text-lg mb-2">Professional Intake</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Systematic receiving procedures with quality checks and documentation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <MapPin className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-semibold text-lg mb-2">Barcoded Locations</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Advanced tracking system for precise inventory management and retrieval.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <BarChart className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-semibold text-lg mb-2">Regular Cycle Counts</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ongoing inventory accuracy verification to maintain data integrity.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <Warehouse className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-semibold text-lg mb-2">Scalable Capacity</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Flexible space allocation to accommodate growth and seasonal peaks.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <Truck className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-semibold text-lg mb-2">Multiple Shipping Options</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Parcel, pallet, and LTL services to meet diverse delivery requirements.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <Thermometer className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-semibold text-lg mb-2">Climate Control</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Consistent temperature maintenance for product integrity and quality.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <MapPin className="h-12 w-12 text-accent mx-auto mb-6" />
            <h2 className="text-2xl md:text-4xl font-bold mb-4">Strategically Located in Hamilton, Ontario</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              Our facility at 390 Victoria Ave N provides excellent access to major transportation routes, enabling
              efficient distribution across Canada.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Hamilton's central location in the Greater Toronto Area offers proximity to Canada's largest market while
              maintaining cost-effective operations and quick access to national shipping networks.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Plan Your Next Shipment</h2>
          <p className="text-base md:text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Ready to leverage our logistics and warehousing capabilities? Contact us to discuss your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
              <Link href="/contact">Contact Our Team</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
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
