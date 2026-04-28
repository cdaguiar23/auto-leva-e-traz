import React, { createContext, useContext, useMemo, useState } from "react";

export type ServiceType = "APENAS_LEVAR" | "APENAS_BUSCAR" | "LEVAR_E_BUSCAR";
export type PaymentMethod = "CREDIT_CARD" | "DEBIT_CARD" | "PIX" | "APPLE_PAY";

export type Booking = {
  serviceType: ServiceType;
  workshopId: string | null;
  vehicleId: string;
  paymentMethod: PaymentMethod;
  orderId: string;
  createdAt: Date | null;
};

type Pricing = {
  service: number;
  fee: number;
  total: number;
};

type BookingContextValue = {
  booking: Booking;
  pricing: Pricing;
  setServiceType: (next: ServiceType) => void;
  setWorkshopId: (next: string | null) => void;
  setVehicleId: (next: string) => void;
  setPaymentMethod: (next: PaymentMethod) => void;
  markPaidNow: () => void;
  reset: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const DEFAULT_BOOKING: Booking = {
  serviceType: "LEVAR_E_BUSCAR",
  workshopId: null,
  vehicleId: "civic",
  paymentMethod: "PIX",
  orderId: "#LP-44920-X",
  createdAt: null
};

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBooking] = useState<Booking>(DEFAULT_BOOKING);

  const pricing = useMemo<Pricing>(() => {
    const service = 120;
    const fee = 25;
    return { service, fee, total: service + fee };
  }, []);

  const value = useMemo<BookingContextValue>(
    () => ({
      booking,
      pricing,
      setServiceType: (serviceType) =>
        setBooking((prev) => ({ ...prev, serviceType })),
      setWorkshopId: (workshopId) => setBooking((prev) => ({ ...prev, workshopId })),
      setVehicleId: (vehicleId) => setBooking((prev) => ({ ...prev, vehicleId })),
      setPaymentMethod: (paymentMethod) =>
        setBooking((prev) => ({ ...prev, paymentMethod })),
      markPaidNow: () => setBooking((prev) => ({ ...prev, createdAt: new Date() })),
      reset: () => setBooking(DEFAULT_BOOKING)
    }),
    [booking, pricing]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}

