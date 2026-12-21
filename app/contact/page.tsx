"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Mail, Clock } from "lucide-react"
import { useState } from "react"
import { ThreeScene } from "@/components/three-scene"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    province: "",
    businessType: "",
    category: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="page-hero">
        <ThreeScene variant="contact" className="webgl-scene-contact" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hero-content justify-center text-center">
            <div className="hero-copy max-w-3xl">
            <div className="hero-kicker">Start a conversation</div>
            <h1 className="mb-6 text-balance">Contact Rose City Distribution Group</h1>
            <p>
              We typically reply within one business day. Share your line card, request our product list, or tell us how
              we can support your distribution needs.
            </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-shell bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <Card className="contact-card">
              <CardContent className="flex min-w-0 flex-col items-center p-0">
                <div className="feature-icon mb-5 h-12 w-12 rounded-2xl"><MapPin className="h-6 w-6" /></div>
                <h3 className="mb-2 text-lg font-semibold">Address</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  390 Victoria Ave N<br />
                  Hamilton, ON
                  <br />
                  Canada
                </p>
              </CardContent>
            </Card>

            <Card className="contact-card">
              <CardContent className="flex min-w-0 flex-col items-center p-0">
                <div className="feature-icon mb-5 h-12 w-12 rounded-2xl"><Mail className="h-6 w-6" /></div>
                <h3 className="mb-2 text-lg font-semibold">Email</h3>
                <p className="w-full text-sm leading-relaxed text-muted-foreground">
                  <a href="mailto:info@rosecitydistributiongroup.com" className="contact-link">
                    info@rosecitydistributiongroup.com
                  </a>
                </p>
              </CardContent>
            </Card>

            <Card className="contact-card">
              <CardContent className="flex min-w-0 flex-col items-center p-0">
                <div className="feature-icon mb-5 h-12 w-12 rounded-2xl"><Clock className="h-6 w-6" /></div>
                <h3 className="mb-2 text-lg font-semibold">Response Time</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  We typically respond within
                  <br />
                  one business day
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-shell bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="section-heading section-heading-center mb-12">
              <h2>Partnership Inquiry Form</h2>
              <p>
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <Card className="form-shell">
              <CardContent className="p-6 md:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="field-grid">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company *</Label>
                      <Input
                        id="company"
                        placeholder="Your Company Inc."
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="field-grid">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="field-grid">
                    <div className="space-y-2">
                      <Label htmlFor="province">Province *</Label>
                      <Input
                        id="province"
                        placeholder="Ontario"
                        value={formData.province}
                        onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="businessType">Business Type *</Label>
                      <Select
                        value={formData.businessType}
                        onValueChange={(value) => setFormData({ ...formData, businessType: value })}
                      >
                        <SelectTrigger id="businessType">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="retailer">Retailer</SelectItem>
                          <SelectItem value="brand">Brand</SelectItem>
                          <SelectItem value="distributor">Distributor</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category of Interest</Label>
                    <Input
                      id="category"
                      placeholder="e.g., Cosmetics, Safety Equipment, Office Supplies"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your distribution needs or share details about your product line..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="nav-cta h-12 w-full"
                  >
                    Submit Inquiry
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
