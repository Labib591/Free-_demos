import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Bella Vista
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Authentic Italian Cuisine & Warm Hospitality
        </p>
        <p className="text-lg mb-12 text-gray-300 max-w-2xl mx-auto">
          Experience the finest Italian flavors crafted with passion and tradition. 
          From handmade pasta to wood-fired pizzas, every dish tells a story.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/menu">
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg">
              Order Now
            </Button>
          </Link>
          <Link href="/reservations">
            <Button size="lg" variant="outline" className="border-white text-black hover:bg-black hover:text-white px-8 py-3 text-lg">
              Reserve a Table
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
