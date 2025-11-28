"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-serif font-bold text-primary-300">
              Maxwell
            </span>
            <span className="text-xs text-muted-foreground ml-2">
              x GOVOKASI
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#coaches"
              className="text-sm font-medium hover:text-primary transition"
            >
              Coaches
            </a>
            <a
              href="#programs"
              className="text-sm font-medium hover:text-primary transition"
            >
              Programs
            </a>
            <a
              href="#journey"
              className="text-sm font-medium hover:text-primary transition"
            >
              Journey
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium hover:text-primary transition"
            >
              Testimonials
            </a>
            <a
              href="#about"
              className="text-sm font-medium hover:text-primary transition"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-sm font-medium hover:text-primary transition"
            >
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <button className="hidden md:block px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition">
            Join Program
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-4">
            <a
              href="#coaches"
              className="block text-sm font-medium hover:text-primary transition"
            >
              Coaches
            </a>
            <a
              href="#programs"
              className="block text-sm font-medium hover:text-primary transition"
            >
              Programs
            </a>
            <a
              href="#journey"
              className="block text-sm font-medium hover:text-primary transition"
            >
              Journey
            </a>
            <a
              href="#testimonials"
              className="block text-sm font-medium hover:text-primary transition"
            >
              Testimonials
            </a>
            <a
              href="#about"
              className="block text-sm font-medium hover:text-primary transition"
            >
              About
            </a>
            <a
              href="#contact"
              className="block text-sm font-medium hover:text-primary transition"
            >
              Contact
            </a>
            <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition">
              Join Program
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
