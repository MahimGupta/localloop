import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { pros, tradeFromWords, trades } from "../data";
import { useStore } from "../store";

export function Home() {
  const navigate = useNavigate();
  const { bookings, saved } = useStore();
  const [q, setQ] = useState("");
  const hour = new Date().getHours();
  const hello = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const free = pros.filter((p) => p.today).slice(0, 3);
  const past = bookings.find((b) => b.status === "done");
  const upcoming = bookings.filter((b) => b.status !== "done");
  const savedPro = pros.find((p) => saved.includes(p.id));

  function go(e: FormEvent) {
    e.preventDefault();
    const trade = tradeFromWords(q);
    if (trade) navigate(`/t/${trade}`);
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-5 py-8 lg:px-10 lg:py-12">
        <header className="flex items-baseline justify-between">
          <p className="wordmark text-3xl">LocalLoop</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-mist">Birch</p>
        </header>
        <h1 className="mt-10 text-6xl leading-[0.9] tracking-tight lg:text-8xl">Birch</h1>
        <p className="mt-3 max-w-md text-lg text-mist">{hello}. Someone nearby is free.</p>
        <form onSubmit={go} className="mt-8">
          <label className="block text-[11px] uppercase tracking-[0.16em] text-mist" htmlFor="need">
            What do you need
          </label>
          <input
            id="need"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Clogged sink, this week"
            className="mt-2 w-full border border-ink bg-paper px-4 py-4 text-xl outline-none placeholder:text-mist/70"
          />
        </form>
        <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
          {trades.map((t) => (
            <Link key={t.id} to={`/t/${t.id}`} className="w-40 shrink-0">
              <img src={t.photo} alt="" className="h-28 w-40 object-cover" />
              <p className="mt-2 text-sm">{t.name}</p>
            </Link>
          ))}
        </div>

        {upcoming.length > 0 && (
          <section className="mt-10">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">Coming up</h2>
            <ul className="mt-3">
              {upcoming.map((b) => {
                const pro = pros.find((p) => p.id === b.proId);
                return (
                  <li key={b.id} className="flex items-baseline justify-between border-t border-line py-3">
                    <Link to={`/t/${pro?.trade}/${b.proId}`} className="text-lg">
                      {pro?.name} · {b.job}
                    </Link>
                    <span className="text-sm text-mist">{b.when}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <section className="mt-10">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">Free in the next two days</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {free.map((p) => (
              <Link key={p.id} to={`/t/${p.trade}/${p.id}`} className="block border border-line">
                <img src={p.photo} alt="" className="h-44 w-full object-cover" />
                <div className="p-4">
                  <p className="text-lg leading-none">{p.name}</p>
                  <p className="mt-2 text-sm">
                    <span className="num">{p.priceLabel}</span>
                    <span className="text-mist"> · {p.next}</span>
                  </p>
                  <p className="mt-1 text-sm text-mist">
                    {p.rating.toFixed(1)} · {p.reviewCount}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-4 border-t border-line pt-6 lg:grid-cols-2">
          {past && (
            <Link to="/t/repairs/elena" className="block">
              <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Elena, again</p>
              <p className="mt-2 text-2xl leading-none">Last time was a kitchen clog. She can come tomorrow at 2:30.</p>
            </Link>
          )}
          {savedPro && (
            <Link to={`/t/${savedPro.trade}/${savedPro.id}`} className="block">
              <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Saved</p>
              <p className="mt-2 text-2xl leading-none">{savedPro.name}</p>
              <p className="mt-2 text-sm text-mist">{savedPro.sentence}</p>
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}
