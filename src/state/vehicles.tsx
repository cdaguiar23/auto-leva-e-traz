// filepath: src/state/vehicles.tsx
import React, { createContext, useContext, useMemo, useState, useEffect, useCallback } from "react";
import type { Vehicle } from "../data/mock";
import { bookingVehicle, vehicles as seedVehicles } from "../data/mock";
import { 
  getVehiclesByUser, 
  createVehicle as dbCreateVehicle, 
  updateVehicle as dbUpdateVehicle, 
  deleteVehicle as dbDeleteVehicle,
  getUserByEmail 
} from "../services/database";
import { dbVehicleToAppVehicle, appVehicleToDbFormat, extractVehicleId } from "../services/adapters";

export type VehicleDraft = {
  name: string;
  plate: string;
  details: string;
  tag: Vehicle["tag"];
};

type VehiclesContextValue = {
  vehicles: Vehicle[];
  addVehicle: (draft: VehicleDraft) => Promise<string>;
  updateVehicle: (vehicle: Vehicle) => Promise<void>;
  removeVehicle: (id: string) => Promise<void>;
  isLoading: boolean;
};

const VehiclesContext = createContext<VehiclesContextValue | null>(null);

function makeId() {
  return `vh_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

const seed: Vehicle[] = [
  {
    id: bookingVehicle.id,
    name: bookingVehicle.name,
    plate: bookingVehicle.plate,
    details: bookingVehicle.details,
    tag: "ATIVO"
  },
  ...seedVehicles
];

// Usuário demo fixo para testes
const DEMO_USER_EMAIL = 'demo@exemplo.com';

export function VehiclesProvider({ children }: { children: React.ReactNode }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(seed);
  const [isLoading, setIsLoading] = useState(true);
  const [dbUserId, setDbUserId] = useState<number | null>(null);

  // Carregar veículos do banco SQLite ao iniciar
  useEffect(() => {
    async function loadVehicles() {
      try {
        // Obter o usuário demo
        const user = await getUserByEmail(DEMO_USER_EMAIL);
        if (user) {
          setDbUserId(user.id);
          
          // Carregar veículos do banco
          const dbVehicles = await getVehiclesByUser(user.id);
          
          if (dbVehicles.length > 0) {
            // Converter veículos do banco para formato da app
            const appVehicles = dbVehicles.map(dbVehicleToAppVehicle);
            setVehicles(appVehicles);
          }
          // Se não houver veículos no banco, manter os dados seed
        }
      } catch (error) {
        console.error('Erro ao carregar veículos do banco:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadVehicles();
  }, []);

  const addVehicle = useCallback(async (draft: VehicleDraft): Promise<string> => {
    const id = makeId();
    const next: Vehicle = {
      id,
      name: draft.name.trim(),
      plate: draft.plate.trim().toUpperCase(),
      details: draft.details.trim(),
      tag: draft.tag
    };
    
    // Adicionar ao estado local
    setVehicles((prev) => [next, ...prev]);
    
    // Salvar no banco SQLite
    if (dbUserId) {
      try {
        const dbFormat = appVehicleToDbFormat(next, dbUserId);
        const dbId = await dbCreateVehicle(
          dbUserId,
          dbFormat.brand,
          dbFormat.model,
          dbFormat.year,
          dbFormat.licensePlate,
          dbFormat.color,
          dbFormat.mileage
        );
        // Atualizar o ID local para refletir o ID do banco
        setVehicles((prev) => 
          prev.map(v => v.id === id ? { ...v, id: `vh_${dbId}` } : v)
        );
      } catch (error) {
        console.error('Erro ao salvar veículo no banco:', error);
      }
    }
    
    return id;
  }, [dbUserId]);

  const updateVehicle = useCallback(async (vehicle: Vehicle): Promise<void> => {
    // Atualizar no estado local
    setVehicles((prev) => prev.map((v) => (v.id === vehicle.id ? vehicle : v)));
    
    // Atualizar no banco SQLite
    const dbId = extractVehicleId(vehicle.id);
    if (dbId && dbUserId) {
      try {
        const dbFormat = appVehicleToDbFormat(vehicle, dbUserId);
        await dbUpdateVehicle(
          dbId,
          dbFormat.brand,
          dbFormat.model,
          dbFormat.year,
          dbFormat.licensePlate,
          dbFormat.color,
          dbFormat.mileage
        );
      } catch (error) {
        console.error('Erro ao atualizar veículo no banco:', error);
      }
    }
  }, [dbUserId]);

  const removeVehicle = useCallback(async (id: string): Promise<void> => {
    // Remover do estado local
    setVehicles((prev) => prev.filter((v) => v.id !== id));
    
    // Remover do banco SQLite
    const dbId = extractVehicleId(id);
    if (dbId) {
      try {
        await dbDeleteVehicle(dbId);
      } catch (error) {
        console.error('Erro ao remover veículo do banco:', error);
      }
    }
  }, []);

  const value = useMemo<VehiclesContextValue>(
    () => ({
      vehicles,
      addVehicle,
      updateVehicle,
      removeVehicle,
      isLoading
    }),
    [vehicles, addVehicle, updateVehicle, removeVehicle, isLoading]
  );

  return <VehiclesContext.Provider value={value}>{children}</VehiclesContext.Provider>;
}

export function useVehicles() {
  const ctx = useContext(VehiclesContext);
  if (!ctx) throw new Error("useVehicles must be used within VehiclesProvider");
  return ctx;
}

