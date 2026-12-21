import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { money, proById } from "../data";
import { skins } from "../skin";
import { useStore } from "../store";

const words: Record<string, string> = {
  requested: "Waiting",
  offered: "A time was offered",
  confirmed: "Confirmed",
  way: "On the way",
  done: "Done",
};

export function Job() {
  const { id = "" } = useParams();
  const store = useStore();
  const look = skins[store.skin];
  const job = store.bookings.find((b) => b.id === id);
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");
  const [line, setLine] = useState("");

  if (!job) {
    return (
      <div className="p-8">
        <p>That job is not on the board.</p>
        <Link to="/" className="mt-4 inline-block text-signal">
          Back to {look.place}
        </Link>
      </div>
    );
  }

  const pro = proById(job.proId);
  const hollow = job.status === "requested" || job.status === "offered";

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-xl px-5 py-8">
        <Link to="/" className="text-sm text-mist">
          {look.place}
        </Link>
        <article className="mt-6 border border-ink p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-[11px] uppercase tracking-[0.18em] ${job.status === "way" || job.status === "done" ? "text-moss" : "text-mist"}`}>
                {words[job.status]}
              </p>
              <h1 className="mt-2 text-4xl leading-none tracking-tight">{job.job}</h1>
              <p className="mt-3">{pro?.name}</p>
              <p className="text-mist">{job.when}</p>
              <p className="text-mist">{job.address}</p>
              {job.price > 0 && <p className="num mt-3 text-lg">{money(job.price)}</p>}
            </div>
            <span className="mt-1 block h-8 w-5" aria-hidden>
              <span className={`mx-auto block h-3.5 w-3.5 rounded-full ${hollow ? "border border-signal" : "bg-signal"}`} />
              <span className="mx-auto block h-4 w-px bg-ink" />
            </span>
          </div>
          <ul className="mt-5 border-t border-line">
            {job.thread.slice(-3).map((entry, i) => (
              <li key={i} className="py-2 text-sm">
                <span className="text-mist">{entry.from === "pro" ? pro?.name.split(" ")[0] : "You"} · </span>
                {entry.text}
              </li>
            ))}
          </ul>
          {job.status !== "done" && (
            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!line.trim()) return;
                store.say(job.id, "resident", line.trim());
                setLine("");
              }}
            >
              <input
                value={line}
                onChange={(e) => setLine(e.target.value)}
                placeholder="A note on this job"
                className="min-h-11 flex-1 border border-line bg-paper px-3"
              />
              <button type="submit" className="min-h-11 border border-ink px-3 text-sm">
                Send
              </button>
            </form>
          )}
        </article>

        {job.status === "done" && job.mine && !job.review && (
          <form
            className="mt-6"
            onSubmit={(e) => {
              e.preventDefault();
              if (!text.trim()) return;
              store.review(job.id, stars, text.trim());
            }}
          >
            <h2 className="text-2xl tracking-tight">What should the next neighbor know?</h2>
            <div className="mt-3 flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setStars(n)} className={`h-11 w-11 ${n <= stars ? "bg-ink text-paper" : "border border-line"}`}>
                  {n}
                </button>
              ))}
            </div>
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="mt-3 w-full resize-none border border-line bg-paper p-3" />
            <button type="submit" className="mt-3 min-h-12 bg-ink px-4 text-paper">
              Leave it on her profile
            </button>
          </form>
        )}

        {job.review && <p className="mt-6 text-sm leading-relaxed">You wrote: {job.review.text}</p>}

        {job.status === "way" && pro && (
          <Link to={`/t/${pro.trade}`} className="mt-6 inline-block text-signal">
            See the route on the plate
          </Link>
        )}

        {job.status === "done" && pro && (
          <Link to={`/t/${pro.trade}/${pro.id}`} className="mt-6 inline-block text-signal">
            Book {pro.name.split(" ")[0]} again
          </Link>
        )}
      </div>
    </div>
  );
}
