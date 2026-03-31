import Image from "next/image";
import { bakeryInfo } from "@/data/mockData";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-20"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1920&h=1080&fit=crop"
          alt="Panadería artesanal"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bakery-brown-dark/90 via-bakery-brown/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <span className="inline-block bg-bakery-gold/20 text-bakery-gold-light border border-bakery-gold/30 px-4 py-1.5 rounded-full text-sm font-medium mb-6 font-poppins">
            Desde 1985 — Tradición Artesanal
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 font-poppins">
            El arte de hornear{" "}
            <span className="text-bakery-gold-light">con pasión</span>
          </h1>
          <p className="text-lg sm:text-xl text-bakery-cream/90 mb-8 leading-relaxed font-poppins">
            {bakeryInfo.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#productos"
              className="bg-gradient-gold text-bakery-brown-dark px-8 py-3.5 rounded-full font-semibold text-center hover:opacity-90 transition-opacity font-poppins"
            >
              Ver Productos
            </a>
            <a
              href="#locales"
              className="border-2 border-bakery-cream/50 text-white px-8 py-3.5 rounded-full font-semibold text-center hover:bg-white/10 transition-colors font-poppins"
            >
              Nuestros Locales
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12">
            <div>
              <p className="text-3xl font-bold text-bakery-gold-light font-poppins">
                40+
              </p>
              <p className="text-sm text-bakery-cream/70 font-poppins">
                Años de experiencia
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-bakery-gold-light font-poppins">
                3
              </p>
              <p className="text-sm text-bakery-cream/70 font-poppins">
                Locales en CDMX
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-bakery-gold-light font-poppins">
                50+
              </p>
              <p className="text-sm text-bakery-cream/70 font-poppins">
                Variedades diarias
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
