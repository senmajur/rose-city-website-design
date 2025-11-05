"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Package, Shield, Warehouse, Truck, CheckCircle, Globe } from "lucide-react"
import Link from "next/link"
import { ParallaxMouse } from "@/components/parallax-mouse"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ParallaxScroll } from "@/components/parallax-scroll"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-20 md:py-32 overflow-hidden">
        {/* Video Background */}
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2e89dbcb-06ed-40a9-8633-d09359fe19ff-H9YFIb46woBoDU6PdUmUFHDvBo62RM.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-primary/80 dark:bg-primary/65" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl relative z-10">
            <ScrollReveal direction="up">
              <h1 className="text-3xl md:text-6xl font-bold mb-6 text-balance leading-tight">
                Trusted Canadian Importer, Distributor, and Fulfillment Partner
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <p className="text-base md:text-xl text-primary-foreground/90 mb-8 leading-relaxed max-w-2xl">
                CBSA-registered importer offering compliant cross-border sourcing, flexible warehousing, and
                coast-to-coast fulfillment. We help international brands win in Canada with reliable importing,
                responsive distribution, and professional logistics support.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                  <Link href="/contact">Partner With Us</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                  asChild
                >
                  <Link href="/capabilities">Request Pricing</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
        <ParallaxScroll speed={-0.3} className="absolute top-20 right-0 w-96 h-96 opacity-10 z-10">
          <div className="w-full h-full bg-accent/20 rounded-full blur-3xl" />
        </ParallaxScroll>
      </section>

      {/* Core Value Cards */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch auto-rows-fr">
            <ScrollReveal direction="up" delay={0}>
              <ParallaxMouse strength={10}>
                <Card className="border-border hover:shadow-lg transition-shadow h-full flex flex-col">
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <Package className="h-10 w-10 text-accent mb-4" />
                    <h3 className="font-semibold text-lg mb-2">End-to-End Trade Solutions</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Comprehensive importing, exporting, wholesale, and retail services tailored to your business
                      needs.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={100}>
              <ParallaxMouse strength={10}>
                <Card className="border-border hover:shadow-lg transition-shadow h-full flex flex-col">
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <Shield className="h-10 w-10 text-accent mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Certified Importing & Compliance</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      CBSA-registered importer of record ensuring full compliance with Canadian customs regulations.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <ParallaxMouse strength={10}>
                <Card className="border-border hover:shadow-lg transition-shadow h-full flex flex-col">
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <Warehouse className="h-10 w-10 text-accent mb-4" />
                    <h3 className="font-semibold text-lg mb-2">10,000 sq ft Scalable Storage</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Temperature-controlled facility with professional intake, organized inventory, and flexible
                      capacity.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <ParallaxMouse strength={10}>
                <Card className="border-border hover:shadow-lg transition-shadow h-full flex flex-col">
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <Truck className="h-10 w-10 text-accent mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Nationwide Fulfillment Network</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Coast-to-coast shipping to all provinces and territories, including remote and rural addresses.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 md:py-24 bg-muted relative overflow-hidden">
        <ParallaxScroll speed={0.2} className="absolute bottom-0 left-0 w-96 h-96 opacity-5">
          <div className="w-full h-full bg-primary rounded-full blur-3xl" />
        </ParallaxScroll>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                Why Choose Rose City Distribution Group
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We manage every step of the supply chain with precision and care, ensuring your products reach Canadian
                customers efficiently and compliantly.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <ScrollReveal direction="left" delay={0}>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Compliant & Reliable</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    As a CBSA-registered importer of record, we ensure full compliance with Canadian customs
                    regulations, proper tariff classification, and complete documentation for every shipment.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0}>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Temperature-Controlled Storage</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our climate-controlled environment protects sensitive products including cosmetics, personal care
                    items, and specialty goods that require consistent temperature ranges.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={100}>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Rapid Order Processing</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Typical ship out times of 24-48 hours for in stock goods, with transparent exception handling
                    processes and comprehensive return and RMA policy support.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={100}>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Dedicated Account Management</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Vendor onboarding, strategic pricing tiers, MAP policy adherence, retailer enablement programs, and
                    dedicated support for every partnership.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Industries & Reach</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Serving independent retailers and distributors across Canada with expertise in cosmetics, safety
                equipment, school and office supplies, and consumer goods.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <ScrollReveal direction="up" delay={0}>
              <ParallaxMouse strength={8}>
                <Card className="text-center border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Globe className="h-8 w-8 text-accent mx-auto mb-3" />
                    <h3 className="font-semibold">Cosmetics</h3>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={100}>
              <ParallaxMouse strength={8}>
                <Card className="text-center border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Shield className="h-8 w-8 text-accent mx-auto mb-3" />
                    <h3 className="font-semibold">Safety Equipment</h3>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <ParallaxMouse strength={8}>
                <Card className="text-center border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Package className="h-8 w-8 text-accent mx-auto mb-3" />
                    <h3 className="font-semibold">Office Supplies</h3>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <ParallaxMouse strength={8}>
                <Card className="text-center border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Warehouse className="h-8 w-8 text-accent mx-auto mb-3" />
                    <h3 className="font-semibold">Consumer Goods</h3>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <ParallaxScroll speed={-0.2} className="absolute top-0 right-1/4 w-64 h-64 opacity-10">
          <div className="w-full h-full bg-accent rounded-full blur-3xl" />
        </ParallaxScroll>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal direction="up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Share Your Line Card Today</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Whether you're a brand seeking compliant Canadian distribution or a retailer looking for reliable
              suppliers, we're ready to discuss how we can support your goals.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                asChild
              >
                <Link href="/capabilities">View Our Capabilities</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
