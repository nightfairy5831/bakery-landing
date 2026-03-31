"use client";

import { useState } from "react";
import { bakeryInfo } from "@/data/mockData";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contacto" className="py-20 bg-bakery-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-bakery-gold/10 text-bakery-brown px-4 py-1.5 rounded-full text-sm font-semibold mb-4 font-poppins">
            Contacto
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-poppins">
            <span className="gradient-text">Contáctanos</span>
          </h2>
          <p className="text-bakery-charcoal/70 max-w-xl mx-auto font-poppins">
            ¿Tienes alguna pregunta o deseas hacer un pedido especial? Estamos
            aquí para ayudarte.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-bakery rounded-xl flex items-center justify-center shrink-0">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 3h4l2 5-2.5 2a11 11 0 005 5L14 13l5 2v4c0 .6-.4 1-1 1C9 20 2 13 2 4c0-.6.4-1 1-1z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-bakery-brown font-poppins">
                  Teléfono
                </h3>
                <p className="text-bakery-charcoal/70 font-poppins">
                  {bakeryInfo.phone}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-bakery rounded-xl flex items-center justify-center shrink-0">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="18" height="14" rx="2" />
                  <path d="M2 6l9 6 9-6" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-bakery-brown font-poppins">
                  Correo electrónico
                </h3>
                <p className="text-bakery-charcoal/70 font-poppins">
                  {bakeryInfo.email}
                </p>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-bakery rounded-xl flex items-center justify-center shrink-0">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="4" />
                  <rect x="2" y="2" width="18" height="18" rx="5" />
                  <circle cx="16.5" cy="5.5" r="1" fill="white" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-bakery-brown font-poppins">
                  Redes sociales
                </h3>
                <div className="flex gap-4 mt-2">
                  {/* Facebook */}
                  <a
                    href={bakeryInfo.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bakery-charcoal/60 hover:text-bakery-brown transition-colors"
                    aria-label="Facebook"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a
                    href={bakeryInfo.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bakery-charcoal/60 hover:text-bakery-brown transition-colors"
                    aria-label="Instagram"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                    </svg>
                  </a>
                  {/* WhatsApp */}
                  <a
                    href={bakeryInfo.socialMedia.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bakery-charcoal/60 hover:text-bakery-brown transition-colors"
                    aria-label="WhatsApp"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.5 14.4l-2-1a1 1 0 00-1 .2l-.7.8a.8.8 0 01-1 .1 10 10 0 01-3.3-3.3.8.8 0 01.1-1l.8-.7a1 1 0 00.2-1l-1-2a1 1 0 00-.9-.6h-.5A2.3 2.3 0 006 8.2a7 7 0 001.3 4 12 12 0 004.5 4.5 7 7 0 004 1.3 2.3 2.3 0 002.3-2.1v-.5a1 1 0 00-.6-.9z" />
                      <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1012 2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={bakeryInfo.socialMedia.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-600 transition-colors font-poppins"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="white"
              >
                <path d="M17.5 14.4l-2-1a1 1 0 00-1 .2l-.7.8a.8.8 0 01-1 .1 10 10 0 01-3.3-3.3.8.8 0 01.1-1l.8-.7a1 1 0 00.2-1l-1-2a1 1 0 00-.9-.6h-.5A2.3 2.3 0 006 8.2a7 7 0 001.3 4 12 12 0 004.5 4.5 7 7 0 004 1.3 2.3 2.3 0 002.3-2.1v-.5a1 1 0 00-.6-.9z" />
                <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1012 2z" />
              </svg>
              Escríbenos por WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            {sent ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 17l7 7L26 8" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-bakery-brown mb-2 font-poppins">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-bakery-charcoal/70 font-poppins">
                  Te responderemos lo antes posible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-bakery-charcoal mb-1.5 font-poppins"
                  >
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-bakery-gold focus:ring-2 focus:ring-bakery-gold/20 outline-none transition font-poppins"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-bakery-charcoal mb-1.5 font-poppins"
                  >
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-bakery-gold focus:ring-2 focus:ring-bakery-gold/20 outline-none transition font-poppins"
                    placeholder="tu@correo.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-bakery-charcoal mb-1.5 font-poppins"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-bakery-gold focus:ring-2 focus:ring-bakery-gold/20 outline-none transition resize-none font-poppins"
                    placeholder="¿En qué podemos ayudarte?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-bakery text-white py-3.5 rounded-full font-semibold hover:opacity-90 transition-opacity font-poppins"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
