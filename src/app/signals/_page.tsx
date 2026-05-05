"use client"

import { motion } from "framer-motion"
import { Activity, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function SignalsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-20 bg-muted/30 border-b border-border/50">
        <div className="container max-w-4xl">
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeIn}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Precision <span className="text-primary">Trading Signals</span>
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Actionable trade ideas built on discipline, consistency, and strict risk parameters.
          </motion.p>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-24 bg-background">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">What&apos;s Included</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Gain access to our internal trade setups. We don&apos;t just give you a direction; we provide a complete, manageable trading plan for every setup.
              </p>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg mt-1">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Exact Trade Entries</h3>
                    <p className="text-sm text-muted-foreground">Precise price levels to enter the market, removing ambiguity and hesitation.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg mt-1">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Stop Loss & Take Profit</h3>
                    <p className="text-sm text-muted-foreground">Every signal includes predefined invalidation levels and target zones to maintain proper R:R.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg mt-1">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Risk-Focused Approach</h3>
                    <p className="text-sm text-muted-foreground">We specify the recommended risk percentage per trade to protect your account equity.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg mt-1">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Real-Time Management</h3>
                    <p className="text-sm text-muted-foreground">Updates on when to move stops to breakeven or close positions early based on market shifts.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl -z-10 rounded-full"></div>
              <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                <div className="border-b border-border/50 pb-4 mb-4 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <span className="font-semibold">EUR/USD Setup</span>
                  </div>
                  <span className="text-xs font-mono bg-primary/10 text-primary px-2 py-1 rounded">LIMIT BUY</span>
                </div>
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Entry:</span>
                    <span className="text-foreground font-medium">1.08550</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stop Loss:</span>
                    <span className="text-destructive font-medium">1.08300 (25 pips)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Take Profit 1:</span>
                    <span className="text-primary font-medium">1.09050 (50 pips)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Take Profit 2:</span>
                    <span className="text-primary font-medium">1.09550 (100 pips)</span>
                  </div>
                  <div className="pt-4 border-t border-border/50 flex justify-between">
                    <span className="text-muted-foreground">Risk:</span>
                    <span className="text-foreground">1% of Account</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning / Philosophy */}
      <section className="py-24 bg-muted/20 border-y border-border/50 text-center">
        <div className="container max-w-3xl">
          <ShieldAlert className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6">Consistency Over Hype</h2>
          <p className="text-lg text-muted-foreground mb-8">
            The EWJ Capital Signal Service is not a &quot;get rich quick&quot; scheme. We do not promise guaranteed profits or daily winners. We promise discipline, strict adherence to our proven setups, and transparent reporting. 
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="p-4 bg-background rounded-lg border border-border/50">
              <h4 className="font-semibold text-destructive mb-2">What We Avoid</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>- Overleveraging accounts</li>
                <li>- Trading out of boredom</li>
                <li>- Moving stop losses further into the negative</li>
              </ul>
            </div>
            <div className="p-4 bg-background rounded-lg border border-border/50">
              <h4 className="font-semibold text-primary mb-2">What We Deliver</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>- High-probability setups only</li>
                <li>- Capital preservation first</li>
                <li>- Professional, emotionless execution</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background text-center">
        <div className="container max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">Start Executing Like a Professional</h2>
          <p className="text-muted-foreground mb-8">
            Join the EWJ Capital Signal Service today and trade alongside our structured systems.
          </p>
          <Button size="lg" asChild className="px-8 group">
            <Link href="/contact?service=signals">
              Join Signal Service <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
