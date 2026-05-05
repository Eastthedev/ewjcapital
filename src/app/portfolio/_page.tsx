"use client"

import { motion } from "framer-motion"
import { CheckCircle2, ShieldAlert, Target } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-20 bg-muted/30 border-b border-border/50">
        <div className="container max-w-4xl">
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeIn}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Capital <span className="text-primary">Management</span>
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            A disciplined, hands-off approach to wealth accumulation for high-net-worth individuals.
          </motion.p>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-24 bg-background">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Program Overview</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Our capital management service is built on strict risk control systems designed to reduce drawdowns and preserve capital while seeking consistent returns.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Minimum Allocation</h3>
                    <p className="text-3xl font-bold text-foreground mb-1">$20,000</p>
                    <p className="text-sm text-muted-foreground">Required to enter the program.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Performance Fee</h3>
                    <p className="text-3xl font-bold text-foreground mb-1">50/50 Split</p>
                    <p className="text-sm text-muted-foreground">High-water mark principle applies.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-muted/20 p-8 rounded-2xl border border-border/50">
              <h3 className="text-2xl font-bold mb-6">Who It&apos;s For</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Investors with a minimum of $20k liquid capital.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Individuals with a long-term mindset, not seeking &quot;get rich quick&quot; schemes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Risk-aware investors who value capital preservation over reckless aggression.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/10 border-y border-border/50">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-12">The Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: "1", title: "Application & Screening", desc: "We review your financial profile to ensure alignment." },
              { num: "2", title: "Capital Allocation", desc: "Funds are deposited into your segregated brokerage account." },
              { num: "3", title: "Active Management", desc: "Our systems trade your account with strict risk parameters." },
              { num: "4", title: "Profit Sharing", desc: "Periodic payouts based on high-water mark profits." }
            ].map((step, idx) => (
              <div key={idx} className="bg-background p-6 rounded-xl border border-border/50 relative">
                <span className="absolute -top-4 -left-4 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg border-4 border-background">{step.num}</span>
                <h4 className="font-semibold text-lg mb-2 mt-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Management */}
      <section className="py-24 bg-background">
        <div className="container max-w-4xl text-center">
          <ShieldAlert className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6">Our Commitment to Risk Control</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            “Our strategy is built on strict risk control systems designed to reduce drawdowns and preserve capital.”
          </p>
          <div className="p-6 bg-destructive/10 rounded-xl border border-destructive/20 text-sm text-left">
            <strong className="text-foreground">Please Note:</strong> We do not offer guaranteed returns. Financial markets involve inherent risks, and past performance is never a guarantee of future results. We encourage all prospective clients to review our full risk disclosure before proceeding.
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary/5 border-t border-border/50 text-center">
        <div className="container max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">Ready to Allocate Capital?</h2>
          <p className="text-muted-foreground mb-8">
            Complete the preliminary application form to begin the screening process.
          </p>
          <Button size="lg" asChild className="px-8">
            <Link href="/contact?service=portfolio">Apply for Portfolio Management</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
