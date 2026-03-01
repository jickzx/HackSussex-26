// Mock data layer for Gatwick GO!

import { isDevMode } from "./mode";

export interface Airline {
  id: string;
  name: string;
  logo: string; // emoji for now
  color: string;
  country: string;
}

export interface PlaneCard {
  id: string;
  airline: Airline;
  planeType: string;
  flightNumber: string;
  rarity: "common" | "rare" | "shiny";
  capturedAt: string; // ISO date
  imageUrl?: string;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  icon: string;
  category: string;
}

export interface FlightInfo {
  flightNumber: string;
  airline: Airline;
  planeType: string;
  destination: string;
  departureTime: string;
  status: "on-time" | "delayed" | "cancelled";
  gate: string;
}

// Airlines database — all operate services to/from Gatwick
export const airlines: Airline[] = [
  { id: "ba", name: "British Airways", logo: "/airlines/ba.png", color: "#2E3092", country: "United Kingdom" },
  { id: "ej", name: "easyJet", logo: "/airlines/ej.jpeg", color: "#FF6600", country: "United Kingdom" },
  { id: "ryr", name: "Ryanair", logo: "/airlines/ryr.webp", color: "#073590", country: "Ireland" },
  { id: "vs", name: "Virgin Atlantic", logo: "/airlines/vs.png", color: "#E50000", country: "United Kingdom" },
  { id: "nk", name: "Norwegian", logo: "/airlines/nk.png", color: "#D81939", country: "Norway" },
  { id: "wz", name: "Wizz Air", logo: "/airlines/wz.png", color: "#CE0E71", country: "Hungary" },
  { id: "tk", name: "Turkish Airlines", logo: "/airlines/tk.png", color: "#E31837", country: "Turkey" },
  { id: "ek", name: "Emirates", logo: "/airlines/ek.png", color: "#D71A21", country: "United Arab Emirates" },
  { id: "u2", name: "easyJet Europe", logo: "/airlines/u2.jpeg", color: "#FF6600", country: "Austria" },
  { id: "lg", name: "Luxair", logo: "/airlines/lg.png", color: "#009DE0", country: "Luxembourg" },
  { id: "tui", name: "TUI Airways", logo: "/airlines/tui.png", color: "#0054A6", country: "United Kingdom" },
  { id: "vlg", name: "Vueling", logo: "/airlines/vlg.png", color: "#FFDD00", country: "Spain" },
  { id: "qr", name: "Qatar Airways", logo: "/airlines/qr.webp", color: "#5C0632", country: "Qatar" },
  { id: "nb", name: "Norse Atlantic Airways", logo: "/airlines/nb.png", color: "#002D62", country: "Norway" },
  { id: "dl", name: "Delta Air Lines", logo: "/airlines/dl.png", color: "#003366", country: "United States" },
];

// Airline ➜ plane models mapping (every collectible slot)
export const AIRLINE_MODELS: Record<string, string[]> = {
  ba:  ["A320-family", "A350", "A380", "B777", "B787", "B747"],
  ej:  ["A319", "A320", "A320neo", "A321"],
  ryr: ["B737"],
  vs:  ["A330", "A350", "B787"],
  nk:  ["B737", "B787"],
  wz:  ["A320-family"],
  tk:  ["A320-family", "A330", "A350", "B737", "B777", "B787"],
  ek:  ["A380", "B777"],
  u2:  ["A319", "A320", "A320neo"],
  lg:  ["Dash 8", "B737"],
  tui: ["B737", "B757", "B767", "B787", "A320-family"],
  vlg: ["A320-family"],
  qr:  ["A350", "B787", "B777", "A320-family"],
  nb:  ["B787"],
  dl:  ["A220", "A320-family", "A330", "B737", "B757", "B767", "B777", "B787"],
};

// Derived: every airline+model slot that can be collected
export interface PlaneSlot {
  airlineId: string;
  planeType: string;
}

export const ALL_PLANE_SLOTS: PlaneSlot[] = airlines.flatMap((a) =>
  (AIRLINE_MODELS[a.id] ?? []).map((model) => ({ airlineId: a.id, planeType: model }))
);

// Legacy flat list kept for backwards compat (home page "today's shiny" etc.)
export const planeTypes = [
  "A319", "A320", "A320neo", "A321", "A320-family",
  "A220", "A330", "A350", "A380",
  "B737", "B747", "B757", "B767", "B777", "B787",
  "Dash 8",
];

// Rarity weights
const rarityWeights: { rarity: PlaneCard["rarity"]; weight: number }[] = [
  { rarity: "common", weight: 70 },
  { rarity: "rare", weight: 25 },
  { rarity: "shiny", weight: 5 },
];

