import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reservations - Bella Vista Restaurant",
  description: "Make a reservation at Bella Vista Restaurant. Book your table for an unforgettable Italian dining experience.",
}

export default function ReservationsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
