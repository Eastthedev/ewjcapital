"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, BarChart3, LineChart, TrendingUp, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-6 py-24 md:py-32 lg:py-40 overflow-hidden flex items-center justify-center min-h-[80vh]">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        <motion.div 
          className="container relative z-10 mx-auto text-center max-w-4xl"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            Where Serious Capital Meets <span className="text-primary">Precision Trading</span>
          </motion.h1>
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            EWJ Capital provides structured capital management and elite trading systems for disciplined investors.
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-md">
              <Link href="/portfolio">
                Apply for Capital Management <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-md">
              <Link href="#services">Explore Services</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>



      {/* Services Overview */}
      <section id="services" className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tailored solutions for high-net-worth individuals and serious traders seeking consistent, structured growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Cards */}
            <Card className="group hover:border-primary/50 transition-colors bg-card/50 backdrop-blur">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Portfolio</CardTitle>
                <CardDescription>Capital Management</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-6">
                  Hands-off capital allocation with our strict risk-managed trading systems.
                </p>
                <Link href="/portfolio" className="text-sm font-medium text-primary flex items-center group-hover:underline">
                  Learn more <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:border-primary/50 transition-colors bg-card/50 backdrop-blur">
              <CardHeader>
                <TrendingUp className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Signals</CardTitle>
                <CardDescription>Precision Entries</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-6">
                  Actionable trade entries with exact stop-loss and take-profit levels.
                </p>
                <Link href="/signals" className="text-sm font-medium text-primary flex items-center group-hover:underline">
                  Learn more <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:border-primary/50 transition-colors bg-card/50 backdrop-blur">
              <CardHeader>
                <LineChart className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Mentorship</CardTitle>
                <CardDescription>Structured Education</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-6">
                  Comprehensive curriculum on market structure and trading psychology.
                </p>
                <Link href="/mentorship" className="text-sm font-medium text-primary flex items-center group-hover:underline">
                  Learn more <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:border-primary/50 transition-colors bg-card/50 backdrop-blur relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg z-10">Premium</div>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Private Mentorship</CardTitle>
                <CardDescription>1-on-1 Guidance</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-6">
                  Direct access and personalized coaching for accelerated mastery.
                </p>
                <Link href="/mentorship#private" className="text-sm font-medium text-primary flex items-center group-hover:underline">
                  Apply now <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A streamlined, professional process designed for serious participants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Choose a Service", desc: "Select the offering that aligns with your capital and goals." },
              { step: "02", title: "Get Onboarded", desc: "Complete our screening and application process." },
              { step: "03", title: "Execute Strategy", desc: "Deploy capital or begin the educational curriculum." },
              { step: "04", title: "Grow Capital", desc: "Achieve structured, long-term growth and skill development." }
            ].map((item, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-primary">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-border/50" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Built on Discipline. <br/><span className="text-primary">Driven by Data.</span></h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Performance Philosophy</h3>
                  <p className="text-muted-foreground">We prioritize consistent, sustainable growth over reckless, short-term gains. Our models are built to perform across various market conditions with strict adherence to our ruleset.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Risk Management Focus</h3>
                  <p className="text-muted-foreground">Capital preservation is our primary objective. Every decision made within EWJ Capital is heavily weighted towards minimizing drawdowns and protecting the downside.</p>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden border border-border/50 bg-card/30 flex items-center justify-center">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent"></div>
               {/* Minimal abstract representation of a chart/data */}
               <div className="grid grid-cols-5 gap-4 items-end h-48 opacity-20">
                  <div className="w-8 md:w-12 bg-primary h-[40%] rounded-t-sm"></div>
                  <div className="w-8 md:w-12 bg-primary h-[55%] rounded-t-sm"></div>
                  <div className="w-8 md:w-12 bg-primary h-[45%] rounded-t-sm"></div>
                  <div className="w-8 md:w-12 bg-primary h-[80%] rounded-t-sm"></div>
                  <div className="w-8 md:w-12 bg-primary h-[100%] rounded-t-sm"></div>
               </div>
               <div className="absolute inset-0 backdrop-blur-[2px]"></div>
               <div className="relative z-10 text-center">
                  <span className="text-4xl font-bold tracking-widest text-foreground/80 block mb-2">EWJ</span>
                  <span className="text-sm tracking-[0.3em] text-primary uppercase">Structured Edge</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 border-t border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Work With a Structured Trading Firm?</h2>
          <p className="text-lg text-muted-foreground mb-10">
            Join a community of disciplined investors and traders. Apply for our management program or start your mentorship journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/portfolio">Apply Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/mentorship">Join Mentorship</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
