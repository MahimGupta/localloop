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
      <section className="relative min-h-[100dvh] overflow-hidden px-6 pb-8 pt-16 lg:px-10">
        <header className="flex items-center justify-between">
          <p className="wordmark text-sm uppercase tracking-[0.22em]">{look.word}</p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-signal">{look.city}</p>
        </header>
        <h1 className="display mt-6 text-[22vw] text-ink lg:text-[16vw]">
          {look.neighborhood}
          <span className="block text-[0.28em] font-sans font-medium tracking-normal text-mist">help, on these blocks</span>
        </h1>
        <form onSubmit={go} className="relative z-10 mt-6 max-w-xl lg:absolute lg:bottom-36 lg:left-10 lg:mt-0 lg:w-[36vw]">
          <label className="block text-[11px] uppercase tracking-[0.18em] text-signal" htmlFor="need">
            What do you need
          </label>
          <input
            id="need"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Clogged sink, this week"
            className="mt-2 w-full border-0 border-b-2 border-signal bg-transparent py-3 text-2xl outline-none placeholder:text-mist/50"
          />
        </form>
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist lg:absolute lg:bottom-10 lg:right-10 lg:mt-0 lg:text-right">
          {look.neighborhood} is a neighborhood in {look.city}. The price and the next open time are on the card before you book.
        </p>
        <div className="relative z-10 mt-8 flex gap-3 lg:absolute lg:right-8 lg:top-24 lg:mt-0 lg:block lg:w-[280px]">
          {free.map((p, i) => (
            <Link
              key={p.id}
              to={"/t/" + p.trade + "/" + p.id}
              className={"relative block w-36 shrink-0 overflow-hidden lg:w-full " + (i === 1 ? "-rotate-2" : "rotate-2")}
            >
              <img src={p.photo} alt="" className="h-44 w-full object-cover lg:h-36" />
              <span className="absolute inset-x-0 bottom-0 bg-ink/80 px-2 py-1 text-xs text-paper">{p.name}</span>
            </Link>
          ))}
        </div>
        {stage > 0 && stage < 3 && (
          <p className="relative z-10 mt-4 inline-block bg-signal px-3 py-2 text-sm text-paper">{["Reading the job", "Who is free", "3 people"][stage - 1]}</p>
        )}
        {stage >= 3 && hits && (
          <div className="relative z-10 mt-4 max-w-xl border-t border-line">
            {hits.length === 0 && <p className="py-4 text-sm">Nobody in {look.neighborhood} does that. Try a sink, a walk, or a haircut.</p>}
            {hits.map((hit) => {
              const pro = pros.find((p) => p.id === hit.id);
              if (!pro) return null;
              return (
                <Link key={hit.id} to={`/t/${pro.trade}/${pro.id}`} className="block border-b border-line py-4">
                  <p className="display text-3xl">{pro.name}</p>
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
      </section>

      <section className="border-t border-line px-6 py-8 lg:px-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="display text-4xl">The blocks</h2>
          <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Drag sideways</p>
        </div>
        <div className="film">
          {trades.map((t, i) => (
            <Link key={t.id} to={`/t/${t.id}`} className="relative h-[62vh] w-[78vw] shrink-0 overflow-hidden sm:w-[42vw] lg:w-[28vw]">
              <img src={t.photo} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute left-3 top-3 bg-paper/70 px-2 py-1 text-xs text-signal">0{i + 1}</span>
              <span className="display absolute inset-x-3 bottom-4 text-5xl text-white">{t.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {upcoming.length > 0 && (
        <section className="px-6 lg:px-10">
          <h2 className="display text-3xl">Coming up</h2>
          <ul className="mt-3">
            {upcoming.filter((b) => b.mine).map((b) => {
              const pro = pros.find((p) => p.id === b.proId);
              return (
                <li key={b.id} className="flex items-baseline justify-between border-t border-line py-3">
                  <Link to={`/job/${b.id}`} className="display text-2xl">
                    {pro?.name} · {b.job}
                  </Link>
                  <span className="text-sm text-signal">{b.status === "way" ? "On the way" : b.when}</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="px-6 py-10 lg:px-10">
        <h2 className="display text-3xl">Free in two days</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {free.map((p) => (
            <Link key={p.id} to={`/t/${p.trade}/${p.id}`} className="group relative block min-h-64 overflow-hidden">
              <img src={p.photo} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plate to-transparent p-4">
                <span className="display block text-3xl text-white">{p.name}</span>
                <span className="mt-1 block text-sm text-white/80">
                  {money(store.priceOf(p.id, p.jobs[0].name, p.jobs[0].price))} · {p.next}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-6 border-t border-line px-6 py-8 lg:grid-cols-3 lg:px-10">
        {unreviewed && (
          <Link to={`/job/${unreviewed.id}`} className="block">
            <p className="text-[11px] uppercase tracking-[0.18em] text-signal">After the job</p>
            <p className="display mt-2 text-3xl">What should the next neighbor know?</p>
          </Link>
        )}
        {bookings.some((b) => b.mine && b.status === "done") && (
          <Link to="/t/repairs/elena" className="block">
            <p className="text-[11px] uppercase tracking-[0.18em] text-signal">Elena, again</p>
            <p className="display mt-2 text-3xl">Tomorrow at 2:30.</p>
          </Link>
        )}
        {savedPro && (
          <Link to={`/t/${savedPro.trade}/${savedPro.id}`} className="block">
            <p className="text-[11px] uppercase tracking-[0.18em] text-signal">Saved</p>
            <p className="display mt-2 text-3xl">{savedPro.name}</p>
            <p className="mt-2 text-sm text-mist">{savedPro.sentence}</p>
          </Link>
        )}
      </section>
    </div>
  );
}

function reasonsFor(pro: Pro, query: string, price: number): string[] {
  const trade = tradeById(pro.trade);
  const q = query.toLowerCase();
  const word = trade?.words.find((w) => q.includes(w));
  const job = pro.jobs.find((j) => q.includes(j.name.toLowerCase().split(" ")[0])) ?? pro.jobs[0];
  const near = pro.distance < 1 ? "A short walk." : pro.distance.toFixed(1) + " miles.";
  const said = word ? "you said " + word : "that is the work";
  return [trade?.name + ", because " + said + ".", job.name + " is on the card, " + money(price) + ".", pro.next + ". " + near];
}
