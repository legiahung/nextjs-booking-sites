"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

const Ctx = createContext<{ treatment: string; setTreatment: (t: string) => void }>({
  treatment: "",
  setTreatment: () => {},
});

export function BookingProvider({ children, initial }: { children: ReactNode; initial: string }) {
  const [treatment, setTreatment] = useState(initial);
  return <Ctx.Provider value={{ treatment, setTreatment }}>{children}</Ctx.Provider>;
}

export const useBooking = () => useContext(Ctx);

/** "Book this" link: preselects the treatment, the #book anchor does the scrolling */
export function PickLink({ treatment }: { treatment: string }) {
  const { setTreatment } = useBooking();
  return <a className="btn" href="#book" onClick={() => setTreatment(treatment)}>Đặt gói này</a>;
}
