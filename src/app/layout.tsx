import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Casa del Pan | Panadería Artesanal en CDMX - Pan Fresco Diario",
  description:
    "Descubre la mejor panadería artesanal de la Ciudad de México. Pan fresco, pasteles personalizados, bollería fina y café de especialidad. 3 sucursales: Condesa, Roma Norte y Polanco. Desde 1985.",
  keywords: [
    "panadería artesanal CDMX",
    "pan artesanal Ciudad de México",
    "pasteles personalizados CDMX",
    "bollería fina Condesa",
    "panadería Roma Norte",
    "panadería Polanco",
    "pan fresco diario",
    "café de especialidad México",
    "catering panadería eventos",
    "La Casa del Pan",
  ],
  openGraph: {
    title: "La Casa del Pan | Panadería Artesanal en CDMX",
    description:
      "Pan artesanal, pasteles personalizados y bollería fina. Visítanos en Condesa, Roma Norte y Polanco. Desde 1985.",
    type: "website",
    locale: "es_MX",
    siteName: "La Casa del Pan",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Casa del Pan | Panadería Artesanal en CDMX",
    description:
      "Pan artesanal, pasteles personalizados y bollería fina. Visítanos en Condesa, Roma Norte y Polanco.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.lacasadelpan.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${poppins.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen font-poppins antialiased">{children}</body>
    </html>
  );
}
