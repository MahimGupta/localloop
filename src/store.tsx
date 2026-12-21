import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Booking = {
  id: string;
  proId: string;
  job: string;
  price: number;
  when: string;
  iso: string;
  status: "confirmed" | "way" | "done";
  note: string;
  address: string;
};

type Saved = { saved: string[]; bookings: Booking[] };

const KEY = "localloop-v1";

const seed: Saved = {
  saved: ["sam"],
  bookings: [
    {
      id: "past-elena",
      proId: "elena",
      job: "Kitchen clog",
      price: 140,
      when: "Last Tuesday, 4:00",
      iso: "2026-12-15T16:00:00",
      status: "done",
      note: "Under the sink, slow then full.",
      address: "14 Birch Lane",
    },
  ],
};

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed;
    const parsed = JSON.parse(raw) as Saved;
    if (!parsed.bookings?.length) return seed;
    return parsed;
  } catch {
    return seed;
  }
}

type Store = Saved & {
  toggleSaved: (id: string) => void;
  addBooking: (b: Booking) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(load, []);
  const [saved, setSaved] = useState(initial.saved);
  const [bookings, setBookings] = useState(initial.bookings);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ saved, bookings }));
  }, [saved, bookings]);

  const value: Store = {
    saved,
    bookings,
    toggleSaved: (id) => setSaved((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    addBooking: (b) => setBookings((list) => [b, ...list]),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("store");
  return ctx;
}
