import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { SkinId } from "./skin";

export type Status = "requested" | "offered" | "confirmed" | "way" | "done";

export type ThreadLine = { from: "resident" | "pro"; text: string };

export type Booking = {
  id: string;
  proId: string;
  who: string;
  mine: boolean;
  job: string;
  price: number;
  when: string;
  iso: string;
  status: Status;
  note: string;
  address: string;
  arrive: string;
  thread: ThreadLine[];
  review?: { stars: number; text: string };
};

type Saved = {
  role: "maya" | "elena";
  skin: SkinId;
  saved: string[];
  bookings: Booking[];
  prices: Record<string, number>;
  need: string;
};

const KEY = "localloop-v2";

const seed: Saved = {
  role: "maya",
  skin: "birch",
  saved: ["sam"],
  need: "",
  prices: {},
  bookings: [
    {
      id: "req-helen",
      proId: "elena",
      who: "Helen, 8 Cedar",
      mine: false,
      job: "Garbage disposal",
      price: 0,
      when: "Asked for Thursday",
      iso: "",
      status: "requested",
      note: "It hums and does not grind.",
      address: "8 Cedar",
      arrive: "Ring",
      thread: [{ from: "resident", text: "It hums and does not grind." }],
    },
    {
      id: "past-elena",
      proId: "elena",
      who: "Maya Chen",
      mine: true,
      job: "Kitchen clog",
      price: 140,
      when: "Last Tuesday, 4:00",
      iso: "2026-12-15T16:00:00",
      status: "done",
      note: "Under the sink, slow then full.",
      address: "14 Birch Lane",
      arrive: "Text on arrival",
      thread: [
        { from: "resident", text: "Under the sink, slow then full." },
        { from: "pro", text: "On the way. About twenty minutes." },
        { from: "pro", text: "Done. The cabinet is dry." },
      ],
      review: { stars: 5, text: "The water went down. She texted before she turned onto Birch." },
    },
  ],
};

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed;
    const parsed = JSON.parse(raw) as Saved;
    if (!parsed.bookings?.length) return seed;
    return { ...seed, ...parsed, prices: parsed.prices ?? {}, skin: parsed.skin ?? "birch" };
  } catch {
    return seed;
  }
}

type Store = Saved & {
  setRole: (role: "maya" | "elena") => void;
  setSkin: (skin: SkinId) => void;
  setNeed: (need: string) => void;
  toggleSaved: (id: string) => void;
  addBooking: (b: Booking) => void;
  setStatus: (id: string, status: Status) => void;
  accept: (id: string) => void;
  offer: (id: string) => void;
  say: (id: string, from: ThreadLine["from"], text: string) => void;
  review: (id: string, stars: number, text: string) => void;
  setPrice: (proId: string, job: string, price: number) => void;
  priceOf: (proId: string, job: string, fallback: number) => number;
};

const Ctx = createContext<Store | null>(null);

function keyOf(proId: string, job: string) {
  return `${proId}:${job}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(load, []);
  const [role, setRole] = useState(initial.role);
  const [skin, setSkin] = useState<SkinId>(initial.skin ?? "birch");
  const [saved, setSaved] = useState(initial.saved);
  const [bookings, setBookings] = useState(initial.bookings);
  const [prices, setPrices] = useState(initial.prices);
  const [need, setNeed] = useState(initial.need);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ role, skin, saved, bookings, prices, need }));
  }, [role, skin, saved, bookings, prices, need]);

  const value: Store = {
    role,
    skin,
    saved,
    bookings,
    prices,
    need,
    setRole,
    setSkin,
    setNeed,
    toggleSaved: (id) => setSaved((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    addBooking: (b) => setBookings((list) => [b, ...list]),
    setStatus: (id, status) =>
      setBookings((list) =>
        list.map((b) => {
          if (b.id !== id) return b;
          const line =
            status === "way"
              ? "On the way. About twenty minutes."
              : status === "done"
                ? "Done. The cabinet is dry."
                : "";
          return { ...b, status, thread: line ? [...b.thread, { from: "pro" as const, text: line }] : b.thread };
        }),
      ),
    accept: (id) =>
      setBookings((list) =>
        list.map((b) =>
          b.id === id
            ? {
                ...b,
                status: "confirmed",
                when: "Thursday, 9:00",
                iso: "2026-12-24T09:00:00",
                price: b.price || 160,
                thread: [...b.thread, { from: "pro" as const, text: "I can come Thursday at 9:00." }],
              }
            : b,
        ),
      ),
    offer: (id) =>
      setBookings((list) =>
        list.map((b) =>
          b.id === id
            ? {
                ...b,
                status: "offered",
                when: "Thursday, 9:00",
                thread: [...b.thread, { from: "pro" as const, text: "Thursday at 9:00, if that holds." }],
              }
            : b,
        ),
      ),
    say: (id, from, text) =>
      setBookings((list) => list.map((b) => (b.id === id ? { ...b, thread: [...b.thread, { from, text }] } : b))),
    review: (id, stars, text) => setBookings((list) => list.map((b) => (b.id === id ? { ...b, review: { stars, text } } : b))),
    setPrice: (proId, job, price) => setPrices((map) => ({ ...map, [keyOf(proId, job)]: price })),
    priceOf: (proId, job, fallback) => prices[keyOf(proId, job)] ?? fallback,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("store");
  return ctx;
}
