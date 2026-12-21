export type TradeId =
  | "cleaning"
  | "repairs"
  | "pets"
  | "kids"
  | "yard"
  | "beauty"
  | "moving"
  | "lessons";

export type Trade = {
  id: TradeId;
  name: string;
  photo: string;
  words: string[];
};

export type Job = { name: string; price: number; note?: string };

export type Slot = { id: string; label: string; iso: string; gone?: boolean };

export type Review = {
  name: string;
  street: string;
  job: string;
  text: string;
  stars: number;
};

export type Pro = {
  id: string;
  name: string;
  trade: TradeId;
  sentence: string;
  years: number;
  rating: number;
  reviewCount: number;
  distance: number;
  next: string;
  priceLabel: string;
  jobs: Job[];
  photo: string;
  x: number;
  y: number;
  licensed: boolean;
  insured: boolean;
  languages: string[];
  today: boolean;
  reviews: Review[];
  slots: Slot[];
  area: string;
};

export const trades: Trade[] = [
  { id: "cleaning", name: "Cleaning", photo: "/photos/cleaning.jpg", words: ["clean", "maid", "house", "dust"] },
  { id: "repairs", name: "Repairs", photo: "/photos/repairs.jpg", words: ["sink", "clog", "plumb", "leak", "repair", "faucet", "handyman"] },
  { id: "pets", name: "Pets", photo: "/photos/pets.jpg", words: ["dog", "walk", "pet", "puppy", "cat"] },
  { id: "kids", name: "Kids", photo: "/photos/kids.jpg", words: ["child", "kid", "babysit", "sitter", "baby"] },
  { id: "yard", name: "Yard", photo: "/photos/yard.jpg", words: ["lawn", "yard", "mow", "grass", "garden"] },
  { id: "beauty", name: "Beauty", photo: "/photos/beauty.jpg", words: ["hair", "nail", "beauty", "cut"] },
  { id: "moving", name: "Moving", photo: "/photos/moving.jpg", words: ["move", "box", "movers", "van"] },
  { id: "lessons", name: "Lessons", photo: "/photos/lessons.jpg", words: ["tutor", "math", "lesson", "piano", "homework"] },
];

