import React, { createContext, useContext, useMemo, useState } from "react";
import type { Workshop } from "../data/mock";
import { workshops as seedWorkshops } from "../data/mock";

export type WorkshopDraft = {
  name: string;
  specialty: string;
  address: string;
  location: Workshop["location"];
  category: Workshop["category"];
  badge?: Workshop["badge"];
};

type WorkshopsContextValue = {
  workshops: Workshop[];
  addWorkshop: (draft: WorkshopDraft) => string;
  updateWorkshop: (workshop: Workshop) => void;
  removeWorkshop: (id: string) => void;
};

const WorkshopsContext = createContext<WorkshopsContextValue | null>(null);

function makeId() {
  return `wk_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function WorkshopsProvider({ children }: { children: React.ReactNode }) {
  const [workshops, setWorkshops] = useState<Workshop[]>(seedWorkshops);

  const value = useMemo<WorkshopsContextValue>(
    () => ({
      workshops,
      addWorkshop: (draft) => {
        const id = makeId();
        const next: Workshop = {
          id,
          name: draft.name.trim(),
          specialty: draft.specialty.trim(),
          address: draft.address.trim(),
          location: draft.location,
          category: draft.category,
          badge: draft.badge,
          rating: 5,
          distanceKm: 0
        };
        setWorkshops((prev) => [next, ...prev]);
        return id;
      },
      updateWorkshop: (workshop) => {
        setWorkshops((prev) => prev.map((w) => (w.id === workshop.id ? workshop : w)));
      },
      removeWorkshop: (id) => {
        setWorkshops((prev) => prev.filter((w) => w.id !== id));
      }
    }),
    [workshops]
  );

  return <WorkshopsContext.Provider value={value}>{children}</WorkshopsContext.Provider>;
}

export function useWorkshops() {
  const ctx = useContext(WorkshopsContext);
  if (!ctx) throw new Error("useWorkshops must be used within WorkshopsProvider");
  return ctx;
}

