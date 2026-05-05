import type { Metadata } from "next"
import ContactPage from "./_page"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with EWJ Capital. Apply for capital management, join the mentorship program, subscribe to signals, or ask a general question. We respond within 24 hours.",
  keywords: [
    "EWJ Capital contact", "contact Biggest Jay", "contact JohnDavid Chidera",
    "EWJ Capital apply", "forex mentorship application", "forex capital management apply",
    "forex signals sign up", "reach EWJ Capital", "EWJ Capital Telegram",
    "EWJ Capital Instagram", "EWJ Capital YouTube", "Biggest Jay contact",
  ],
  openGraph: {
    title: "Contact EWJ Capital",
    description: "Reach out to EWJ Capital for capital management, mentorship, signals, or general inquiries.",
  },
}

export default function Page() {
  return <ContactPage />
}
