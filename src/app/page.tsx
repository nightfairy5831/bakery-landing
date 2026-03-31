import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";
import Locations from "@/components/Locations";
import LeadCapture from "@/components/LeadCapture";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Testimonials />
        <Locations />
        <LeadCapture />
        <Contact />
      </main>
      <Footer />

      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Bakery",
            name: "La Casa del Pan",
            description:
              "Panadería artesanal en la Ciudad de México. Pan fresco, pasteles personalizados, bollería fina y café de especialidad desde 1985.",
            url: "https://www.lacasadelpan.com",
            telephone: "+52 55 1234 5678",
            email: "info@lacasadelpan.com",
            foundingDate: "1985",
            priceRange: "$$",
            servesCuisine: "Panadería artesanal mexicana",
            address: [
              {
                "@type": "PostalAddress",
                streetAddress: "Av. Tamaulipas 142",
                addressLocality: "Condesa, Ciudad de México",
                addressCountry: "MX",
              },
              {
                "@type": "PostalAddress",
                streetAddress: "Calle Orizaba 89",
                addressLocality: "Roma Norte, Ciudad de México",
                addressCountry: "MX",
              },
              {
                "@type": "PostalAddress",
                streetAddress: "Av. Presidente Masaryk 310",
                addressLocality: "Polanco, Ciudad de México",
                addressCountry: "MX",
              },
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              reviewCount: "992",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "07:00",
                closes: "21:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Sunday",
                opens: "08:00",
                closes: "15:00",
              },
            ],
          }),
        }}
      />
    </>
  );
}