export const pros: Pro[] = [
  {
    id: "elena",
    name: "Elena Varga",
    trade: "repairs",
    sentence: "I fix what other people sigh at. Sinks, supplies, shutoffs.",
    years: 6,
    rating: 4.9,
    reviewCount: 38,
    distance: 0.4,
    next: "Tomorrow, 2:30",
    priceLabel: "$140 usual",
    jobs: [
      { name: "Kitchen clog", price: 140, note: "Most kitchens land here. Parts are shown before she buys them." },
      { name: "Faucet replace", price: 220 },
      { name: "After 6pm, trip", price: 95, note: "The trip fee stands even if the job runs longer." },
    ],
    photo: "/photos/repairs.jpg",
    x: 62,
    y: 44,
    licensed: true,
    insured: true,
    languages: ["English", "Spanish"],
    today: true,
    area: "Birch, Cedar, and the park edge.",
    reviews: [
      { name: "Helen", street: "8 Cedar", job: "Kitchen clog", stars: 5, text: "She was in and out before dinner. Left the cabinet drier than she found it." },
      { name: "Jon", street: "21 Larch", job: "Faucet replace", stars: 5, text: "Quoted the faucet before she opened the box. No surprise on the way out." },
      { name: "Ruth", street: "3 Mill", job: "Shutoff", stars: 4, text: "Came when she said. The shutoff took longer than the card, and she told me before she continued." },
    ],
    slots: [
      { id: "tue-1430", label: "Tomorrow, 2:30", iso: "2026-12-22T14:30:00" },
      { id: "tue-1900", label: "Tomorrow, 7:00", iso: "2026-12-22T19:00:00", gone: true },
      { id: "thu-0900", label: "Thursday, 9:00", iso: "2026-12-24T09:00:00" },
      { id: "fri-1615", label: "Friday, 4:15", iso: "2026-12-25T16:15:00" },
    ],
  },
  {
    id: "june",
    name: "June Hale",
    trade: "cleaning",
    sentence: "Homes with kids and dogs, put back without the perfume.",
    years: 9,
    rating: 4.8,
    reviewCount: 54,
    distance: 0.6,
    next: "Today, 4:00",
    priceLabel: "$120 usual",
    jobs: [
      { name: "Standard clean", price: 120 },
      { name: "Deep clean", price: 210 },
      { name: "Move-out", price: 280 },
    ],
    photo: "/photos/cleaning.jpg",
    x: 30,
    y: 36,
    licensed: false,
    insured: true,
    languages: ["English"],
    today: true,
    area: "Birch Lane through the park.",
    reviews: [
      { name: "Ade", street: "14 Birch", job: "Standard clean", stars: 5, text: "The floor was still dull in the right way. She did not scent the house." },
      { name: "Mina", street: "2 Cedar", job: "Deep clean", stars: 5, text: "Behind the stove, which I had stopped believing in." },
    ],
    slots: [
      { id: "today-1600", label: "Today, 4:00", iso: "2026-12-21T16:00:00" },
      { id: "wed-1000", label: "Wednesday, 10:00", iso: "2026-12-23T10:00:00" },
      { id: "sat-0900", label: "Saturday, 9:00", iso: "2026-12-26T09:00:00" },
    ],
  },
  {
    id: "sam",
    name: "Sam Ortiz",
    trade: "pets",
    sentence: "Thursday walks, same route, a text when we turn toward home.",
    years: 4,
    rating: 5,
    reviewCount: 27,
    distance: 0.9,
    next: "Thursday, 11:00",
    priceLabel: "$22 a walk",
    jobs: [
      { name: "Group walk", price: 22 },
      { name: "Solo hour", price: 35 },
      { name: "Puppy visit", price: 28 },
    ],
    photo: "/photos/pets.jpg",
    x: 48,
    y: 58,
    licensed: false,
    insured: true,
    languages: ["English", "Spanish"],
    today: false,
    area: "The park loop and Birch.",
    reviews: [
      { name: "Paul", street: "19 Birch", job: "Group walk", stars: 5, text: "June came home tired and not frantic. The text arrived at the corner, as said." },
      { name: "Nia", street: "6 Larch", job: "Puppy visit", stars: 5, text: "Patient with a puppy who sits for nobody else." },
    ],
    slots: [
      { id: "thu-1100", label: "Thursday, 11:00", iso: "2026-12-24T11:00:00" },
      { id: "thu-1500", label: "Thursday, 3:00", iso: "2026-12-24T15:00:00" },
      { id: "fri-1100", label: "Friday, 11:00", iso: "2026-12-25T11:00:00" },
    ],
  },
  {
    id: "lila",
    name: "Lila Brooks",
    trade: "kids",
    sentence: "After school, homework first, then the blocks. I stay until a parent is in the door.",
    years: 7,
    rating: 4.9,
    reviewCount: 19,
    distance: 0.5,
    next: "Today, 3:15",
    priceLabel: "$28 an hour",
    jobs: [
      { name: "After school", price: 28, note: "Per hour, three-hour minimum." },
      { name: "Saturday morning", price: 32 },
    ],
    photo: "/photos/kids.jpg",
    x: 22,
    y: 28,
    licensed: false,
    insured: true,
    languages: ["English"],
    today: true,
    area: "Birch and Cedar, walking distance.",
    reviews: [
      { name: "Eve", street: "11 Birch", job: "After school", stars: 5, text: "The homework was done. The house was not rearranged." },
    ],
    slots: [
      { id: "today-1515", label: "Today, 3:15", iso: "2026-12-21T15:15:00" },
      { id: "wed-1515", label: "Wednesday, 3:15", iso: "2026-12-23T15:15:00" },
    ],
  },
  {
    id: "hannah",
    name: "Hannah Idris",
    trade: "cleaning",
    sentence: "Small apartments, a half day, surfaces you actually touch.",
    years: 3,
    rating: 4.7,
    reviewCount: 16,
    distance: 0.8,
    next: "Friday, 1:00",
    priceLabel: "$95 usual",
    jobs: [{ name: "Half day", price: 95 }, { name: "Oven and fridge", price: 60 }],
    photo: "/photos/cleaning.jpg",
    x: 40,
    y: 22,
    licensed: false,
    insured: true,
    languages: ["English", "Arabic"],
    today: false,
    area: "Mill Street and the river side.",
    reviews: [
      { name: "Omar", street: "40 Mill", job: "Half day", stars: 5, text: "Quiet, on time, and she asked which towels were off limits." },
    ],
    slots: [
      { id: "fri-1300", label: "Friday, 1:00", iso: "2026-12-25T13:00:00" },
      { id: "sat-1100", label: "Saturday, 11:00", iso: "2026-12-26T11:00:00" },
    ],
  },
  {
    id: "andre",
    name: "Andre Cole",
    trade: "moving",
    sentence: "Two of us, a van, and the stairs. We pad the banister before the first box.",
    years: 11,
    rating: 4.8,
    reviewCount: 41,
    distance: 1.1,
    next: "Saturday, 8:00",
    priceLabel: "$180 for two hours",
    jobs: [
      { name: "Two hours, two people", price: 180 },
      { name: "A single heavy piece", price: 90 },
    ],
    photo: "/photos/moving.jpg",
    x: 36,
    y: 50,
    licensed: true,
    insured: true,
    languages: ["English"],
    today: false,
    area: "Birch to the river, and across town if you ask.",
    reviews: [
      { name: "Claire", street: "7 Larch", job: "Two hours", stars: 5, text: "The piano bench survived. They were gone before lunch." },
    ],
    slots: [
      { id: "sat-0800", label: "Saturday, 8:00", iso: "2026-12-26T08:00:00" },
      { id: "sun-0900", label: "Sunday, 9:00", iso: "2026-12-27T09:00:00" },
    ],
  },
  {
    id: "priya",
    name: "Priya Shah",
    trade: "lessons",
    sentence: "Math, at the kitchen table, until the problem is boring in a good way.",
    years: 8,
    rating: 5,
    reviewCount: 22,
    distance: 1.2,
    next: "Wednesday, 5:00",
    priceLabel: "$55 an hour",
    jobs: [
      { name: "One hour", price: 55 },
      { name: "Four-week block", price: 200 },
    ],
    photo: "/photos/lessons.jpg",
    x: 70,
    y: 30,
    licensed: false,
    insured: false,
    languages: ["English", "Hindi"],
    today: false,
    area: "She comes to you, inside two miles.",
    reviews: [
      { name: "Ben", street: "28 Cedar", job: "One hour", stars: 5, text: "Our son stopped hiding the worksheet. That was the whole review." },
    ],
    slots: [
      { id: "wed-1700", label: "Wednesday, 5:00", iso: "2026-12-23T17:00:00" },
      { id: "thu-1700", label: "Thursday, 5:00", iso: "2026-12-24T17:00:00" },
    ],
  },
  {
    id: "noah",
    name: "Noah Pell",
    trade: "repairs",
    sentence: "Doors that stick, shelves that lean, the odd job a plumber will not take.",
    years: 15,
    rating: 4.6,
    reviewCount: 33,
    distance: 1.4,
    next: "Thursday, 1:00",
    priceLabel: "$85 trip",
    jobs: [
      { name: "Trip plus the first hour", price: 85 },
      { name: "Each hour after", price: 65 },
    ],
    photo: "/photos/repairs.jpg",
    x: 55,
    y: 70,
    licensed: true,
    insured: true,
    languages: ["English"],
    today: false,
    area: "The whole plate, if the job is worth the drive.",
    reviews: [
      { name: "Iris", street: "5 Park", job: "Door", stars: 4, text: "The door shuts. He talked the entire hour, which you may or may not want." },
    ],
    slots: [
      { id: "thu-1300", label: "Thursday, 1:00", iso: "2026-12-24T13:00:00" },
      { id: "fri-1000", label: "Friday, 10:00", iso: "2026-12-25T10:00:00" },
    ],
  },
  {
    id: "rosa",
    name: "Rosa Kim",
    trade: "beauty",
    sentence: "Cuts at your kitchen sink. I bring the cape and leave the hair in the bag.",
    years: 10,
    rating: 4.9,
    reviewCount: 45,
    distance: 1.6,
    next: "Friday, 11:30",
    priceLabel: "$48 a cut",
    jobs: [
      { name: "Cut", price: 48 },
      { name: "Cut and color consult", price: 70 },
    ],
    photo: "/photos/beauty.jpg",
    x: 76,
    y: 52,
    licensed: true,
    insured: true,
    languages: ["English", "Korean"],
    today: false,
    area: "She travels with a kit. Two miles is comfortable.",
    reviews: [
      { name: "Leah", street: "12 Mill", job: "Cut", stars: 5, text: "Same length I ask for every time. The floor was cleaner than before she arrived." },
    ],
    slots: [
      { id: "fri-1130", label: "Friday, 11:30", iso: "2026-12-25T11:30:00" },
      { id: "sat-1400", label: "Saturday, 2:00", iso: "2026-12-26T14:00:00" },
    ],
  },
  {
    id: "miles",
    name: "Miles Adeyemi",
    trade: "yard",
    sentence: "A cut every other week, edges done, clippings off the walk.",
    years: 5,
    rating: 4.7,
    reviewCount: 29,
    distance: 1.7,
    next: "Wednesday, 8:30",
    priceLabel: "$45 a cut",
    jobs: [
      { name: "Lawn cut", price: 45 },
      { name: "Cut and beds", price: 75 },
    ],
    photo: "/photos/yard.jpg",
    x: 24,
    y: 74,
    licensed: false,
    insured: true,
    languages: ["English"],
    today: false,
    area: "South of Cedar, toward the river.",
    reviews: [
      { name: "Greg", street: "9 River", job: "Lawn cut", stars: 5, text: "The path was blown. He did not need to be asked." },
    ],
    slots: [
      { id: "wed-0830", label: "Wednesday, 8:30", iso: "2026-12-23T08:30:00" },
      { id: "fri-0830", label: "Friday, 8:30", iso: "2026-12-25T08:30:00" },
    ],
  },
  {
    id: "owen",
    name: "Owen Blake",
    trade: "lessons",
    sentence: "Piano, half an hour, on your instrument. I tune nothing. I teach the hands.",
    years: 20,
    rating: 4.8,
    reviewCount: 14,
    distance: 1.9,
    next: "Monday, 4:30",
    priceLabel: "$40 a half hour",
    jobs: [{ name: "Half hour", price: 40 }, { name: "Hour", price: 70 }],
    photo: "/photos/lessons.jpg",
    x: 68,
    y: 68,
    licensed: false,
    insured: false,
    languages: ["English"],
    today: false,
    area: "Evenings, houses with a piano already in them.",
    reviews: [
      { name: "Sue", street: "1 Birch", job: "Half hour", stars: 5, text: "Our daughter practices without being staged. That is new." },
    ],
    slots: [
      { id: "mon-1630", label: "Monday, 4:30", iso: "2026-12-28T16:30:00" },
      { id: "tue-1630", label: "Tuesday, 4:30", iso: "2026-12-29T16:30:00" },
    ],
  },
  {
    id: "chris",
    name: "Chris Dal",
    trade: "yard",
    sentence: "Hedges, one Saturday a month. I bring the ladder and take the cuttings.",
    years: 12,
    rating: 4.5,
    reviewCount: 18,
    distance: 2.4,
    next: "Saturday, 10:00",
    priceLabel: "$110 a visit",
    jobs: [{ name: "Hedge visit", price: 110 }, { name: "Leaf clear", price: 80 }],
    photo: "/photos/yard.jpg",
    x: 78,
    y: 78,
    licensed: false,
    insured: true,
    languages: ["English"],
    today: false,
    area: "Just past two miles, along the river road.",
    reviews: [
      { name: "Pat", street: "River road", job: "Hedge visit", stars: 4, text: "The hedge is square. He was a little late and said so from the van." },
    ],
    slots: [
      { id: "sat-1000", label: "Saturday, 10:00", iso: "2026-12-26T10:00:00" },
      { id: "sat-1300", label: "Saturday, 1:00", iso: "2026-12-26T13:00:00" },
    ],
  },
];

export function tradeById(id: string) {
  return trades.find((t) => t.id === id);
}

export function proById(id: string) {
  return pros.find((p) => p.id === id);
}

export function tradeFromWords(raw: string): TradeId | null {
  const q = raw.toLowerCase();
  const hit = trades.find((t) => t.name.toLowerCase().includes(q) || t.words.some((w) => q.includes(w)));
  return hit?.id ?? null;
}

export function money(n: number) {
  return `$${n}`;
}
