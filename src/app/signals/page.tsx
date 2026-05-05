import type { Metadata } from "next"
import SignalsPage from "./_page"

export const metadata: Metadata = {
  title: "Forex Trading Signals",
  description:
    "Receive precise, risk-managed forex trading signals from EWJ Capital. Every signal includes entry, stop loss, and take profit levels. Consistency over hype.",
  keywords: [
    "forex signals", "best forex signals", "live forex signals", "accurate forex signals",
    "EWJ Capital signals", "Biggest Jay signals", "JohnDavid Chidera signals",
    "forex trade alerts", "forex entry signals", "forex stop loss signals",
    "forex take profit signals", "free forex signals", "premium forex signals",
    "forex signal service", "daily forex signals", "forex trading alerts",
    "risk managed forex signals", "high probability forex signals",
  ],
  openGraph: {
    title: "Forex Trading Signals | EWJ Capital",
    description: "Precise, risk-managed forex signals with exact entries, stop loss, and take profit by EWJ Capital.",
  },
}

export default function Page() {
  return <SignalsPage />
}
