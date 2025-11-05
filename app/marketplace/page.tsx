import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Target, Users, BarChart, Shield, Megaphone } from "lucide-react"
import Link from "next/link"

export default function MarketplacePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24 relative overflow-hidden">
        {/* Video Background */}
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/videos/Brand Partner.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-primary/80 dark:bg-primary/65" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-2xl md:text-5xl font-bold mb-6 text-balance">Marketplace Enablement for Brands</h1>
            <p className="text-base md:text-lg text-primary-foreground/90 leading-relaxed">
              We help brands grow their online presence across major marketplaces with comprehensive advertising,
              content optimization, and strategic support tailored to your niche.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Grow Your Brand Online</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Rose City Distribution Group provides end-to-end marketplace enablement services to help brands succeed in
              the competitive online retail landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Megaphone className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-semibold text-lg mb-3">Advertising & Campaign Management</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Strategic advertising campaigns designed to maximize visibility and drive sales across marketplace
                  platforms.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Target className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-semibold text-lg mb-3">Content Optimization</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Professional listing optimization with compelling copy, high-quality images, and SEO-focused keywords.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Users className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-semibold text-lg mb-3">UGC & Influencer Collaboration</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Connect with influencers and leverage user-generated content in your brand's niche to build
                  authenticity.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Shield className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-semibold text-lg mb-3">MAP Policy Monitoring</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Proactive monitoring and enforcement of Minimum Advertised Price policies to protect brand value.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <BarChart className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-semibold text-lg mb-3">Reporting & Analytics</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Comprehensive dashboards with actionable insights on sales performance, advertising ROI, and market
                  trends.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <TrendingUp className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-semibold text-lg mb-3">Strategic Growth Planning</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Data-driven strategies to expand your marketplace presence and increase market share.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How We Help Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold mb-8 text-center">How We Help Brands Succeed</h2>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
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

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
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

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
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

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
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
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Why Partner With Us</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Our marketplace enablement services are designed to help brands of all sizes succeed in the competitive
              online retail environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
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
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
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
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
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
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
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
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 text-balance">Schedule a Brand Strategy Call</h2>
          <p className="text-base md:text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how we can help your brand grow its marketplace presence and increase sales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
              <Link href="/contact">Contact Us Today</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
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
