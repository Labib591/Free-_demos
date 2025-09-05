import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Menu - Bella Vista Restaurant",
  description: "Explore our authentic Italian menu featuring handmade pasta, wood-fired pizzas, and traditional desserts. Fresh ingredients and authentic recipes.",
}

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
