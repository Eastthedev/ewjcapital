import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 mt-auto">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <img src="/logo.png" alt="EWJ Capital" className="h-16 w-auto object-contain" />
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm">
              Structured capital management and elite trading systems for disciplined investors. Where serious capital meets precision trading.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio Management</Link></li>
              <li><Link href="/mentorship" className="hover:text-primary transition-colors">Mentorship</Link></li>
              <li><Link href="/signals" className="hover:text-primary transition-colors">Signals</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Risk Disclaimer</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between">
          <p>© {new Date().getFullYear()} EWJ Capital. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex items-center gap-5">
            <a href="https://x.com/j_ayyd" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">X (Twitter)</a>
            <a href="https://www.instagram.com/j_ayyd/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Instagram</a>
            <a href="https://www.youtube.com/@Jaybigmoney" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">YouTube</a>
            <a href="https://t.me/+JHpwZRgtEOwxZTlk" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Telegram</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
