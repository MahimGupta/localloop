import { Link } from "react-router-dom";
import { money, proById } from "../data";
import { useEase } from "../ease";
import { skins } from "../skin";
import { useStore, type Booking } from "../store";

const week = [
  { d: "Mon", booked: 0.72, note: "Three jobs" },
  { d: "Tue", booked: 0.4, note: "Open after 2:30" },
  { d: "Wed", booked: 0.2, note: "Mostly open" },
  { d: "Thu", booked: 0.55, note: "Morning held" },
  { d: "Fri", booked: 0.35, note: "One afternoon" },
  { d: "Sat", booked: 0, note: "Closed" },
  { d: "Sun", booked: 0, note: "Closed" },
];

export function Desk() {
  const store = useStore();
  const look = skins[store.skin];
  const elena = proById("elena")!;
  const mine = store.bookings.filter((b) => b.proId === "elena");
  const live = mine.filter((b) => b.status === "confirmed" || b.status === "way");
  const requests = mine.filter((b) => b.status === "requested" || b.status === "offered");
  const today = live[0];
  const bookedPay = mine.filter((b) => b.status !== "requested" && b.status !== "offered" && b.price > 0).reduce((n, b) => n + b.price, 0);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-3xl px-5 py-8 lg:px-10">
        <p className="wordmark text-3xl">{look.word}</p>
        <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-mist">Elena Varga · plumber in {look.neighborhood}, {look.city}</p>
        <h1 className="mt-2 text-6xl leading-none tracking-tight">Today</h1>

        {today ? (
          <Today job={today} />
        ) : (
          <p className="mt-8 border border-line p-5 text-lg">Nothing confirmed yet. The next opening you published is tomorrow at 2:30.</p>
        )}
        {mine.some((b) => b.status === "done") && (
          <ul className="mt-4">
            {mine
              .filter((b) => b.status === "done")
              .slice(0, 2)
              .map((b) => (
                <li key={b.id} className="flex justify-between border-t border-line py-3 text-sm">
                  <span>
                    {b.who} · {b.job}
                  </span>
                  <span className="text-moss">Done</span>
                </li>
              ))}
          </ul>
        )}

        {live.length > 1 && (
          <ul className="mt-4">
            {live.slice(1).map((b) => (
              <li key={b.id} className="flex justify-between border-t border-line py-3 text-sm">
                <span>
                  {b.who} · {b.job}
                </span>
                <span className="text-mist">{b.when}</span>
              </li>
            ))}
          </ul>
        )}

        <section className="mt-12">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">Requests</h2>
          {requests.length === 0 && <p className="mt-3 text-sm text-mist">Nothing waiting on a yes.</p>}
          <ul className="mt-3">
            {requests.map((b) => (
              <li key={b.id} className="border-t border-line py-4">
                <p className="text-xl">{b.who}</p>
                <p className="mt-1">
                  {b.job} · {b.when}
                </p>
                <p className="mt-2 text-sm text-mist">{b.note}</p>
                {b.status === "requested" ? (
                  <div className="mt-4 flex gap-2">
                    <button type="button" onClick={() => store.accept(b.id)} className="min-h-11 bg-signal px-4 text-paper">
                      Accept Thursday, 9:00
                    </button>
                    <button type="button" onClick={() => store.offer(b.id)} className="min-h-11 border border-ink px-4 text-sm">
                      Offer Thursday
                    </button>
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-moss">Offered · {b.when}</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">The week</h2>
          <ul className="mt-4">
            {week.map((day) => (
              <li key={day.d} className="grid grid-cols-[3rem_1fr_8rem] items-center gap-3 py-1.5">
                <span className="text-sm">{day.d}</span>
                <span className="block h-3 border border-ink">
                  <span className="block h-full bg-ink" style={{ width: `${day.booked * 100}%` }} />
                </span>
                <span className="text-right text-xs text-mist">{day.note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            {mine.filter((b) => b.status !== "requested").length} on the board · <span className="num">{money(bookedPay)}</span> booked · 2 open windows
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">Price card</h2>
          <p className="mt-2 text-sm text-mist">These are the prices a customer in {look.neighborhood} sees before they book.</p>
          <ul className="mt-4">
            {elena.jobs.map((j) => (
              <PriceRow key={j.name} name={j.name} fallback={j.price} />
            ))}
          </ul>
          <Link to="/t/repairs/elena" className="mt-4 inline-block text-sm text-signal">
            Open the public profile
          </Link>
        </section>
      </div>
    </div>
  );
}

function Today({ job }: { job: Booking }) {
  const store = useStore();
  const lines = job.thread.slice(-3);
  return (
    <article className="mt-8 border border-ink p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-moss">{job.status === "way" ? "On the way" : "Confirmed"}</p>
          <h2 className="mt-2 text-4xl leading-none tracking-tight">{job.job}</h2>
          <p className="mt-3">{job.who}</p>
          <p className="text-mist">{job.when}</p>
          <p className="text-mist">{job.address}</p>
        </div>
        <Tack hollow={false} />
      </div>
      {job.note && <p className="mt-4 text-sm leading-relaxed">“{job.note}”</p>}
      <ul className="mt-4 border-t border-line">
        {lines.map((line, i) => (
          <li key={i} className="py-2 text-sm">
            <span className="text-mist">{line.from === "pro" ? "You" : job.who.split(",")[0]} · </span>
            {line.text}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {job.status === "confirmed" && (
          <button type="button" onClick={() => store.setStatus(job.id, "way")} className="min-h-12 bg-signal px-4 text-paper">
            I’m on my way
          </button>
        )}
        {job.status === "way" && (
          <button type="button" onClick={() => store.setStatus(job.id, "done")} className="min-h-12 bg-ink px-4 text-paper">
            Mark done
          </button>
        )}
        <button type="button" onClick={() => store.say(job.id, "pro", "Running ten minutes late.")} className="min-h-12 border border-ink px-4 text-sm">
          Running ten minutes late
        </button>
      </div>
    </article>
  );
}

function PriceRow({ name, fallback }: { name: string; fallback: number }) {
  const store = useStore();
  const price = store.priceOf("elena", name, fallback);
  const shown = useEase(price);
  return (
    <li className="flex items-center justify-between gap-4 border-t border-line py-3">
      <span>{name}</span>
      <span className="flex items-center gap-3">
        <span className="num text-lg">{money(shown)}</span>
        <input
          aria-label={name}
          type="number"
          min={1}
          value={price}
          onChange={(e) => store.setPrice("elena", name, Number(e.target.value) || 0)}
          className="w-24 border border-line bg-paper px-2 py-2 text-right"
        />
      </span>
    </li>
  );
}

function Tack({ hollow }: { hollow: boolean }) {
  return (
    <span className="mt-1 block h-8 w-5" aria-hidden>
      <span className={`mx-auto block h-3.5 w-3.5 rounded-full ${hollow ? "border border-signal" : "bg-signal"}`} />
      <span className="mx-auto block h-4 w-px bg-ink" />
    </span>
  );
}
