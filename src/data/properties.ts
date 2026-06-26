export interface Property {
  id: string;
  title: string;
  location: string;
  neighborhood: string;
  city: string;
  price: number;
  type: "apartamento" | "casa" | "cobertura";
  bedrooms: number;
  bathrooms: number;
  area: number;
  parkingSpaces: number;
  yearBuilt: number;
  description: string;
  images: string[];
  featured: boolean;
  coordinates: { lat: number; lng: number };
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Vista Mar Premium",
    location: "Av. Atlântica, 1500",
    neighborhood: "Copacabana",
    city: "Rio de Janeiro",
    price: 4500000,
    type: "cobertura",
    bedrooms: 4,
    bathrooms: 5,
    area: 380,
    parkingSpaces: 3,
    yearBuilt: 2022,
    description:
      "Cobertura duplex com vista panorâmica para o mar. Acabamento premium com mármore Carrara, automação residencial completa e piscina privativa. Localizada na mais nobre avenida da zona sul.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
    ],
    featured: true,
    coordinates: { lat: -22.9697, lng: -43.1856 },
  },
  {
    id: "2",
    title: "Residência Jardim Europa",
    location: "Rua Horácio Lane, 85",
    neighborhood: "Jardim Europa",
    city: "São Paulo",
    price: 12000000,
    type: "casa",
    bedrooms: 5,
    bathrooms: 7,
    area: 650,
    parkingSpaces: 4,
    yearBuilt: 2023,
    description:
      "Casa contemporânea em terreno de 1.200m². Arquitetura de autor com projetos de paisagismo e iluminação. Spa, sauna, cinema home theater e aquecimento solar.",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop",
    ],
    featured: true,
    coordinates: { lat: -23.5733, lng: -46.6853 },
  },
  {
    id: "3",
    title: "Apartamento Vila Nova Conceição",
    location: "Rua Formosa, 320",
    neighborhood: "Vila Nova Conceição",
    city: "São Paulo",
    price: 5800000,
    type: "apartamento",
    bedrooms: 3,
    bathrooms: 4,
    area: 280,
    parkingSpaces: 3,
    yearBuilt: 2024,
    description:
      "Apartamento de cobertura com pé-direito duplo e terraço gourmet. Acabamento importado, cozinha planejada e vista privilegiada do parque Ibirapuera.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
    ],
    featured: true,
    coordinates: { lat: -23.5689, lng: -46.6423 },
  },
  {
    id: "4",
    title: "Condomínio Alphaville",
    location: "Rua Alpha, 1200",
    neighborhood: "Alphaville",
    city: "Barueri",
    price: 3200000,
    type: "casa",
    bedrooms: 4,
    bathrooms: 5,
    area: 420,
    parkingSpaces: 3,
    yearBuilt: 2021,
    description:
      "Casa em condomínio fechado com club house, quadra poliesportiva e playground. Projeto contemporâneo com ampla área de lazer e jardim zen.",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop",
    ],
    featured: false,
    coordinates: { lat: -23.4743, lng: -46.8534 },
  },
  {
    id: "5",
    title: "Penthouse Leblon",
    location: "Rua Aristides Pereira Gambôa, 50",
    neighborhood: "Leblon",
    city: "Rio de Janeiro",
    price: 8900000,
    type: "cobertura",
    bedrooms: 4,
    bathrooms: 6,
    area: 520,
    parkingSpaces: 4,
    yearBuilt: 2023,
    description:
      "Penthouse com 360° de vista do Rio de Janeiro. Piscina de borda infinita, terraço com churrasqueira e vista para Cristo Redentor e Pão de Açúcar.",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
    ],
    featured: true,
    coordinates: { lat: -22.9817, lng: -43.2067 },
  },
  {
    id: "6",
    title: "Loft Industrial Pinheiros",
    location: "Rua Catumbi, 80",
    neighborhood: "Pinheiros",
    city: "São Paulo",
    price: 2100000,
    type: "apartamento",
    bedrooms: 2,
    bathrooms: 3,
    area: 180,
    parkingSpaces: 2,
    yearBuilt: 2020,
    description:
      "Loft estilo industrial com pé-direito de 6 metros, estrutura aparente em concreto e aço. Localização privilegiada próxima à Faria Lima e Parque Villa-Lobos.",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
    ],
    featured: false,
    coordinates: { lat: -23.5689, lng: -46.6917 },
  },
  {
    id: "7",
    title: "Casa Paradiso",
    location: "Estrada do Contorno, 500",
    neighborhood: "Jardim Botânico",
    city: "Rio de Janeiro",
    price: 7500000,
    type: "casa",
    bedrooms: 5,
    bathrooms: 6,
    area: 580,
    parkingSpaces: 3,
    yearBuilt: 2022,
    description:
      "Casa integrada à natureza com visto para o Lagoa Rodrigo de Freitas. Conceito sustentável com energia solar, captação de água da chuva e jardim vertical.",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
    ],
    featured: false,
    coordinates: { lat: -22.9711, lng: -43.2169 },
  },
  {
    id: "8",
    title: "Studio Jardins",
    location: "Rua Oscar Freire, 900",
    neighborhood: "Jardins",
    city: "São Paulo",
    price: 1800000,
    type: "apartamento",
    bedrooms: 1,
    bathrooms: 2,
    area: 120,
    parkingSpaces: 1,
    yearBuilt: 2024,
    description:
      "Studio de luxo com acabamento minimalist. Cozinha americana integrada, armários planejados e varanda gourmet. Perfeito para profissionais exigentes.",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
    ],
    featured: false,
    coordinates: { lat: -23.5614, lng: -46.6726 },
  },
  {
    id: "9",
    title: "Mansão Morumbi",
    location: "Rua Giovanni Battista Pirelli, 150",
    neighborhood: "Morumbi",
    city: "São Paulo",
    price: 15000000,
    type: "casa",
    bedrooms: 6,
    bathrooms: 8,
    area: 800,
    parkingSpaces: 6,
    yearBuilt: 2024,
    description:
      "Mansão em condomínio exclusivo com heliponto. Salão de festas, quadra de tênis, vinicultura subterrânea e vista panorâmica da cidade.",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
    ],
    featured: true,
    coordinates: { lat: -23.6008, lng: -46.7336 },
  },
  {
    id: "10",
    title: "Balneário Beach House",
    location: "Av. Beira Mar Norte, 600",
    neighborhood: "Centro",
    city: "Balneário Camboriú",
    price: 3800000,
    type: "apartamento",
    bedrooms: 3,
    bathrooms: 4,
    area: 250,
    parkingSpaces: 2,
    yearBuilt: 2023,
    description:
      "Apartamento na frente do mar com vista deslumbrante. Condomínio com piscina aquecida, academia, spa e acesso direto à praia.",
    images: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
    ],
    featured: false,
    coordinates: { lat: -26.9907, lng: -48.6356 },
  },
];

export const propertyTypes = [
  { value: "all", label: "Todos" },
  { value: "apartamento", label: "Apartamento" },
  { value: "casa", label: "Casa" },
  { value: "cobertura", label: "Cobertura" },
];

export const priceRanges = [
  { value: "all", label: "Qualquer preço", min: 0, max: Infinity },
  { value: "1-3", label: "Até R$ 3 milhões", min: 0, max: 3000000 },
  { value: "3-5", label: "R$ 3M - R$ 5M", min: 3000000, max: 5000000 },
  { value: "5-10", label: "R$ 5M - R$ 10M", min: 5000000, max: 10000000 },
  { value: "10+", label: "Acima de R$ 10M", min: 10000000, max: Infinity },
];

export const bedroomOptions = [
  { value: 0, label: "Qualquer" },
  { value: 1, label: "1+" },
  { value: 2, label: "2+" },
  { value: 3, label: "3+" },
  { value: 4, label: "4+" },
  { value: 5, label: "5+" },
];
