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
import { ThreeScene } from "@/components/three-scene"
import { HeroVideo } from "@/components/hero-video"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="page-hero">
        {/* Video Background */}
        <HeroVideo src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2e89dbcb-06ed-40a9-8633-d09359fe19ff-H9YFIb46woBoDU6PdUmUFHDvBo62RM.mp4" />
        <ThreeScene variant="home" className="webgl-scene-home" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hero-content">
            <div className="hero-grid">
            <div className="hero-copy">
            <ScrollReveal direction="up">
              <div className="hero-kicker">Rose City Distribution Group</div>
              <h1 className="mb-6 text-balance">
                Trusted Canadian Importer, Distributor, and Fulfillment Partner
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <p className="mb-8 max-w-2xl">
                CBSA-registered importer offering compliant cross-border sourcing, flexible warehousing, and coast-to-coast fulfillment. We help international brands win in Canada with reliable importing, responsive distribution, and professional logistics support.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="nav-cta px-7" asChild>
                  <Link href="/contact">Partner With Us</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/35 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
                  asChild
                >
                  <Link href="/capabilities">Request Pricing</Link>
                </Button>
              </div>
            </ScrollReveal>
            </div>
            <div className="hero-aside">
              <strong>Canada-wide</strong>
              Serving independent retailers and distributors across Canada.
            </div>
            </div>
          </div>
        </div>
        <ParallaxScroll speed={-0.3} className="absolute top-20 right-0 w-96 h-96 opacity-10 z-10">
          <div className="w-full h-full bg-accent/20 rounded-full blur-3xl" />
        </ParallaxScroll>
      </section>

      {/* Core Value Cards */}
      <section className="section-shell bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="feature-grid items-stretch auto-rows-fr">
            <ScrollReveal direction="up" delay={0}>
              <ParallaxMouse strength={10}>
                <Card className="editorial-card h-full">
                  <CardContent className="feature-card">
                    <span className="feature-index">01</span>
                    <div className="feature-icon"><Package className="h-6 w-6" /></div>
                    <h3>End-to-End Trade Solutions</h3>
                    <p>
                      Comprehensive importing, exporting, wholesale, and retail services tailored to your business needs.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={100}>
              <ParallaxMouse strength={10}>
                <Card className="editorial-card h-full">
                  <CardContent className="feature-card">
                    <span className="feature-index">02</span>
                    <div className="feature-icon"><Shield className="h-6 w-6" /></div>
                    <h3>Certified Importing & Compliance</h3>
                    <p>
                      CBSA-registered importer of record ensuring full compliance with Canadian customs regulations.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <ParallaxMouse strength={10}>
                <Card className="editorial-card h-full">
                  <CardContent className="feature-card">
                    <span className="feature-index">03</span>
                    <div className="feature-icon"><Warehouse className="h-6 w-6" /></div>
                    <h3>10,000 sq ft Scalable Storage</h3>
                    <p>
                      Temperature-controlled facility with professional intake, organized inventory, and flexible
                      capacity.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <ParallaxMouse strength={10}>
                <Card className="editorial-card h-full">
                  <CardContent className="feature-card">
                    <span className="feature-index">04</span>
                    <div className="feature-icon"><Truck className="h-6 w-6" /></div>
                    <h3>Nationwide Fulfillment Network</h3>
                    <p>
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
      <section className="section-shell bg-muted relative overflow-hidden">
        <ParallaxScroll speed={0.2} className="absolute bottom-0 left-0 w-96 h-96 opacity-5">
          <div className="w-full h-full bg-primary rounded-full blur-3xl" />
        </ParallaxScroll>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up">
            <div className="section-heading section-heading-center mb-14">
              <h2>
                Why Choose Rose City Distribution Group
              </h2>
              <p>
                We manage every step of the supply chain with precision and care, ensuring your products reach Canadian
                customers efficiently and compliantly.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <ScrollReveal direction="left" delay={0}>
              <div className="content-panel flex gap-4">
                <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-accent" />
                <div>
                  <h3 className="mb-2 text-lg font-semibold">Compliant & Reliable</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    As a CBSA-registered importer of record, we ensure full compliance with Canadian customs
                    regulations, proper tariff classification, and complete documentation for every shipment.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0}>
              <div className="content-panel flex gap-4">
                <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-accent" />
                <div>
                  <h3 className="mb-2 text-lg font-semibold">Temperature-Controlled Storage</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Our climate-controlled environment protects sensitive products including cosmetics, personal care
                    items, and specialty goods that require consistent temperature ranges.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={100}>
              <div className="content-panel flex gap-4">
                <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-accent" />
                <div>
                  <h3 className="mb-2 text-lg font-semibold">Rapid Order Processing</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Typical ship out times of 24-48 hours for in stock goods, with transparent exception handling
                    processes and comprehensive return and RMA policy support.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={100}>
              <div className="content-panel flex gap-4">
                <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-accent" />
                <div>
                  <h3 className="mb-2 text-lg font-semibold">Dedicated Account Management</h3>
                  <p className="leading-relaxed text-muted-foreground">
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
      <section className="section-shell bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="section-heading section-heading-center mb-14">
              <h2>Industries &amp; Reach</h2>
              <p>
                Serving independent retailers and distributors across Canada with expertise in cosmetics, safety
                equipment, school and office supplies, and consumer goods.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            <ScrollReveal direction="up" delay={0}>
              <ParallaxMouse strength={8}>
                <Card className="editorial-card text-center">
                  <CardContent className="feature-card items-center p-6">
                    <div className="feature-icon mb-4 h-11 w-11 rounded-xl"><Globe className="h-5 w-5" /></div>
                    <h3 className="font-semibold">Cosmetics</h3>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={100}>
              <ParallaxMouse strength={8}>
                <Card className="editorial-card text-center">
                  <CardContent className="feature-card items-center p-6">
                    <div className="feature-icon mb-4 h-11 w-11 rounded-xl"><Shield className="h-5 w-5" /></div>
                    <h3 className="font-semibold">Safety Equipment</h3>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <ParallaxMouse strength={8}>
                <Card className="editorial-card text-center">
                  <CardContent className="feature-card items-center p-6">
                    <div className="feature-icon mb-4 h-11 w-11 rounded-xl"><Package className="h-5 w-5" /></div>
                    <h3 className="font-semibold">Office Supplies</h3>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <ParallaxMouse strength={8}>
                <Card className="editorial-card text-center">
                  <CardContent className="feature-card items-center p-6">
                    <div className="feature-icon mb-4 h-11 w-11 rounded-xl"><Warehouse className="h-5 w-5" /></div>
                    <h3 className="font-semibold">Consumer Goods</h3>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-shell dark-panel relative overflow-hidden">
        <ParallaxScroll speed={-0.2} className="absolute top-0 right-1/4 w-64 h-64 opacity-10">
          <div className="w-full h-full bg-accent rounded-full blur-3xl" />
        </ParallaxScroll>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal direction="up">
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Share Your Line Card Today</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              Whether you're a brand seeking compliant Canadian distribution or a retailer looking for reliable
              suppliers, we're ready to discuss how we can support your goals.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" className="nav-cta px-7" asChild>
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/35 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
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
