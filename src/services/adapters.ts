// filepath: src/services/adapters.ts
import type { Vehicle as AppVehicle, Workshop as AppWorkshop } from "../data/mock";
import type { Vehicle as DbVehicle, Workshop as DbWorkshop, Service as DbService, Booking as DbBooking } from "./database";

// ============ ADAPTADORES DE VEÍCULOS ============

export function dbVehicleToAppVehicle(dbVehicle: DbVehicle): AppVehicle {
  return {
    id: `vh_${dbVehicle.id}`,
    name: `${dbVehicle.brand} ${dbVehicle.model}`,
    plate: dbVehicle.license_plate,
    details: `${dbVehicle.year} - ${dbVehicle.color || 'Cor não especificada'} - ${dbVehicle.mileage} km`,
    tag: "ATIVO" as const
  };
}

export function appVehicleToDbFormat(
  appVehicle: AppVehicle, 
  userId: number
): {
  brand: string;
  model: string;
  year: number;
  licensePlate: string;
  color?: string;
  mileage: number;
} {
  // Extrair marca e modelo do nome (ex: "Toyota Corolla" -> brand: "Toyota", model: "Corolla")
  const parts = appVehicle.name.split(' ');
  const brand = parts[0] || '';
  const model = parts.slice(1).join(' ') || '';
  
  // Extrair ano e quilometragem dos detalhes
  const detailsMatch = appVehicle.details.match(/(\d{4})/);
  const year = detailsMatch ? parseInt(detailsMatch[1]) : new Date().getFullYear();
  
  const mileageMatch = appVehicle.details.match(/(\d+)\s*km/);
  const mileage = mileageMatch ? parseInt(mileageMatch[1]) : 0;
  
  const colorMatch = appVehicle.details.match(/^(\d{4})\s*-\s*([^0-9]+)/);
  const color = colorMatch ? colorMatch[2].trim() : undefined;
  
  return {
    brand,
    model,
    year,
    licensePlate: appVehicle.plate,
    color,
    mileage
  };
}

export function extractVehicleId(appId: string): number | null {
  if (appId.startsWith('vh_')) {
    const numId = parseInt(appId.replace('vh_', ''));
    return isNaN(numId) ? null : numId;
  }
  return null;
}

// ============ ADAPTADORES DE OFICINAS ============

export function dbWorkshopToAppWorkshop(dbWorkshop: DbWorkshop, services: DbService[] = []): AppWorkshop {
  // Mapear categoria com base nos serviços disponíveis
  let category: "Motor" | "Pneus" | "Elétrica" = "Motor";
  const serviceNames = services.map(s => s.name.toLowerCase());
  
  if (serviceNames.some(s => s.includes('pneu'))) {
    category = "Pneus";
  } else if (serviceNames.some(s => s.includes('elétrica') || s.includes('elétrico'))) {
    category = "Elétrica";
  }
  
  // Determinar especialidade com base no primeiro serviço
  const specialty = services[0]?.description || services[0]?.name || 'Serviços Gerais';
  
  return {
    id: `ws_${dbWorkshop.id}`,
    name: dbWorkshop.name,
    specialty,
    address: dbWorkshop.address,
    location: {
      latitude: dbWorkshop.latitude || 0,
      longitude: dbWorkshop.longitude || 0
    },
    rating: dbWorkshop.rating,
    distanceKm: 0, // Calculado dinamicamente se necessário
    badge: dbWorkshop.rating >= 4.5 ? "PREMIUM" : undefined,
    category
  };
}

export function extractWorkshopId(appId: string): number | null {
  if (appId.startsWith('ws_')) {
    const numId = parseInt(appId.replace('ws_', ''));
    return isNaN(numId) ? null : numId;
  }
  return null;
}

// ============ ADAPTADORES DE SERVIÇOS ============

export interface AppService {
  id: string;
  workshopId: string;
  name: string;
  description?: string;
  price: number;
  durationMinutes?: number;
}

export function dbServiceToAppService(dbService: DbService, workshopId: string): AppService {
  return {
    id: `sv_${dbService.id}`,
    workshopId: `ws_${workshopId}`,
    name: dbService.name,
    description: dbService.description,
    price: dbService.price,
    durationMinutes: dbService.duration_minutes
  };
}

export function extractServiceId(appId: string): number | null {
  if (appId.startsWith('sv_')) {
    const numId = parseInt(appId.replace('sv_', ''));
    return isNaN(numId) ? null : numId;
  }
  return null;
}

// ============ ADAPTADORES DE BOOKINGS ============

export interface AppBooking {
  id: string;
  vehicleId: string;
  workshopId: string;
  serviceId: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  notes?: string;
  totalPrice: number;
}

export function dbBookingToAppBooking(dbBooking: DbBooking): AppBooking {
  return {
    id: `bk_${dbBooking.id}`,
    vehicleId: `vh_${dbBooking.vehicle_id}`,
    workshopId: `ws_${dbBooking.workshop_id}`,
    serviceId: `sv_${dbBooking.service_id}`,
    date: dbBooking.scheduled_date,
    time: dbBooking.scheduled_time,
    status: dbBooking.status as AppBooking["status"],
    notes: dbBooking.notes,
    totalPrice: dbBooking.total_price
  };
}

export function extractBookingId(appId: string): number | null {
  if (appId.startsWith('bk_')) {
    const numId = parseInt(appId.replace('bk_', ''));
    return isNaN(numId) ? null : numId;
  }
  return null;
}