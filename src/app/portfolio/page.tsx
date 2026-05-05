import type { Metadata } from "next"
import PortfolioPage from "./_page"

export const metadata: Metadata = {
  title: "Portfolio Management",
  description:
    "EWJ Capital's structured forex capital management program. A disciplined, risk-first approach to growing your capital with a 50/50 profit split. Apply today.",
  keywords: [
    "EWJ Capital portfolio", "managed forex account", "forex fund manager",
    "forex capital management", "forex profit sharing", "JohnDavid Chidera fund",
    "Biggest Jay capital management", "forex investment returns", "forex ROI",
    "forex portfolio management", "forex money management service",
  ],
  openGraph: {
    title: "Portfolio Management | EWJ Capital",
    description: "A disciplined, risk-first approach to growing your capital through structured forex management.",
  },
}

export default function Page() {
  return <PortfolioPage />
}
