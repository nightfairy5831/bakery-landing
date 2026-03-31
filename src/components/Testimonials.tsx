import { testimonials } from "@/data/mockData";

function StarIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="#D4A053"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M9 1.3l2.3 4.8 5.2.8-3.8 3.7.9 5.2L9 13.2l-4.6 2.6.9-5.2L1.5 6.9l5.2-.8L9 1.3z" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 20c0-3.3 2.7-6 6-6V8c-5.5 0-10 4.5-10 10v6h8v-4H6zm16 0c0-3.3 2.7-6 6-6V8c-5.5 0-10 4.5-10 10v6h8v-4h-4z"
        fill="#D4A053"
        opacity="0.2"
      />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-bakery-gold/10 text-bakery-brown px-4 py-1.5 rounded-full text-sm font-semibold mb-4 font-poppins">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-poppins">
            Lo que dicen{" "}
            <span className="gradient-text">nuestros clientes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-bakery-cream rounded-2xl p-8 relative"
            >
              <div className="absolute top-6 right-6">
                <QuoteIcon />
              </div>
              <div className="flex gap-0.5 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="text-bakery-charcoal/80 mb-6 leading-relaxed font-poppins">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-bakery-brown font-poppins">
                  {testimonial.name}
                </p>
                <p className="text-sm text-bakery-charcoal/50 font-poppins">
                  Sucursal {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
