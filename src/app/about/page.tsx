import type { Metadata } from "next"
import AboutPage from "./_page"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about EWJ Capital and its founder JohnDavid Chidera, known as Biggest Jay — a forex trader and entrepreneur building a structured, disciplined trading platform for serious market participants.",
  keywords: [
    "JohnDavid Chidera", "Biggest Jay", "EWJ Capital founder", "Biggest Jay biography",
    "JohnDavid Chidera forex trader", "Biggest Jay forex trader", "EWJ Capital about",
    "who is Biggest Jay", "who is JohnDavid Chidera", "forex trader biography",
    "forex entrepreneur", "EWJ Capital story", "forex trading firm founder",
    "structured trading approach", "disciplined forex trader",
  ],
  openGraph: {
    title: "About EWJ Capital | JohnDavid Chidera (Biggest Jay)",
    description: "The story behind EWJ Capital and its founder JohnDavid Chidera (Biggest Jay) — built on structure, discipline, and precision trading.",
  },
}

export default function Page() {
  return <AboutPage />
}
