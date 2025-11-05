"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Globe, Shield, Users, TrendingUp, CheckCircle } from "lucide-react"
import Link from "next/link"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ParallaxMouse } from "@/components/parallax-mouse"
import { ParallaxScroll } from "@/components/parallax-scroll"

export default function CapabilitiesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24 relative overflow-hidden">
        {/* Video Background */}
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/videos/capabilities.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-primary/80 dark:bg-primary/65" />

        <ParallaxScroll speed={-0.3} className="absolute top-10 left-0 w-80 h-80 opacity-10 z-20">
          <div className="w-full h-full bg-accent/30 rounded-full blur-3xl" />
        </ParallaxScroll>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <ScrollReveal direction="up">
              <h1 className="text-2xl md:text-5xl font-bold mb-6 text-balance">
                Comprehensive Import & Distribution Capabilities
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <p className="text-base md:text-lg text-primary-foreground/90 leading-relaxed">
                Rose City Distribution Group delivers complete trade solutions for brands and retailers navigating the
                Canadian market. Our CBSA-registered status and temperature controlled facilities ensure your products
                move smoothly from origin to destination with full compliance and care.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Main Capabilities */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal direction="left" delay={0}>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <ParallaxMouse strength={5}>
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <Globe className="h-8 w-8 text-accent" />
                    </div>
                  </ParallaxMouse>
                  <div>
                    <div className="text-sm font-semibold text-accent mb-2">01</div>
                    <h2 className="text-xl md:text-2xl font-bold mb-4">Importing & Exporting</h2>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  CBSA importer of record services with accurate tariff classification, duties and taxes handling, and
                  complete documentation readiness for seamless cross-border movement.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Full customs compliance and regulatory adherence
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Accurate tariff classification and duty calculation
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Complete documentation and record keeping</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0}>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <ParallaxMouse strength={5}>
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <Users className="h-8 w-8 text-accent" />
                    </div>
                  </ParallaxMouse>
                  <div>
                    <div className="text-sm font-semibold text-accent mb-2">02</div>
                    <h2 className="text-xl md:text-2xl font-bold mb-4">Wholesale & Retail Distribution</h2>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Vendor onboarding, strategic pricing tiers, MAP policy adherence, retailer enablement programs, and
                  dedicated account management for every partnership.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Strategic pricing and margin management</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">MAP policy monitoring and enforcement</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Dedicated account management and support</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={100}>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <ParallaxMouse strength={5}>
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <Shield className="h-8 w-8 text-accent" />
                    </div>
                  </ParallaxMouse>
                  <div>
                    <div className="text-sm font-semibold text-accent mb-2">03</div>
                    <h2 className="text-xl md:text-2xl font-bold mb-4">Quality & Compliance</h2>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Full traceability with lot and expiration date tracking, documentation on file including MSDS and INCI
                  data when provided, and proactive brand protection measures.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Lot and expiration date tracking</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">MSDS and INCI documentation management</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Proactive brand protection and quality control
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={100}>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <ParallaxMouse strength={5}>
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <TrendingUp className="h-8 w-8 text-accent" />
                    </div>
                  </ParallaxMouse>
                  <div>
                    <div className="text-sm font-semibold text-accent mb-2">04</div>
                    <h2 className="text-xl md:text-2xl font-bold mb-4">Service Excellence</h2>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Typical ship-out times of 24-48 hours for in-stock goods, transparent exception handling processes,
                  and comprehensive return and RMA policy support.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      24-48 hour order processing for in-stock items
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      Transparent exception handling and communication
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Comprehensive return and RMA support</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Service Standards */}
      <section className="py-16 md:py-24 bg-muted relative overflow-hidden">
        <ParallaxScroll speed={0.2} className="absolute bottom-0 right-0 w-96 h-96 opacity-5">
          <div className="w-full h-full bg-primary rounded-full blur-3xl" />
        </ParallaxScroll>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Service-Level Standards</h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                We maintain rigorous standards to ensure your products are handled with care and delivered on time.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <ScrollReveal direction="up" delay={0}>
              <ParallaxMouse strength={8}>
                <Card className="border-border hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3">Order Processing</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      In-stock orders ship within 24-48 hours. Configurable timelines available for high-volume partners
                      and seasonal requirements.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={100}>
              <ParallaxMouse strength={8}>
                <Card className="border-border hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3">Exception Management</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Proactive communication on any order issues, stock discrepancies, or shipping delays with
                      immediate resolution planning.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <ParallaxMouse strength={8}>
                <Card className="border-border hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-3">Returns & RMA</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Clear return merchandise authorization process with inspection, restocking assessment, and
                      coordinated vendor communication.
                    </p>
                  </CardContent>
                </Card>
              </ParallaxMouse>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up">
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Request Our Line Sheet</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <p className="text-base md:text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Discover the full range of products and services we offer. Contact us today to receive our comprehensive
              line sheet.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link href="/contact">Request Pricing</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                asChild
              >
                <Link href="/logistics">View Logistics</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
