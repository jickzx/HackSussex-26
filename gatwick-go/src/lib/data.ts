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

// Airlines database — all operate services to the UK
export const airlines: Airline[] = [
  { id: "ba", name: "British Airways", logo: "🇬🇧", color: "#2E3092", country: "United Kingdom" },
  { id: "ej", name: "easyJet", logo: "🟠", color: "#FF6600", country: "United Kingdom" },
  { id: "ryr", name: "Ryanair", logo: "🟡", color: "#073590", country: "Ireland" },
  { id: "vs", name: "Virgin Atlantic", logo: "🔴", color: "#E50000", country: "United Kingdom" },
  { id: "nk", name: "Norwegian", logo: "❄️", color: "#D81939", country: "Norway" },
  { id: "wz", name: "Wizz Air", logo: "💜", color: "#CE0E71", country: "Hungary" },
  { id: "tk", name: "Turkish Airlines", logo: "🇹🇷", color: "#E31837", country: "Turkey" },
  { id: "ek", name: "Emirates", logo: "✈️", color: "#D71A21", country: "United Arab Emirates" },
  { id: "u2", name: "easyJet Europe", logo: "🟠", color: "#FF6600", country: "Austria" },
  { id: "lg", name: "Luxair", logo: "🇱🇺", color: "#009DE0", country: "Luxembourg" },
];

// Plane types
export const planeTypes = [
  "Boeing 737-800",
  "Airbus A320neo",
  "Boeing 777-300ER",
  "Airbus A350-900",
  "Boeing 787 Dreamliner",
  "Airbus A321neo",
  "Embraer E190",
  "Boeing 747-400",
  "Airbus A380",
  "ATR 72-600",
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

export function generatePlaneCard(): PlaneCard {
  const airline = getRandomAirline();
  const rarity = getRandomRarity();
  return {
    id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    airline,
    planeType: getRandomPlaneType(),
    flightNumber: generateFlightNumber(airline),
    rarity,
    capturedAt: new Date().toISOString(),
  };
}

// Points config
export const POINTS_PER_CAPTURE: Record<PlaneCard["rarity"], number> = {
  common: 10,
  rare: 25,
  shiny: 100,
};

export const MILESTONE_INTERVAL = 100; // every 100 points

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
