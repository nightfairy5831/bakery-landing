import { bakeryInfo } from "@/data/mockData";

export default function Footer() {
  return (
    <footer className="bg-bakery-brown-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg
                width="32"
                height="32"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="18" cy="18" r="18" fill="url(#footer-logo)" />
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
                    id="footer-logo"
                    x1="0"
                    y1="0"
                    x2="36"
                    y2="36"
                  >
                    <stop offset="0%" stopColor="#D4A053" />
                    <stop offset="100%" stopColor="#E8C488" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-xl font-bold text-bakery-gold-light font-poppins">
                {bakeryInfo.name}
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed font-poppins">
              {bakeryInfo.tagline}. Horneando tradición desde 1985 en la Ciudad
              de México.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-bakery-gold-light mb-4 font-poppins">
              Enlaces
            </h4>
            <div className="space-y-2.5">
              {[
                { name: "Inicio", href: "#inicio" },
                { name: "Productos", href: "#productos" },
                { name: "Locales", href: "#locales" },
                { name: "Contacto", href: "#contacto" },
                { name: "Regístrate", href: "#registro" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-white/60 hover:text-bakery-gold-light transition-colors text-sm font-poppins"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-bakery-gold-light mb-4 font-poppins">
              Contacto
            </h4>
            <div className="space-y-2.5 text-sm text-white/60">
              <p className="font-poppins">{bakeryInfo.phone}</p>
              <p className="font-poppins">{bakeryInfo.email}</p>
              <div className="flex gap-4 pt-2">
                <a
                  href={bakeryInfo.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bakery-gold-light transition-colors"
                  aria-label="Facebook"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </a>
                <a
                  href={bakeryInfo.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bakery-gold-light transition-colors"
                  aria-label="Instagram"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="5" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1.5"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a
                  href={bakeryInfo.socialMedia.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bakery-gold-light transition-colors"
                  aria-label="WhatsApp"
                >
                  <svg
                    width="20"
                    height="20"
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
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-white/40 font-poppins">
          <p>&copy; 2026 {bakeryInfo.name}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
