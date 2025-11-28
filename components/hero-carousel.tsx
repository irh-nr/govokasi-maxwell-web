"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    headline: "Unlock Your Corporate Career Potential",
    subtext: "Learn directly from industry leaders and experienced corporate coaches",
    image: "/professional-office-coaching-session.jpg",
  },
  {
    headline: "Learn Directly From Top Corporate Coaches",
    subtext: "Access mentorship from executives at Fortune 500 companies",
    image: "/corporate-mentorship-coaching.jpg",
  },
  {
    headline: "Accelerate Your Professional Journey",
    subtext: "With structured mentorship and real-world project simulations",
    image: "/professional-growth-development.jpg",
  },
  {
    headline: "Transform Your Mindset, Skills & Future",
    subtext: "Become job-ready through comprehensive career development",
    image: "/career-transformation-success.jpg",
  },
]

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <section className="relative w-full h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={slide.image || "/placeholder.svg"} alt={slide.headline} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-purple-900/50" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center text-center text-white px-4">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-balance">{slide.headline}</h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-100">{slide.subtext}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-purple-700 transition">
                  Join Now
                </button>
                <button className="px-8 py-3 border-2 border-white text-white rounded-full font-medium hover:bg-white/10 transition">
                  Explore Programs
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/20 text-white hover:bg-white/40 transition"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/20 text-white hover:bg-white/40 transition"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  )
}
