"use client"

import { motion } from "framer-motion"
import { BarChart, Compass, Shield } from "lucide-react"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="py-20 bg-muted/30 border-b border-border/50">
        <div className="container max-w-4xl text-center">
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeIn}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About <span className="text-primary">EWJ Capital</span>
          </motion.h1>
          <motion.p 
            initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            A firm built on the unshakeable foundation of discipline, risk management, and structured growth.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-background">
        <div className="container max-w-4xl">
          <div className="prose prose-invert max-w-none text-muted-foreground text-lg">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="mb-6">
              Our story at EWJ Capital is rooted in a simple belief that trading is not a game of luck, but a business that rewards structure, discipline, and clarity.
            </p>
            <p className="mb-6">
              It began with a growing frustration with the retail trading space, where many ambitious individuals enter the markets full of potential but struggle due to a lack of structure, poor risk management, and emotional decision making. The industry is filled with unrealistic promises and a culture that often treats trading like gambling rather than a profession. We knew there had to be a better way, one built on discipline, precision, and a clear framework.
            </p>
            <p className="mb-6">
              Through years of studying market behavior, understanding liquidity, and refining risk management, JohnDavid Chidera, known as Biggest Jay, developed an approach centered on consistency and high probability execution. What started as a personal journey has evolved into EWJ Capital, a platform designed to share that perspective with traders who are serious about growth.
            </p>
            <p className="mb-6">
              Today, EWJ Capital stands as a space for those who want to approach the markets differently. Whether through capital management, trade insights, or mentorship, everything we do is built on the same foundation. We focus on structure, we respect risk, and we execute with intent.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-muted/10 border-y border-border/50">
        <div className="container max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Philosophy</h2>
            <p className="text-muted-foreground">The three pillars that guide every decision at EWJ Capital.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-background p-8 rounded-xl border border-border/50">
              <Shield className="h-12 w-12 text-primary mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Risk Management First</h3>
              <p className="text-sm text-muted-foreground">
                We believe that defense wins championships. Protecting the downside is more important than swinging for the fences. If you can survive the inevitable drawdowns, the upside takes care of itself.
              </p>
            </div>
            
            <div className="bg-background p-8 rounded-xl border border-border/50">
              <BarChart className="h-12 w-12 text-primary mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Data-Driven Decisions</h3>
              <p className="text-sm text-muted-foreground">
                Emotion is the enemy of the trader. Every entry, exit, and sizing decision is backed by systematic rules and backtested data. We execute the plan without hesitation.
              </p>
            </div>
            
            <div className="bg-background p-8 rounded-xl border border-border/50">
              <Compass className="h-12 w-12 text-primary mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Long-Term Sustainability</h3>
              <p className="text-sm text-muted-foreground">
                We are not interested in a volatile month of massive gains followed by account ruin. We aim for the smooth, consistent equity curve that defines true professionalism in the markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-background">
        <div className="container max-w-4xl">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3">
              <div className="aspect-square bg-muted rounded-2xl overflow-hidden border border-border/50 relative">
                <img 
                  src="/founder.jpg" 
                  alt="JohnDavid Chidera (Biggest Jay)" 
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-3xl font-bold mb-1">JohnDavid Chidera</h2>
              <p className="text-lg text-muted-foreground font-medium mb-1">Biggest Jay</p>
              <h3 className="text-xl text-primary font-medium mb-6">Founder &amp; CEO, EWJ Capital</h3>
              <div className="prose prose-invert max-w-none text-muted-foreground">
                <p className="mb-4">
                  JohnDavid Chidera, widely known as Biggest Jay, is a forex trader, entrepreneur, and the Founder and Chief Executive Officer of EWJ Capital. He is recognized for his structured approach to trading, where discipline, risk management, and consistency take priority over speculation.
                </p>
                <p className="mb-4">
                  With years of hands on experience in the financial markets, JohnDavid specializes in market structure, liquidity analysis, and high probability trade execution. His methodology is built on understanding how the market moves, managing risk effectively, and focusing on repeatable results rather than short term gains.
                </p>
                <p className="mb-4">
                  As the CEO of EWJ Capital, he has built a trading platform focused on professional standards, offering capital management, forex signals, and mentorship for traders who want a more disciplined and strategic approach to the markets. His work is centered on helping traders develop clarity, improve decision making, and approach trading as a long term business.
                </p>
                <p>
                  Through EWJ Capital, JohnDavid continues to share practical insights and structured guidance, positioning himself as a trusted voice in forex trading, risk management, and trader development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
