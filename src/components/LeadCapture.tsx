"use client";

import { useState } from "react";
import { interestTags } from "@/data/mockData";

export default function LeadCapture() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    selectedTags: [] as string[],
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tag)
        ? prev.selectedTags.filter((t) => t !== tag)
        : [...prev.selectedTags, tag],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission — in production this would send to a backend / CRM
    console.log("Lead captured:", formData);
    setSubmitted(true);
  };

  return (
    <section
      id="registro"
      className="py-20 bg-gradient-to-br from-bakery-brown-dark via-bakery-brown to-bakery-gold"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl">
          {submitted ? (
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
              <h3 className="text-2xl font-bold text-bakery-brown mb-2 font-poppins">
                ¡Gracias por registrarte!
              </h3>
              <p className="text-bakery-charcoal/70 font-poppins">
                Te enviaremos ofertas y novedades a tu correo muy pronto.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <span className="inline-block bg-bakery-gold/10 text-bakery-brown px-4 py-1.5 rounded-full text-sm font-semibold mb-4 font-poppins">
                  Ofertas Exclusivas
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 font-poppins">
                  <span className="gradient-text">Recibe promociones</span> y
                  novedades
                </h2>
                <p className="text-bakery-charcoal/70 font-poppins">
                  Selecciona tus intereses y te enviaremos información
                  personalizada.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-bakery-charcoal mb-1.5 font-poppins"
                  >
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-bakery-gold focus:ring-2 focus:ring-bakery-gold/20 outline-none transition font-poppins"
                    placeholder="Tu nombre"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-bakery-charcoal mb-1.5 font-poppins"
                  >
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-bakery-gold focus:ring-2 focus:ring-bakery-gold/20 outline-none transition font-poppins"
                    placeholder="tu@correo.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-bakery-charcoal mb-1.5 font-poppins"
                  >
                    Teléfono (opcional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-bakery-gold focus:ring-2 focus:ring-bakery-gold/20 outline-none transition font-poppins"
                    placeholder="+52 55 1234 5678"
                  />
                </div>

                {/* Interest Tags */}
                <div>
                  <label className="block text-sm font-medium text-bakery-charcoal mb-3 font-poppins">
                    ¿Qué te interesa?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interestTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all font-poppins ${
                          formData.selectedTags.includes(tag)
                            ? "bg-gradient-bakery text-white shadow-md"
                            : "bg-bakery-cream text-bakery-charcoal hover:bg-bakery-gold/20"
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-gradient-bakery text-white py-3.5 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity font-poppins"
                >
                  Registrarme
                </button>

                <p className="text-xs text-center text-bakery-charcoal/50 font-poppins">
                  Al registrarte aceptas recibir comunicaciones de nuestra
                  panadería. Puedes darte de baja en cualquier momento.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
