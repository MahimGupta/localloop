import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { money, proById, tradeById } from "../data";
import { skins } from "../skin";
import { useStore, type Booking } from "../store";
import { spring } from "../motion";

type Beat = "time" | "details" | "confirm" | "receipt";

export function Profile() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const pro = proById(id);
  const trade = pro ? tradeById(pro.trade) : undefined;
  const store = useStore();
  const look = skins[store.skin];
  const [open, setOpen] = useState(false);
  const [beat, setBeat] = useState<Beat>("time");
  const [slotId, setSlotId] = useState(pro?.slots.find((s) => !s.gone)?.id ?? "");
  const [jobName, setJobName] = useState(pro?.jobs[0]?.name ?? "");
  const [note, setNote] = useState("");
  const [draftOn, setDraftOn] = useState(true);
  const [arrive, setArrive] = useState("Text on arrival");
  const [booking, setBooking] = useState<Booking | null>(null);

  if (!pro || !trade) {
    return (
      <div className="absolute inset-0 z-30 bg-paper p-6">
        <p>That person doesn’t work in this neighborhood.</p>
        <Link to="/" className="mt-4 inline-block text-signal">
          Back to {look.place}
        </Link>
      </div>
    );
  }

  const slot = pro.slots.find((s) => s.id === slotId) ?? pro.slots[0];
  const job = pro.jobs.find((j) => j.name === jobName) ?? pro.jobs[0];
  const price = store.priceOf(pro.id, job.name, job.price);
  const saved = store.saved.includes(pro.id);
  const liveSlot = slot.gone ? pro.slots.find((s) => !s.gone) ?? slot : slot;
  const localReviews = store.bookings.filter((b) => b.proId === pro.id && b.review && b.id !== "past-elena");

  function confirm() {
    const chosen = slot.gone ? liveSlot : slot;
    const next: Booking = {
      id: `job-${Date.now()}`,
      proId: pro!.id,
      who: "Maya Chen",
      mine: true,
      job: job.name,
      price,
      when: chosen.label,
      iso: chosen.iso,
      status: "confirmed",
      note,
      address: look.lane,
      arrive,
      thread: note.trim() ? [{ from: "resident", text: note.trim() }] : [],
    };
    store.addBooking(next);
    setBooking(next);
    setBeat("receipt");
  }

  function ics() {
    if (!booking) return;
    const start = booking.iso.replace(/[-:]/g, "").slice(0, 15);
    const body = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `DTSTART:${start}`,
      `SUMMARY:${booking.job} with ${pro!.name}`,
      `LOCATION:${booking.address}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "localloop.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="absolute inset-0 z-30 overflow-y-auto bg-paper lg:left-[57%] lg:right-0">
      <div className="relative">
        <motion.img layoutId={`photo-${pro.id}`} src={pro.photo} alt="" className="h-72 w-full object-cover lg:h-80" />
        <button type="button" onClick={() => navigate(`/t/${pro.trade}`)} className="absolute left-4 top-4 bg-paper px-3 py-2 text-sm">
          Close
        </button>
      </div>
      <div className="px-5 py-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-mist">{trade.name} · {pro.years} years nearby</p>
        <h1 className="mt-2 text-5xl leading-none tracking-tight">{pro.name}</h1>
        <p className="mt-4 max-w-md text-lg leading-snug">{pro.sentence}</p>
        <div className="mt-6 border-y border-line py-4">
          {pro.jobs.map((j) => (
            <div key={j.name} className="flex items-baseline justify-between gap-4 py-2">
              <div>
                <p>{j.name}</p>
                {j.note && <p className="mt-1 max-w-sm text-sm text-mist">{j.note}</p>}
              </div>
              <p className="num text-lg">{money(store.priceOf(pro.id, j.name, j.price))}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setBeat("time");
          }}
          className="mt-6 min-h-12 bg-signal px-5 text-paper"
        >
          Book {pro.slots.find((s) => !s.gone)?.label}
        </button>
        <button type="button" onClick={() => store.toggleSaved(pro.id)} className="ml-3 min-h-12 border border-ink px-4 text-sm">
          {saved ? "Saved" : "Save"}
        </button>
        <p className="mt-8 text-sm text-mist">{pro.area}</p>
        <dl className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-mist">License</dt>
          <dd>{pro.licensed ? "On file" : "Not required for this work"}</dd>
          <dt className="text-mist">Insured</dt>
          <dd>{pro.insured ? "Yes" : "No"}</dd>
          <dt className="text-mist">Languages</dt>
          <dd>{pro.languages.join(", ")}</dd>
          <dt className="text-mist">Rating</dt>
          <dd>
            {pro.rating.toFixed(1)} from {pro.reviewCount} neighbors
          </dd>
        </dl>
        <section className="mt-8">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">From the block</h2>
          <ul className="mt-3">
            {localReviews.map((b) => (
              <li key={b.id} className="border-t border-line py-4">
                <p className="text-sm">
                  Maya, {look.lane.replace(/^\d+\s/, "")} · {b.job} · {b.review?.stars}
                </p>
                <p className="mt-2 leading-relaxed">{b.review?.text}</p>
              </li>
            ))}
            {pro.reviews.map((r) => (
              <li key={r.name + r.job} className="border-t border-line py-4">
                <p className="text-sm">
                  {r.name}, {r.street} · {r.job} · {r.stars}
                </p>
                <p className="mt-2 leading-relaxed">{r.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 bg-ink/40">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={spring}
            className="absolute inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto bg-paper p-5 lg:left-auto lg:right-0 lg:top-0 lg:max-h-none lg:w-[420px]"
          >
            <div className="flex items-baseline justify-between">
            <p className="text-sm text-mist">{job.name} · {money(price)}</p>
              <button type="button" onClick={() => setOpen(false)} className="text-sm">
                Close
              </button>
            </div>

            {beat !== "time" && beat !== "receipt" && (
              <p className="mt-4 border-b border-line py-2 text-sm">{liveSlot.label}</p>
            )}

            {beat === "time" && (
              <div className="mt-4">
                <h2 className="text-3xl tracking-tight">When</h2>
                <div className="mt-4 grid gap-2">
                  {pro.slots.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlotId(s.id)}
                      className={`min-h-12 px-4 text-left ${slotId === s.id ? "bg-ink text-paper" : "border border-line"}`}
                    >
                      {s.label}
                      {s.gone ? " · just taken" : ""}
                    </button>
                  ))}
                </div>
                <label className="mt-4 block text-sm text-mist">
                  Job
                  <select value={jobName} onChange={(e) => setJobName(e.target.value)} className="mt-1 w-full border border-line bg-paper px-3 py-3 text-ink">
                    {pro.jobs.map((j) => (
                      <option key={j.name}>{j.name}</option>
                    ))}
                  </select>
                </label>
                <button type="button" onClick={() => setBeat("details")} className="mt-5 min-h-12 w-full bg-ink text-paper">
                  Use {slot.gone ? liveSlot.label : slot.label}
                </button>
              </div>
            )}

            {beat === "details" && (
              <div className="mt-4">
                <h2 className="text-3xl tracking-tight">Details</h2>
                <p className="mt-3 text-sm">{look.lane}</p>
                <label className="mt-4 block text-sm text-mist">
                  Anything {pro.name.split(" ")[0]} should know
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="mt-1 w-full resize-none border border-line bg-paper p-3 text-ink" />
                </label>
                {draftOn && suggest(pro.trade, store.need) && !note && (
                  <div className="mt-3 border border-line p-3 text-sm">
                    <p>{suggest(pro.trade, store.need)}</p>
                    <div className="mt-3 flex gap-3">
                      <button type="button" onClick={() => setNote(suggest(pro.trade, store.need) ?? "")} className="text-signal">
                        Use this
                      </button>
                      <button type="button" onClick={() => setDraftOn(false)}>
                        Clear
                      </button>
                    </div>
                  </div>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Ring", "Text on arrival", "Gate code"].map((a) => (
                    <button key={a} type="button" onClick={() => setArrive(a)} className={`px-3 py-2 text-sm ${arrive === a ? "bg-ink text-paper" : "border border-line"}`}>
                      {a}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setBeat("confirm")} className="mt-5 min-h-12 w-full bg-ink text-paper">
                  Review
                </button>
              </div>
            )}

            {beat === "confirm" && (
              <div className="mt-4">
                <h2 className="text-3xl tracking-tight">Confirm</h2>
                {slot.gone && (
                  <p className="mt-3 text-sm text-signal">{slot.label} went. The next opening is {liveSlot.label}.</p>
                )}
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between gap-4"><dt className="text-mist">Who</dt><dd>{pro.name}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-mist">What</dt><dd>{job.name}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-mist">When</dt><dd>{liveSlot.label}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-mist">Where</dt><dd>{look.lane}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-mist">Arrival</dt><dd>{arrive}</dd></div>
                  <div className="flex justify-between gap-4 text-base"><dt>Price</dt><dd className="num">{money(price)}</dd></div>
                </dl>
                <p className="mt-4 text-sm leading-relaxed">Free until 6pm the day before. Inside that, the trip fee stands.</p>
                <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={confirm} className="mt-5 min-h-12 w-full bg-signal text-paper">
                  Confirm {liveSlot.label}
                </motion.button>
                <p className="mt-3 text-xs text-mist">This preview does not charge a card.</p>
              </div>
            )}

            {beat === "receipt" && booking && (
              <div className="mt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-moss">Confirmed</p>
                    <h2 className="mt-2 text-4xl leading-none tracking-tight">{booking.job}</h2>
                    <p className="mt-3">{pro.name}</p>
                    <p className="text-mist">{booking.when}</p>
                    <p className="text-mist">{booking.address}</p>
                    <p className="num mt-3 text-lg">{money(booking.price)}</p>
                  </div>
                  <motion.span
                    className="mt-1 block h-8 w-5"
                    aria-hidden
                    initial={{ scale: 1.4, y: -12 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={spring}
                  >
                    <span className="mx-auto block h-3.5 w-3.5 rounded-full bg-signal" />
                    <span className="mx-auto block h-4 w-px bg-ink" />
                  </motion.span>
                </div>
                <p className="mt-4 text-sm leading-relaxed">{pro.name.split(" ")[0]} has this. A note will come when they are twenty minutes out.</p>
                <button type="button" onClick={ics} className="mt-5 min-h-12 border border-ink px-4 text-sm">
                  Add to your calendar
                </button>
                <button type="button" onClick={() => navigate(`/job/${booking.id}`)} className="ml-3 min-h-12 text-sm text-signal">
                  Open the job
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}

function suggest(trade: string, need: string) {
  const q = need.toLowerCase();
  if (trade === "repairs" && /sink|clog|leak/.test(q)) return "Kitchen sink is slow and then full. The disposal was not touched.";
  if (trade === "pets" && /dog|walk|puppy/.test(q)) return "Thursday walk, the usual loop. A text when you turn toward home.";
  if (trade === "cleaning" && /clean|house/.test(q)) return "The usual rooms. Please skip the perfume.";
  return "";
}
