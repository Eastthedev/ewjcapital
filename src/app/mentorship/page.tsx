import type { Metadata } from "next"
import MentorshipPage from "./_page"

export const metadata: Metadata = {
  title: "Forex Mentorship",
  description:
    "Learn forex trading the right way with EWJ Capital's structured mentorship program by JohnDavid Chidera (Biggest Jay). Monthly programs covering market structure, risk management, and trading psychology.",
  keywords: [
    "forex mentorship", "forex mentor", "Biggest Jay mentorship", "JohnDavid Chidera course",
    "EWJ Capital mentorship", "learn forex trading", "forex coaching", "forex education",
    "1 on 1 forex coaching", "private forex mentor", "forex for beginners",
    "advanced forex course", "forex trading psychology", "market structure course",
    "forex discipline", "trading mindset", "forex academy",
  ],
  openGraph: {
    title: "Forex Mentorship | EWJ Capital",
    description: "Monthly structured forex mentorship by Biggest Jay. Market structure, risk management, and trading psychology for serious traders.",
  },
}

export default function Page() {
  return <MentorshipPage />
}
