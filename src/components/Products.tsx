import Image from "next/image";
import { products } from "@/data/mockData";

export default function Products() {
  return (
    <section id="productos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-bakery-gold/10 text-bakery-brown px-4 py-1.5 rounded-full text-sm font-semibold mb-4 font-poppins">
            Nuestros Productos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-poppins">
            <span className="gradient-text">Horneados con amor</span> cada día
          </h2>
          <p className="text-bakery-charcoal/70 max-w-2xl mx-auto font-poppins">
            Descubre nuestra selección de panes artesanales, pasteles
            personalizados y bollería fina, elaborados con los mejores
            ingredientes.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-bakery-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-gradient-bakery text-white text-xs font-semibold px-3 py-1 rounded-full font-poppins">
                  {product.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-bakery-brown mb-2 font-poppins">
                  {product.name}
                </h3>
                <p className="text-bakery-charcoal/70 text-sm leading-relaxed font-poppins">
                  {product.description}
                </p>
                <button className="mt-4 text-bakery-brown font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all font-poppins">
                  Más información
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
