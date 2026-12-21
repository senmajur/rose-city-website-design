import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Target, Users, BarChart, Shield, Megaphone } from "lucide-react"
import Link from "next/link"
import { ThreeScene } from "@/components/three-scene"
import { HeroVideo } from "@/components/hero-video"

export default function MarketplacePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="page-hero">
        {/* Video Background */}
        <HeroVideo src="/videos/brand-partner-lite.mp4" poster="/posters/brand-partner.webp" />
        <ThreeScene variant="marketplace" className="webgl-scene-marketplace" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hero-content">
            <div className="hero-copy max-w-3xl">
            <div className="hero-kicker">Brand Partner</div>
            <h1 className="mb-6 text-balance">Marketplace Enablement for Brands</h1>
            <p>
              We help brands grow their online presence across major marketplaces with comprehensive advertising,
              content optimization, and strategic support tailored to your niche.
            </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-shell bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading section-heading-center mb-14">
            <h2>Grow Your Brand Online</h2>
            <p>
              Rose City Distribution Group provides end-to-end marketplace enablement services to help brands succeed in
              the competitive online retail landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">01</span>
                <div className="feature-icon"><Megaphone className="h-6 w-6" /></div>
                <h3>Advertising &amp; Campaign Management</h3>
                <p>
                  Strategic advertising campaigns designed to maximize visibility and drive sales across marketplace
                  platforms.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">02</span>
                <div className="feature-icon"><Target className="h-6 w-6" /></div>
                <h3>Content Optimization</h3>
                <p>
                  Professional listing optimization with compelling copy, high-quality images, and SEO-focused keywords.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">03</span>
                <div className="feature-icon"><Users className="h-6 w-6" /></div>
                <h3>UGC &amp; Influencer Collaboration</h3>
                <p>
                  Connect with influencers and leverage user-generated content in your brand's niche to build
                  authenticity.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">04</span>
                <div className="feature-icon"><Shield className="h-6 w-6" /></div>
                <h3>MAP Policy Monitoring</h3>
                <p>
                  Proactive monitoring and enforcement of Minimum Advertised Price policies to protect brand value.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">05</span>
                <div className="feature-icon"><BarChart className="h-6 w-6" /></div>
                <h3>Reporting &amp; Analytics</h3>
                <p>
                  Comprehensive dashboards with actionable insights on sales performance, advertising ROI, and market
                  trends.
                </p>
              </CardContent>
            </Card>

            <Card className="editorial-card">
              <CardContent className="feature-card">
                <span className="feature-index">06</span>
                <div className="feature-icon"><TrendingUp className="h-6 w-6" /></div>
                <h3>Strategic Growth Planning</h3>
                <p>
                  Data-driven strategies to expand your marketplace presence and increase market share.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How We Help Section */}
      <section className="section-shell bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="content-panel mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-[clamp(2rem,4vw,3.8rem)] font-medium leading-none">How We Help Brands Succeed</h2>

            <div className="space-y-8">
              <div className="flex gap-6 border-t border-border/70 pt-6 first:border-t-0 first:pt-0">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-accent/45 bg-accent/10 font-mono font-bold text-accent">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-lg md:text-xl mb-2">Strategic Assessment</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We begin by understanding your brand, products, and goals. Our team analyzes your current
                    marketplace presence and identifies opportunities for growth.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 border-t border-border/70 pt-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-accent/45 bg-accent/10 font-mono font-bold text-accent">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-lg md:text-xl mb-2">Listing Optimization</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our content specialists create compelling product listings with professional photography, persuasive
                    copy, and strategic keyword placement to maximize visibility and conversion.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 border-t border-border/70 pt-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-accent/45 bg-accent/10 font-mono font-bold text-accent">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-lg md:text-xl mb-2">Campaign Execution</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We launch and manage targeted advertising campaigns, continuously optimizing for performance. Our
                    team monitors metrics daily and adjusts strategies to maximize ROI.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 border-t border-border/70 pt-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-accent/45 bg-accent/10 font-mono font-bold text-accent">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-lg md:text-xl mb-2">Ongoing Support & Growth</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Regular reporting, strategic reviews, and proactive recommendations ensure your brand continues to
                    grow. We stay ahead of marketplace trends and algorithm changes to maintain your competitive edge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-shell bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading section-heading-center mb-14">
            <h2>Why Partner With Us</h2>
            <p>
              Our marketplace enablement services are designed to help brands of all sizes succeed in the competitive
              online retail environment.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="feature-icon m-0 h-11 w-11 rounded-xl">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Proven Results</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our data-driven approach has helped numerous brands increase their marketplace sales and visibility.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="feature-icon m-0 h-11 w-11 rounded-xl">
                  <Users className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Dedicated Support</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Each brand receives a dedicated account manager who understands your business and goals.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="feature-icon m-0 h-11 w-11 rounded-xl">
                  <BarChart className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Transparent Reporting</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Access real-time dashboards and receive regular reports on campaign performance and sales metrics.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="feature-icon m-0 h-11 w-11 rounded-xl">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Brand Protection</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We actively monitor and enforce MAP policies to protect your brand value and pricing integrity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-shell dark-panel">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Schedule a Brand Strategy Call</h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            Let's discuss how we can help your brand grow its marketplace presence and increase sales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="nav-cta px-7" asChild>
              <Link href="/contact">Contact Us Today</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/35 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
              asChild
            >
              <Link href="/capabilities">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
