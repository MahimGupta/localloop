import { useEffect, useMemo, useState } from "react";
import { Outlet, useParams, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { pros, proById, tradeById, type Pro } from "../data";
import { Plate } from "../components/Plate";
import { Ticket } from "../components/Ticket";
import { spring } from "../motion";
import { useStore } from "../store";
import { skins } from "../skin";

type Sort = "next" | "near" | "rating" | "price";
type Detent = "peek" | "half" | "full";

const heights: Record<Detent, string> = {
  peek: "148px",
  half: "52dvh",
  full: "calc(100dvh - 72px)",
};

function sortPros(list: Pro[], sort: Sort) {
  const copy = [...list];
  if (sort === "near") copy.sort((a, b) => a.distance - b.distance);
  else if (sort === "rating") copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  else if (sort === "price") copy.sort((a, b) => a.jobs[0].price - b.jobs[0].price);
  else copy.sort((a, b) => Number(b.today) - Number(a.today) || a.distance - b.distance);
  return copy;
}

export function Trade() {
  const { trade = "" } = useParams();
  const [params, setParams] = useSearchParams();
  const meta = tradeById(trade);
  const store = useStore();
  const look = skins[store.skin];
  const way = store.bookings.find((b) => b.status === "way");
  const wayPro = way ? proById(way.proId) : undefined;
  const route = wayPro && wayPro.trade === trade ? { x: wayPro.x, y: wayPro.y } : null;
  const radius = Number(params.get("r") || 2);
  const sort = (params.get("sort") as Sort) || "next";
  const licensed = params.get("lic") === "1";
  const today = params.get("today") === "1";
  const [selected, setSelected] = useState<string | null>(null);
  const [detent, setDetent] = useState<Detent>("half");

  const list = useMemo(() => {
    let rows = pros.filter((p) => p.trade === trade && p.distance <= radius + 0.05);
    if (licensed) rows = rows.filter((p) => p.licensed);
    if (today) rows = rows.filter((p) => p.today);
    return sortPros(rows, sort);
  }, [trade, radius, licensed, today, sort]);

  useEffect(() => {
    if (selected && !list.some((p) => p.id === selected)) setSelected(null);
  }, [list, selected]);

  useEffect(() => {
    if (!selected) return;
    document.getElementById(`pro-${selected}`)?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  function setParam(key: string, value: string | null) {
    const next = new URLSearchParams(params);
    if (value == null) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }

  const outside = pros.filter((p) => p.trade === trade && p.distance > radius).sort((a, b) => a.distance - b.distance)[0];

  const sheet = (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <div className="border-b border-line px-4 py-4">
        <h1 className="display text-4xl sm:text-5xl">{meta?.name ?? "Nearby"}</h1>
        <p className="mt-1 text-sm text-mist">
          {list.length} in {look.neighborhood}, {look.city}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <select
            aria-label="Sort"
            value={sort}
            onChange={(e) => setParam("sort", e.target.value === "next" ? null : e.target.value)}
            className="border border-line bg-paper px-3 py-2 text-sm"
          >
            <option value="next">Next open</option>
            <option value="near">Nearest</option>
            <option value="rating">Rating</option>
            <option value="price">Price</option>
          </select>
          <Filter on={licensed} onClick={() => setParam("lic", licensed ? null : "1")}>
            Licensed
          </Filter>
          <Filter on={today} onClick={() => setParam("today", today ? null : "1")}>
            Today
          </Filter>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {list.length === 0 ? (
          <p className="p-5 text-sm leading-relaxed">
            No one free inside {radius === 1 ? "a short walk" : `${radius} miles`}.
            {outside ? ` ${outside.name} can come ${outside.next}, ${outside.distance.toFixed(1)} miles out.` : ""}
          </p>
        ) : (
          list.map((p) => <Ticket key={p.id} pro={p} selected={p.id === selected} onSelect={() => setSelected(p.id)} />)
        )}
      </div>
    </div>
  );

  return (
    <div className="relative h-full lg:grid lg:grid-cols-[1.15fr_0.85fr]">
      <Plate
        pros={route && wayPro && !list.some((p) => p.id === wayPro.id) ? [...list, wayPro] : list}
        selected={selected}
        onSelect={(id) => {
          setSelected(id);
          setDetent("half");
        }}
        radius={radius}
        setRadius={(n) => setParam("r", n === 2 ? null : String(n))}
        route={route}
      />
      <div className="hidden min-h-0 lg:block">{sheet}</div>
      <motion.div
        className="absolute inset-x-0 bottom-0 z-20 flex flex-col overflow-hidden border-t border-ink bg-paper lg:hidden"
        animate={{ height: heights[detent] }}
        transition={spring}
      >
        <button
          type="button"
          aria-label="Resize the list"
          onClick={() => setDetent(detent === "peek" ? "half" : detent === "half" ? "full" : "peek")}
          className="flex h-8 w-full items-center justify-center"
        >
          <span className="h-1 w-10 bg-ink/20" />
        </button>
        <div className="min-h-0 flex-1">{sheet}</div>
      </motion.div>
      <Outlet />
    </div>
  );
}

function Filter({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button type="button" onClick={onClick} className={`px-3 py-2 text-sm ${on ? "bg-ink text-paper" : "border border-line"}`}>
      {children}
    </button>
  );
}
