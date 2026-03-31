export const bakeryInfo = {
  name: "La Casa del Pan",
  tagline: "Tradición artesanal en cada bocado",
  description:
    "Desde 1985, horneamos con pasión los mejores panes y pasteles usando recetas tradicionales e ingredientes de la más alta calidad.",
  phone: "+52 55 1234 5678",
  email: "info@lacasadelpan.com",
  website: "www.lacasadelpan.com",
  socialMedia: {
    facebook: "https://facebook.com/lacasadelpan",
    instagram: "https://instagram.com/lacasadelpan",
    whatsapp: "https://wa.me/5215512345678",
  },
};

export const products = [
  {
    id: 1,
    name: "Pan Artesanal",
    description:
      "Elaborado diariamente con masa madre y harina orgánica. Crujiente por fuera, suave por dentro.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop",
    category: "Panes",
  },
  {
    id: 2,
    name: "Pasteles Personalizados",
    description:
      "Creamos el pastel perfecto para tu celebración. Diseños únicos con sabores irresistibles.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop",
    category: "Pasteles",
  },
  {
    id: 3,
    name: "Bollería Fina",
    description:
      "Croissants, conchas y cuernos preparados con mantequilla premium y técnica francesa.",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&h=400&fit=crop",
    category: "Bollería",
  },
  {
    id: 4,
    name: "Café de Especialidad",
    description:
      "Granos seleccionados de Chiapas y Oaxaca, tostados artesanalmente para un sabor inigualable.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop",
    category: "Bebidas",
  },
  {
    id: 5,
    name: "Galletas & Postres",
    description:
      "Galletas artesanales, brownies y postres variados horneados con ingredientes naturales.",
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=400&fit=crop",
    category: "Postres",
  },
  {
    id: 6,
    name: "Catering & Eventos",
    description:
      "Servicio completo de panadería para eventos corporativos, bodas y celebraciones especiales.",
    image:
      "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&h=400&fit=crop",
    category: "Servicios",
  },
];

export const locations = [
  {
    id: 1,
    name: "La Casa del Pan — Condesa",
    address: "Av. Tamaulipas 142, Condesa, CDMX",
    phone: "+52 55 1234 5678",
    hours: "Lun-Sáb: 7:00 AM - 9:00 PM | Dom: 8:00 AM - 3:00 PM",
    googleMapsUrl: "https://maps.google.com/?q=Condesa+CDMX+panaderia",
    googleBusinessRating: 4.8,
    reviewCount: 324,
    lat: 19.4128,
    lng: -99.1735,
  },
  {
    id: 2,
    name: "La Casa del Pan — Roma Norte",
    address: "Calle Orizaba 89, Roma Norte, CDMX",
    phone: "+52 55 2345 6789",
    hours: "Lun-Sáb: 7:00 AM - 9:00 PM | Dom: 8:00 AM - 3:00 PM",
    googleMapsUrl: "https://maps.google.com/?q=Roma+Norte+CDMX+panaderia",
    googleBusinessRating: 4.7,
    reviewCount: 256,
    lat: 19.4195,
    lng: -99.1618,
  },
  {
    id: 3,
    name: "La Casa del Pan — Polanco",
    address: "Av. Presidente Masaryk 310, Polanco, CDMX",
    phone: "+52 55 3456 7890",
    hours: "Lun-Sáb: 6:30 AM - 10:00 PM | Dom: 7:00 AM - 4:00 PM",
    googleMapsUrl: "https://maps.google.com/?q=Polanco+CDMX+panaderia",
    googleBusinessRating: 4.9,
    reviewCount: 412,
    lat: 19.4329,
    lng: -99.1946,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "María García",
    text: "El mejor pan artesanal de la ciudad. Cada mañana paso por mi concha y café, ¡no hay mejor forma de empezar el día!",
    rating: 5,
    location: "Condesa",
  },
  {
    id: 2,
    name: "Carlos Rodríguez",
    text: "Encargamos el pastel de boda aquí y superó todas nuestras expectativas. Arte puro en cada detalle.",
    rating: 5,
    location: "Polanco",
  },
  {
    id: 3,
    name: "Ana Martínez",
    text: "Los croissants son increíbles, como si estuvieras en París. El servicio siempre amable y atento.",
    rating: 5,
    location: "Roma Norte",
  },
];

export const interestTags = [
  "Pan Artesanal",
  "Pasteles",
  "Bollería",
  "Café",
  "Catering",
  "Eventos",
  "Postres",
  "Pan sin Gluten",
];
