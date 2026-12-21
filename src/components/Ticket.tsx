import { motion } from "motion/react";
import { Link } from "react-router-dom";
import type { Pro } from "../data";
import { money, tradeById } from "../data";
import { useStore } from "../store";

export function Ticket({
  pro,
  selected,
  onSelect,
}: {
  pro: Pro;
  selected: boolean;
  onSelect: () => void;
}) {
  const trade = tradeById(pro.trade);
  const price = useStore().priceOf(pro.id, pro.jobs[0].name, pro.jobs[0].price);
  return (
    <article
      id={`pro-${pro.id}`}
      className={`grid grid-cols-[92px_1fr] gap-4 border-b border-line p-4 ${selected ? "bg-paper-2" : "bg-paper"}`}
    >
      <Link to={`/t/${pro.trade}/${pro.id}`} className="block overflow-hidden">
        <motion.img layoutId={`photo-${pro.id}`} src={pro.photo} alt="" className="h-[92px] w-[92px] object-cover" />
      </Link>
      <button type="button" onClick={onSelect} className="min-w-0 text-left">
        <p className="text-[11px] uppercase tracking-[0.16em] text-mist">{trade?.name}</p>
        <p className="mt-1 text-xl leading-none">{pro.name}</p>
        <p className="mt-2 text-sm">
          <span className="num">{money(price)} usual</span>
          <span className="text-mist"> · {pro.next}</span>
        </p>
        <p className="mt-1 text-sm text-mist">
          {pro.rating.toFixed(1)} · {pro.reviewCount}
          <span className="num"> · {pro.distance.toFixed(1)} mi</span>
        </p>
      </button>
    </article>
  );
}