export function getRandomRarity(): PlaneCard["rarity"] {
  const roll = Math.random() * 100;
  let cumulative = 0;
  for (const { rarity, weight } of rarityWeights) {
    cumulative += weight;
    if (roll < cumulative) return rarity;
  }
  return "common";
}

export function getRandomAirline(): Airline {
  return airlines[Math.floor(Math.random() * airlines.length)];
}

export function getRandomPlaneType(): string {
  return planeTypes[Math.floor(Math.random() * planeTypes.length)];
}

export function generateFlightNumber(airline: Airline): string {
  const prefix = airline.id.toUpperCase();
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}${num}`;
}

export function generatePlaneCard(detectedAirline?: Airline, imageUrl?: string): PlaneCard {
  const airline = detectedAirline ?? getRandomAirline();
  const rarity = getRandomRarity();
  // Pick a model from the airline's specific model list
  const models = AIRLINE_MODELS[airline.id] ?? planeTypes;
  const planeType = models[Math.floor(Math.random() * models.length)];
  return {
    id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    airline,
    planeType,
    flightNumber: generateFlightNumber(airline),
    rarity,
    capturedAt: new Date().toISOString(),
    imageUrl,
  };
}

// Ticket session duration in milliseconds (30 minutes)
export const TICKET_SESSION_DURATION_MS = 30 * 60 * 1000;

// Mock boarding pass tickets — each QR encodes a JSON string
export interface BoardingPassTicket {
  type: "gatwick-go-boarding-pass";
  id: string;
  passenger: string;
  flight: string;
  gate: string;
  destination: string;
  seat: string;
}

export const MOCK_TICKETS: BoardingPassTicket[] = [
  { type: "gatwick-go-boarding-pass", id: "GGO-001", passenger: "James Smith", flight: "BA2764", gate: "A12", destination: "Barcelona", seat: "14A" },
  { type: "gatwick-go-boarding-pass", id: "GGO-002", passenger: "Emily Johnson", flight: "EJ4521", gate: "B7", destination: "Amsterdam", seat: "22C" },
  { type: "gatwick-go-boarding-pass", id: "GGO-003", passenger: "Oliver Brown", flight: "RYR8832", gate: "C3", destination: "Dublin", seat: "8F" },
  { type: "gatwick-go-boarding-pass", id: "GGO-004", passenger: "Sophia Williams", flight: "VS0401", gate: "S1", destination: "New York JFK", seat: "3A" },
  { type: "gatwick-go-boarding-pass", id: "GGO-005", passenger: "Liam Davis", flight: "EK0015", gate: "S5", destination: "Dubai", seat: "19K" },
  { type: "gatwick-go-boarding-pass", id: "GGO-006", passenger: "Amelia Wilson", flight: "NK1892", gate: "B12", destination: "Oslo", seat: "11B" },
  { type: "gatwick-go-boarding-pass", id: "GGO-007", passenger: "Noah Taylor", flight: "WZ6614", gate: "C8", destination: "Budapest", seat: "27D" },
  { type: "gatwick-go-boarding-pass", id: "GGO-008", passenger: "Isla Anderson", flight: "TK1990", gate: "A5", destination: "Istanbul", seat: "6A" },
  { type: "gatwick-go-boarding-pass", id: "GGO-009", passenger: "George Thomas", flight: "U28430", gate: "B3", destination: "Vienna", seat: "31E" },
  { type: "gatwick-go-boarding-pass", id: "GGO-010", passenger: "Charlotte Jackson", flight: "LG4752", gate: "A9", destination: "Luxembourg", seat: "5C" },
];

const VALID_TICKET_IDS = new Set(MOCK_TICKETS.map(t => t.id));

/**
 * Validate a scanned QR code string.
 * Returns the parsed ticket if valid, null otherwise.
 */
export function validateTicket(code: string): BoardingPassTicket | null {
  try {
    const parsed = JSON.parse(code.trim());
    if (
      parsed &&
      parsed.type === "gatwick-go-boarding-pass" &&
      VALID_TICKET_IDS.has(parsed.id)
    ) {
      return parsed as BoardingPassTicket;
    }
    return null;
  } catch {
    return null;
  }
}

// Attempt to match OCR text against known airline names
export function matchAirlineFromText(text: string): Airline | null {
  const normalized = text.toLowerCase();
  // Try exact-ish matches first (longer names first to avoid partial matches)
  const sorted = [...airlines].sort((a, b) => b.name.length - a.name.length);
  for (const airline of sorted) {
    if (normalized.includes(airline.name.toLowerCase())) {
      return airline;
    }
  }
  // Try partial keyword matches
  const keywords: Record<string, string> = {
    "british": "ba",
    "easyjet": "ej",
    "ryanair": "ryr",
    "virgin": "vs",
    "norwegian": "nk",
    "wizz": "wz",
    "turkish": "tk",
    "emirates": "ek",
    "luxair": "lg",
    "tui": "tui",
    "vueling": "vlg",
    "qatar": "qr",
    "norse": "nb",
    "delta": "dl",
  };
  for (const [keyword, airlineId] of Object.entries(keywords)) {
    if (normalized.includes(keyword)) {
      return airlines.find(a => a.id === airlineId) ?? null;
    }
  }
  return null;
}

// Points config
export const POINTS_PER_CAPTURE: Record<PlaneCard["rarity"], number> = {
  common: 10,
  rare: 25,
  shiny: 100,
};

export const MILESTONE_INTERVAL = 100; // every 100 points

// Airline name keywords for additional OCR matching flexibility
export const AIRLINE_KEYWORDS = airlines.map(a => a.name.toLowerCase());

// Rarity display info
export const RARITY_COLORS: Record<PlaneCard["rarity"], string> = {
  common: "#9CA3AF",
  rare: "#3B82F6",
  shiny: "#F59E0B",
};

export const RARITY_LABELS: Record<PlaneCard["rarity"], string> = {
  common: "Common",
  rare: "Rare",
  shiny: "Shiny ✨",
};

// Mock flights for today
export const todaysFlights: FlightInfo[] = [
  {
    flightNumber: "BA2764",
    airline: airlines[0],
    planeType: "Boeing 737-800",
    destination: "Barcelona",
    departureTime: "14:30",
    status: "on-time",
    gate: "A12",
  },
  {
    flightNumber: "EJ4521",
    airline: airlines[1],
    planeType: "Airbus A320neo",
    destination: "Amsterdam",
    departureTime: "15:00",
    status: "on-time",
    gate: "B7",
  },
  {
    flightNumber: "RYR8832",
    airline: airlines[2],
    planeType: "Boeing 737-800",
    destination: "Dublin",
    departureTime: "15:45",
    status: "delayed",
    gate: "C3",
  },
  {
    flightNumber: "VS0401",
    airline: airlines[3],
    planeType: "Airbus A350-900",
    destination: "New York JFK",
    departureTime: "16:00",
    status: "on-time",
    gate: "S1",
  },
  {
    flightNumber: "EK0015",
    airline: airlines[7],
    planeType: "Airbus A380",
    destination: "Dubai",
    departureTime: "16:30",
    status: "on-time",
    gate: "S5",
  },
];

// Today's shiny (featured card that rotates daily)
export function getTodaysShiny(): { airline: Airline; planeType: string; country: string } {
  const today = new Date();
  const dayOfYear =
    Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        86400000
    );
  const airlineIdx = dayOfYear % airlines.length;
  const planeIdx = (dayOfYear * 3) % planeTypes.length; // offset so airline and plane don't lock-step
  const airline = airlines[airlineIdx];
  return {
    airline,
    planeType: planeTypes[planeIdx],
    country: airline.country,
  };
}

// Filtered data getters for dev/user mode
export function getAvailableAirlines(): Airline[] {
  if (isDevMode()) return airlines;
  // User mode: show 5 airlines
  return airlines.slice(0, 5);
}

export function getAvailableRewards(): Reward[] {
  if (isDevMode()) return rewards;
  // User mode: show 3 cheapest rewards
  return rewards.filter((r) => r.pointsCost <= 150);
}

// Rewards
export const rewards: Reward[] = [
  {
    id: "r1",
    name: "Business Class Upgrade",
    description: "Upgrade your next flight to Business Class",
    pointsCost: 500,
    icon: "💎",
    category: "Flight",
  },
  {
    id: "r2",
    name: "Lounge Access",
    description: "Access to the Gatwick Premium Lounge",
    pointsCost: 200,
    icon: "🛋️",
    category: "Airport",
  },
  {
    id: "r3",
    name: "Priority Boarding",
    description: "Board your flight before everyone else",
    pointsCost: 100,
    icon: "⚡",
    category: "Flight",
  },
  {
    id: "r4",
    name: "Duty Free Voucher",
    description: "£20 off at any Duty Free store",
    pointsCost: 150,
    icon: "🛍️",
    category: "Shopping",
  },
  {
    id: "r5",
    name: "Free Coffee",
    description: "A free coffee at any airport café",
    pointsCost: 30,
    icon: "☕",
    category: "Food",
  },
  {
    id: "r6",
    name: "Extra Baggage",
    description: "Add an extra 10kg to your luggage allowance",
    pointsCost: 250,
    icon: "🧳",
    category: "Flight",
  },
];
