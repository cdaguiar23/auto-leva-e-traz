export type RecentPlace = {
  id: string;
  name: string;
  address: string;
};

export type Workshop = {
  id: string;
  name: string;
  specialty: string;
  address: string;
  location: { latitude: number; longitude: number };
  rating: number;
  distanceKm: number;
  badge?: "PREMIUM" | "DESTAQUE";
  category: "Motor" | "Pneus" | "Elétrica" | "Lavação";
};

export type Vehicle = {
  id: string;
  name: string;
  plate: string;
  details: string;
  tag: "ATIVO" | "GARAGEM" | "MANUTENÇÃO" | "OFICINA";
};

export const recentPlaces: RecentPlace[] = [
  {
    id: "premium-moema",
    name: "Concessionária Premium Moema",
    address: "Av. Ibirapuera, 1200 - SP"
  },
  {
    id: "morumbi",
    name: "Oficina Especializada Morumbi",
    address: "Rua Dr. Alberto Penteado - SP"
  }
];

export const workshops: Workshop[] = [
  {
    id: "turbotech",
    name: "TurboTech Especializada",
    specialty: "Motores de Alta Performance",
    address: "Av. Ibirapuera, 1200 - Moema, São Paulo - SP",
    location: { latitude: -23.6042, longitude: -46.6703 },
    rating: 4.9,
    distanceKm: 2.4,
    badge: "PREMIUM",
    category: "Motor"
  },
  {
    id: "silva",
    name: "Centro Automotivo Silva",
    specialty: "Suspensão e Freios",
    address: "Rua dos Trilhos, 250 - Tatuapé, São Paulo - SP",
    location: { latitude: -23.5403, longitude: -46.5767 },
    rating: 4.7,
    distanceKm: 4.8,
    category: "Motor"
  },
  {
    id: "pesadas",
    name: "Mecânica das Pesadas",
    specialty: "Caminhões e Utilitários",
    address: "Av. do Estado, 3300 - Cambuci, São Paulo - SP",
    location: { latitude: -23.565, longitude: -46.6238 },
    rating: 4.5,
    distanceKm: 8.2,
    category: "Motor"
  },
  {
    id: "eletro",
    name: "Eletro Volt Auto",
    specialty: "Elétrica e Baterias",
    address: "Av. Paulista, 900 - Bela Vista, São Paulo - SP",
    location: { latitude: -23.5649, longitude: -46.6538 },
    rating: 4.8,
    distanceKm: 1.5,
    category: "Elétrica"
  },
  {
    id: "pneus-e-cia",
    name: "Pneus & Cia",
    specialty: "Alinhamento e Balanceamento 3D",
    address: "Av. Rebouças, 1500 - Pinheiros, São Paulo - SP",
    location: { latitude: -23.5664, longitude: -46.6863 },
    rating: 4.6,
    distanceKm: 3.1,
    badge: "DESTAQUE",
    category: "Pneus"
  },
  {
    id: "lavacao-brilho",
    name: "Lavação Brilho Total",
    specialty: "Lavagem completa e enceramento",
    address: "Rua da Consolação, 800 - Consolação, São Paulo - SP",
    location: { latitude: -23.558, longitude: -46.662 },
    rating: 4.8,
    distanceKm: 2.8,
    category: "Lavação"
  }
];

export const vehicles: Vehicle[] = [
  {
    id: "ranger",
    name: "Ford Ranger Raptor",
    plate: "BRA-2E19",
    details: "Diesel",
    tag: "ATIVO"
  },
  {
    id: "sprinter",
    name: "Mercedes Sprinter",
    plate: "LOG-4482",
    details: "Baú Refr.",
    tag: "GARAGEM"
  }
];

export const bookingVehicle = {
  id: "civic",
  name: "Honda Civic",
  plate: "ABC-1234",
  details: "Sedan • Particular"
};

export const profile = {
  name: "Ricardo Oliveira",
  tier: "Motorista Premium",
  rating: 4.98,
  deliveries: 1248,
  memberSince: "Mar 2021"
};

export const driver = {
  name: "Carlos Mendes",
  rating: 4.9,
  trips: "1.2k viagens",
  vehiclePlate: "ABC-1234",
  phone: "+5511999999999",
  etaMinutes: 12,
  distanceKm: 3.4
};
