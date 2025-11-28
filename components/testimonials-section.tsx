"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alex Kumar",
    company: "Goldman Sachs",
    image: "/professional-man-headshot.png",
    quote:
      "The coaching program transformed my understanding of corporate culture and gave me the confidence I needed to land my dream job.",
    role: "Associate Analyst",
  },
  {
    name: "Priya Patel",
    company: "Microsoft",
    image: "/professional-woman-headshot.png",
    quote:
      "Amazing mentorship and hands-on project experience. I went from uncertain about my career path to confidently starting at Microsoft.",
    role: "Product Manager",
  },
  {
    name: "Marcus Johnson",
    company: "Deloitte",
    image: "/professional-headshot-man-consultant.jpg",
    quote:
      "The real-world simulations and guidance from industry experts made all the difference in my job search journey.",
    role: "Consultant",
  },
  {
    name: "Sofia Chen",
    company: "JPMorgan Chase",
    image: "/professional-headshot-woman-finance.jpg",
    quote:
      "Structured, comprehensive, and incredibly supportive. This program sets you up for long-term success in the corporate world.",
    role: "Business Analyst",
  },
];

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const next = () =>
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  const current = testimonials[currentTestimonial];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-4">
            Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from our graduates now thriving in top corporations
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-background rounded-lg p-8 md:p-12 shadow-md border border-border">
            <Quote className="w-12 h-12 text-accent mb-6" />

            <p className="text-xl md:text-2xl font-serif text-foreground mb-8 italic text-balance">
              "{current.quote}"
            </p>

            <div className="flex items-center gap-4">
              <img
                src={current.image || "/placeholder.svg"}
                alt={current.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-lg text-primary-foreground">
                  {current.name}
                </h3>
                <p className="text-sm text-muted-foreground">{current.role}</p>
                <p className="text-sm font-medium text-accent">
                  {current.company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition ${
                    index === currentTestimonial ? "bg-primary w-8" : "bg-muted"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full border border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
