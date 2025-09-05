import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact - Bella Vista Restaurant",
  description: "Contact Bella Vista Restaurant for reservations, questions, or feedback. Located in the heart of the city with easy access and parking.",
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
