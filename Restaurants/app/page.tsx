import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturedDishes } from "@/components/featured-dishes"
import { Testimonials } from "@/components/testimonials"

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturedDishes />
      <Testimonials />
    </>
  )
}
