"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const socials = [
  {
    name: "Telegram",
    handle: "@EWJ Capital Community",
    description: "Join our private Telegram group for live updates, market insights, and community discussions.",
    url: "https://t.me/+JHpwZRgtEOwxZTlk",
    color: "from-[#229ED9]/20 to-[#229ED9]/5",
    borderColor: "hover:border-[#229ED9]/50",
    badgeColor: "bg-[#229ED9]/15 text-[#229ED9]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#229ED9]">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
  },
  {
    name: "YouTube",
    handle: "@Jaybigmoney",
    description: "Watch market breakdowns, trade recaps, and educational content on our YouTube channel.",
    url: "https://www.youtube.com/@Jaybigmoney",
    color: "from-[#FF0000]/20 to-[#FF0000]/5",
    borderColor: "hover:border-[#FF0000]/50",
    badgeColor: "bg-[#FF0000]/15 text-[#FF0000]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#FF0000]">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    name: "Instagram",
    handle: "@j_ayyd",
    description: "Follow us on Instagram for trade setups, lifestyle content, and behind-the-scenes updates.",
    url: "https://www.instagram.com/j_ayyd/",
    color: "from-[#E1306C]/20 to-[#833AB4]/10",
    borderColor: "hover:border-[#E1306C]/50",
    badgeColor: "bg-[#E1306C]/15 text-[#E1306C]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" style={{fill: "url(#ig-gradient)"}}>
        <defs>
          <linearGradient id="ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f09433"/>
            <stop offset="25%" stopColor="#e6683c"/>
            <stop offset="50%" stopColor="#dc2743"/>
            <stop offset="75%" stopColor="#cc2366"/>
            <stop offset="100%" stopColor="#bc1888"/>
          </linearGradient>
        </defs>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    handle: "@j_ayyd",
    description: "Follow us on X for real-time market commentary, trade ideas, and updates from Biggest Jay.",
    url: "https://x.com/j_ayyd",
    color: "from-foreground/10 to-foreground/5",
    borderColor: "hover:border-foreground/30",
    badgeColor: "bg-foreground/10 text-foreground",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-foreground">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
]

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-20 bg-muted/30 border-b border-border/50">
        <div className="container max-w-4xl text-center">
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeIn}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Get In <span className="text-primary">Touch</span>
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Whether you&apos;re looking for capital management or elite education, we&apos;re here to help.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-background">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Please fill out the form below with your inquiry, and a member of our team will get back to you shortly.
              </p>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium">Service of Interest</label>
                  <select 
                    id="service" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 text-foreground"
                  >
                    <option value="" disabled>Select a service</option>
                    <option value="portfolio">Portfolio Management</option>
                    <option value="signals">Signal Service</option>
                    <option value="mentorship">Standard Mentorship</option>
                    <option value="private">Private 1-on-1 Mentorship</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <Textarea id="message" placeholder="How can we help you?" className="min-h-[120px]" />
                </div>
                
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Submit Inquiry
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">Direct Contact</h2>
                <p className="text-muted-foreground mb-8">
                  Prefer to reach out directly? Use the information below. We operate globally but maintain a presence in key financial hubs.
                </p>
              </div>

              <div className="grid gap-6">
                <Card className="bg-muted/10">
                  <CardContent className="p-6 flex items-start gap-4">
                    <Mail className="h-6 w-6 text-primary shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <p className="text-sm text-muted-foreground mb-2">Our team typically responds within 24 hours.</p>
                      <a href="mailto:contact@ewjcapital.com" className="text-primary hover:underline">contact@ewjcapital.com</a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-muted/10">
                  <CardContent className="p-6 flex items-start gap-4">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 fill-[#229ED9]">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Telegram DM</h3>
                      <p className="text-sm text-muted-foreground mb-2">Slide into our Telegram for fast, direct responses.</p>
                      <a
                        href="https://t.me/ewjcapital"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#229ED9] hover:underline font-medium"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Message us on Telegram
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-muted/10">
                  <CardContent className="p-6 flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Headquarters</h3>
                      <p className="text-sm text-muted-foreground">
                        Financial District<br/>
                        Global Operations
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-24 bg-muted/10 border-t border-border/50">
        <div className="container max-w-6xl">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 uppercase tracking-widest">
              Follow Along
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Connect With Us</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Stay up to date with market insights, trade recaps, and updates from EWJ Capital across our social channels.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex flex-col gap-4 p-6 rounded-2xl border border-border/50 bg-gradient-to-br ${s.color} ${s.borderColor} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20`}
              >
                {/* Icon + badge row */}
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-background/50">
                    {s.icon}
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${s.badgeColor}`}>
                    {s.name}
                  </span>
                </div>

                {/* Handle */}
                <div>
                  <p className="font-bold text-foreground text-base leading-tight">{s.handle}</p>
                </div>

                {/* Description */}
                <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                  {s.description}
                </p>

                {/* CTA */}
                <div className="flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                  <Send className="h-3 w-3" />
                  Visit {s.name}
                  <ArrowUpRight className="h-3 w-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
