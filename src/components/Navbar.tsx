"use client";

import { useState } from "react";
import { bakeryInfo } from "@/data/mockData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Productos", href: "#productos" },
    { name: "Locales", href: "#locales" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2">
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <circle cx="18" cy="18" r="18" fill="url(#logo-grad)" />
              <path
                d="M10 22c0-4 3-8 8-8s8 4 8 8"
                stroke="#FFF8F0"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M14 22c0-2 1.5-4 4-4s4 2 4 4"
                stroke="#FFF8F0"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="18"
                y1="10"
                x2="18"
                y2="14"
                stroke="#FFF8F0"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="13"
                y1="11"
                x2="14.5"
                y2="14.5"
                stroke="#FFF8F0"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="23"
                y1="11"
                x2="21.5"
                y2="14.5"
                stroke="#FFF8F0"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="logo-grad"
                  x1="0"
                  y1="0"
                  x2="36"
                  y2="36"
                >
                  <stop offset="0%" stopColor="#6B3A2A" />
                  <stop offset="100%" stopColor="#D4A053" />
                </linearGradient>
              </defs>
            </svg>
            <span className="text-xl md:text-2xl font-bold gradient-text font-poppins">
              {bakeryInfo.name}
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-bakery-charcoal hover:text-bakery-brown font-medium transition-colors font-poppins"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#registro"
              className="bg-gradient-bakery text-white px-6 py-2.5 rounded-full font-semibold hover:opacity-90 transition-opacity font-poppins"
            >
              Regístrate
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6B3A2A"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {isOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-bakery-cream">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 text-bakery-charcoal hover:text-bakery-brown font-medium font-poppins"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#registro"
              onClick={() => setIsOpen(false)}
              className="inline-block mt-2 bg-gradient-bakery text-white px-6 py-2.5 rounded-full font-semibold font-poppins"
            >
              Regístrate
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
