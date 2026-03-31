import { locations } from "@/data/mockData";

function StarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="#D4A053"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M8 1l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 11.8 3.8 14l.8-4.7L1.2 6l4.7-.7L8 1z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="#6B3A2A"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 2C6.7 2 4 4.7 4 8c0 5 6 10 6 10s6-5 6-10c0-3.3-2.7-6-6-6z" />
      <circle cx="10" cy="8" r="2" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="#6B3A2A"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4v4l2.5 1.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="#6B3A2A"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 2h3l1.5 4-2 1.5a9 9 0 004 4L11 10l4 1.5v3c0 .6-.4 1-1 1C7 15 1 9 1 3.5c0-.6.4-1 1-1h.5z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.64 9.2c0-.63-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.92a8.78 8.78 0 002.68-6.62z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.83.86-3.04.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 009 18z"
        fill="#34A853"
      />
      <path
        d="M3.96 10.71A5.41 5.41 0 013.68 9c0-.59.1-1.17.28-1.71V4.96H.96A9 9 0 000 9c0 1.45.35 2.82.96 4.04l3-2.33z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59A9 9 0 009 0 9 9 0 00.96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function Locations() {
  return (
    <section id="locales" className="py-20 bg-bakery-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-bakery-gold/10 text-bakery-brown px-4 py-1.5 rounded-full text-sm font-semibold mb-4 font-poppins">
            Nuestros Locales
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-poppins">
            <span className="gradient-text">Encuéntranos</span> cerca de ti
          </h2>
          <p className="text-bakery-charcoal/70 max-w-2xl mx-auto font-poppins">
            Visítanos en cualquiera de nuestras sucursales en la Ciudad de
            México. Cada local ofrece la misma calidad y calidez que nos
            caracteriza.
          </p>
        </div>

        {/* Google Business Badge */}
        <div className="flex items-center justify-center gap-2 mb-12">
          <GoogleIcon />
          <span className="text-sm text-bakery-charcoal/70 font-poppins">
            Verificado en Google Business
          </span>
        </div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location) => (
            <div
              key={location.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              {/* Map placeholder */}
              <div className="relative h-40 bg-bakery-cream rounded-xl mb-5 overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <MapPinIcon />
                  <p className="text-xs text-bakery-charcoal/50 mt-1 font-poppins">
                    Ver en Google Maps
                  </p>
                </div>
                <a
                  href={location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0"
                  aria-label={`Ver ${location.name} en Google Maps`}
                />
              </div>

              <h3 className="text-lg font-bold text-bakery-brown mb-3 font-poppins">
                {location.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <span className="text-sm font-semibold text-bakery-charcoal font-poppins">
                  {location.googleBusinessRating}
                </span>
                <span className="text-sm text-bakery-charcoal/50 font-poppins">
                  ({location.reviewCount} reseñas)
                </span>
              </div>

              {/* Info */}
              <div className="space-y-2.5 text-sm">
                <div className="flex items-start gap-2">
                  <MapPinIcon />
                  <span className="text-bakery-charcoal/80 font-poppins">
                    {location.address}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ClockIcon />
                  <span className="text-bakery-charcoal/80 font-poppins">
                    {location.hours}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneIcon />
                  <span className="text-bakery-charcoal/80 font-poppins">
                    {location.phone}
                  </span>
                </div>
              </div>

              {/* CTA */}
              <a
                href={location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full block text-center bg-gradient-bakery text-white py-2.5 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity font-poppins"
              >
                Cómo llegar
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
