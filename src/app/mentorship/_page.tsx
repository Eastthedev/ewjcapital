"use client"

import { motion } from "framer-motion"
import { BookOpen, CheckCircle2, Lock, Target, Users } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function MentorshipPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-20 bg-muted/30 border-b border-border/50">
        <div className="container max-w-4xl">
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeIn}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Learn to Trade with <span className="text-primary">Structure, Not Emotion</span>
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            A comprehensive, no-nonsense curriculum designed to build discipline and market mastery.
          </motion.p>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-24 bg-background">
        <div className="container max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What You&apos;ll Learn</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our mentorship program strips away the noise and focuses on the core pillars of consistent trading.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4 p-6 border border-border/50 rounded-xl bg-muted/10">
              <BookOpen className="h-8 w-8 text-primary shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Market Structure</h3>
                <p className="text-muted-foreground text-sm">Understand how price moves, identify true trends, and read the underlying sentiment of the market without relying on lagging indicators.</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 border border-border/50 rounded-xl bg-muted/10">
              <Lock className="h-8 w-8 text-primary shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Risk Management</h3>
                <p className="text-muted-foreground text-sm">The cornerstone of our philosophy. Learn precise position sizing, drawdown control, and capital preservation strategies.</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 border border-border/50 rounded-xl bg-muted/10">
              <Target className="h-8 w-8 text-primary shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Entry & Exit Strategies</h3>
                <p className="text-muted-foreground text-sm">Develop systematic criteria for entering the market, managing open positions, and taking profits at predefined levels.</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 border border-border/50 rounded-xl bg-muted/10">
              <Users className="h-8 w-8 text-primary shrink-0" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Trading Psychology</h3>
                <p className="text-muted-foreground text-sm">Overcome the emotional pitfalls of trading. Build a resilient mindset that executes the plan flawlessly regardless of recent outcomes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Mentorship Highlight */}
      <section id="private" className="py-24 bg-muted/20 border-y border-border/50">
        <div className="container max-w-5xl">
          <Card className="border-primary/20 bg-background/50 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 blur-2xl"></div>
            <div className="md:flex">
              <div className="p-8 md:p-12 md:w-2/3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6 uppercase tracking-widest">
                  Premium Offering
                </div>
                <h2 className="text-3xl font-bold mb-4">Private 1-on-1 Mentorship</h2>
                <p className="text-muted-foreground mb-6">
                  For individuals serious about accelerating their progress. Work directly with our head traders to dissect your habits, refine your edge, and build a personalized trading framework.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> Personalized guidance and portfolio review
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> Live trading sessions and real-time feedback
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> Highly limited slots to ensure quality
                  </li>
                </ul>
                <Button size="lg" asChild>
                  <Link href="/contact?service=private-mentorship">Apply for Private Mentorship</Link>
                </Button>
              </div>
              <div className="hidden md:flex md:w-1/3 bg-muted/30 items-center justify-center p-8 border-l border-border/50">
                <div className="text-center">
                  <Users className="h-16 w-16 text-primary/50 mx-auto mb-4" />
                  <p className="font-medium text-foreground">Elite Access</p>
                  <p className="text-xs text-muted-foreground mt-2">Application only. Subject to availability.</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Program Format & Standard CTA */}
      <section className="py-24 bg-background text-center">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-bold mb-6">Standard Mentorship Program</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join our structured, self-paced curriculum combined with group access and market breakdowns.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-left">
            <div className="p-6 border border-border/50 rounded-xl">
              <h4 className="font-semibold mb-2">Duration</h4>
              <p className="text-sm text-muted-foreground">Monthly program. Each standard mentorship runs for one month.</p>
            </div>
            <div className="p-6 border border-border/50 rounded-xl">
              <h4 className="font-semibold mb-2">Modules</h4>
              <p className="text-sm text-muted-foreground">Structured lessons from beginner to advanced.</p>
            </div>
            <div className="p-6 border border-border/50 rounded-xl">
              <h4 className="font-semibold mb-2">Support</h4>
              <p className="text-sm text-muted-foreground">Access to the EWJ student portal and weekly Q&A calls.</p>
            </div>
          </div>
          <Button size="lg" variant="outline" asChild className="px-8">
            <Link href="/contact?service=mentorship">Join Standard Mentorship</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
