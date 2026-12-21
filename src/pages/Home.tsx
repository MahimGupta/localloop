import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { money, pros, tradeById, tradeFromWords, trades, type Pro } from "../data";
import { reducedMotion } from "../motion";
import { skins } from "../skin";
import { useStore } from "../store";

type Hit = { id: string; reasons: string[] };

export function Home() {
  const navigate = useNavigate();
  const store = useStore();
  const look = skins[store.skin];
  const { bookings, saved } = store;
  const [q, setQ] = useState("");
  const [stage, setStage] = useState(0);
  const [hits, setHits] = useState<Hit[] | null>(null);
  const free = pros.filter((p) => p.today).slice(0, 3);
  const unreviewed = bookings.find((b) => b.mine && b.status === "done" && !b.review);
  const upcoming = bookings.filter((b) => b.mine && b.status !== "done");
  const savedPro = pros.find((p) => saved.includes(p.id));

  useEffect(() => {
    if (stage === 0 || stage >= 3) return;
    const t = window.setTimeout(() => setStage((s) => s + 1), reducedMotion() ? 0 : 520);
    return () => window.clearTimeout(t);
  }, [stage]);

  function go(e: FormEvent) {
    e.preventDefault();
    const text = q.trim();
    if (!text) return;
    store.setNeed(text);
    const trade = tradeFromWords(text);
    const oneWord = text.split(/\s+/).length === 1;
    if (trade && oneWord) {
      setStage(0);
      setHits(null);
      navigate(`/t/${trade}`);
      return;
    }
    if (!trade) {
      setHits([]);
      setStage(3);
      return;
    }
    const people = [...pros].filter((p) => p.trade === trade).sort((a, b) => Number(b.today) - Number(a.today) || a.distance - b.distance).slice(0, 3);
    setHits(people.map((p) => ({ id: p.id, reasons: reasonsFor(p, text, store.priceOf(p.id, p.jobs[0].name, p.jobs[0].price)) })));
    setStage(1);
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-5 py-8 lg:px-10 lg:py-12">
        <header className="flex items-baseline justify-between">
          <p className="wordmark text-3xl">{look.word}</p>
        </header>
        <p className="mt-10 text-[11px] uppercase tracking-[0.2em] text-mist">{look.city}</p>
        <h1 className="mt-2 max-w-4xl text-6xl leading-[0.88] tracking-tight lg:text-8xl">Find help in {look.neighborhood}</h1>
        <p className="mt-4 max-w-lg text-lg text-mist">
          {look.neighborhood} is a neighborhood in {look.city}. People who live here book the plumber, the cleaner, or the dog walker who already works these blocks. The price and the next open time are on the card.
        </p>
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
        {stage > 0 && stage < 3 && (
          <p className="mt-3 inline-block border border-ink px-3 py-2 text-sm">{["Reading the job", "Who is free", "3 people"][stage - 1]}</p>
        )}
        {stage >= 3 && hits && (
          <div className="mt-4 border-t border-line">
            {hits.length === 0 && <p className="py-4 text-sm">Nobody in {look.neighborhood} does that. Try a sink, a walk, or a haircut.</p>}
            {hits.map((hit) => {
              const pro = pros.find((p) => p.id === hit.id);
              if (!pro) return null;
              return (
                <Link key={hit.id} to={`/t/${pro.trade}/${pro.id}`} className="block border-b border-line py-4">
                  <p className="text-2xl leading-none">{pro.name}</p>
                  <ul className="mt-2 text-sm text-mist">
                    {hit.reasons.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </Link>
              );
            })}
          </div>
        )}
        <div className="contents mt-10 border-t border-line">
          {trades.map((t, i) => (
            <Link key={t.id} to={`/t/${t.id}`} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <span className="text-4xl leading-none lg:text-6xl">{t.name}</span>
              <span className="num text-sm text-signal">0{i + 1}</span>
            </Link>
          ))}
        </div>

        {upcoming.length > 0 && (
          <section className="mt-10">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">Coming up</h2>
            <ul className="mt-3">
              {upcoming.filter((b) => b.mine).map((b) => {
                const pro = pros.find((p) => p.id === b.proId);
                return (
                  <li key={b.id} className="flex items-baseline justify-between border-t border-line py-3">
                    <Link to={`/job/${b.id}`} className="text-lg">
                      {pro?.name} · {b.job}
                    </Link>
                    <span className="text-sm text-mist">{b.status === "way" ? "On the way" : b.when}</span>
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
                    <span className="num">{money(store.priceOf(p.id, p.jobs[0].name, p.jobs[0].price))} usual</span>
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
          {unreviewed && (
            <Link to={`/job/${unreviewed.id}`} className="block">
              <p className="text-[11px] uppercase tracking-[0.18em] text-mist">After the job</p>
              <p className="mt-2 text-2xl leading-none">What should the next neighbor know about {unreviewed.job.toLowerCase()}?</p>
            </Link>
          )}
          {bookings.some((b) => b.mine && b.status === "done") && (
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

function reasonsFor(pro: Pro, query: string, price: number): string[] {
  const trade = tradeById(pro.trade);
  const q = query.toLowerCase();
  const word = trade?.words.find((w) => q.includes(w));
  const job = pro.jobs.find((j) => q.includes(j.name.toLowerCase().split(" ")[0])) ?? pro.jobs[0];
  const near = pro.distance < 1 ? "A short walk." : `${pro.distance.toFixed(1)} miles.`;
  return [`${trade?.name}, because ${word ? `you said ${word}` : "that is the work"}.`, `${job.name} is on the card, ${money(price)}.`, `${pro.next}. ${near}`];
}
