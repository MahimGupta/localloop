import { motion } from "motion/react";
import { Link } from "react-router-dom";
import type { Pro } from "../data";
import { spring } from "../motion";

export function Plate({
  pros,
  selected,
  onSelect,
  radius,
  setRadius,
}: {
  pros: Pro[];
  selected: string | null;
  onSelect: (id: string) => void;
  radius: number;
  setRadius: (n: number) => void;
}) {
  return (
    <div className="relative h-full min-h-0 bg-plate text-paper">
      <svg viewBox="0 0 640 800" className="absolute inset-0 h-full w-full" role="img" aria-label="Map of Birch">
        <rect width="640" height="800" fill="#1a2420" />
        <path d="M0 640 C 140 610 200 700 320 670 C 460 640 520 710 640 690 L 640 800 L 0 800 Z" fill="#24312c" />
        <path d="M36 48 H 250 V 250 H 36 Z" fill="#24352e" />
        <circle cx="140" cy="150" r="36" fill="#1e2c27" />
        <g stroke="#8d887c" strokeWidth="2.5" fill="none" opacity="0.85">
          <path d="M0 300 H 640" />
          <path d="M0 470 H 640" />
          <path d="M0 620 H 640" />
          <path d="M200 0 V 800" />
          <path d="M420 0 V 800" />
        </g>
        <g fill="#c8c2b4" fontFamily="Instrument Sans, sans-serif" fontSize="13" letterSpacing="2.4">
          <text x="52" y="150">BIRCH PARK</text>
          <text x="16" y="286">CEDAR</text>
          <text x="16" y="456">BIRCH</text>
          <text x="16" y="606">MILL</text>
          <text x="208" y="28">LARCH</text>
          <text x="428" y="28">RIVER</text>
        </g>
      </svg>
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2 text-[12px] text-paper">
        <Link to="/" className="border border-paper/30 bg-plate/80 px-3 py-2">
          Birch
        </Link>
        <div className="flex border border-paper/30 bg-plate/80">
          {[1, 2, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRadius(n)}
              className={`px-3 py-2 ${radius === n ? "bg-paper text-ink" : "text-paper"}`}
            >
              {n === 1 ? "Walk" : `${n} mi`}
            </button>
          ))}
        </div>
      </div>
      <p className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.18em] text-paper/70">
        Within {radius === 1 ? "a short walk" : `${radius} miles`} of Birch Lane
      </p>
      {pros.map((p) => {
        const on = p.id === selected;
        return (
          <motion.button
            key={p.id}
            type="button"
            aria-label={p.name}
            onClick={() => onSelect(p.id)}
            className="absolute z-10 -translate-x-1/2 -translate-y-full"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            animate={{ scale: on ? 1.12 : 1 }}
            transition={spring}
          >
            <span className="relative block h-7 w-5">
              <span className={`absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 rounded-full ${on ? "bg-signal" : "bg-paper"}`} />
              <span className="absolute left-1/2 top-3 h-4 w-px -translate-x-1/2 bg-paper" />
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
