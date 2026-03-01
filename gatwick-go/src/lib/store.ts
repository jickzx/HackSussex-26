// localStorage-based state management for Gatwick GO!

import { PlaneCard, POINTS_PER_CAPTURE, MILESTONE_INTERVAL, BoardingPassTicket, TICKET_SESSION_DURATION_MS } from "./data";
import { supabase } from "./supabaseClient";

const STORAGE_KEYS = {
  COLLECTION: "gatwick-go-collection",
  POINTS: "gatwick-go-points",
  MILESTONES: "gatwick-go-milestones",
  REDEEMED: "gatwick-go-redeemed",
  TICKET_SESSION: "gatwick-go-ticket-session",
} as const;

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// Collection
export function getCollection(): PlaneCard[] {
  return getItem<PlaneCard[]>(STORAGE_KEYS.COLLECTION, []);
}

export function addToCollection(card: PlaneCard): void {
  const collection = getCollection();
  collection.unshift(card);
  setItem(STORAGE_KEYS.COLLECTION, collection);
}

// Points
export function getPoints(): number {
  const stored = getItem<number>(STORAGE_KEYS.POINTS, 850);
  // Migrate old dev-mode value
  if (stored === 999999) {
    setItem(STORAGE_KEYS.POINTS, 850);
    return 850;
  }
  return stored;
}

export function addPoints(card: PlaneCard): number {
  const earned = POINTS_PER_CAPTURE[card.rarity];
  const current = getPoints();
  const newTotal = current + earned;
  setItem(STORAGE_KEYS.POINTS, newTotal);
  syncPointsToSupabase(newTotal);
  return newTotal;
}

export function spendPoints(amount: number): boolean {
  const current = getPoints();
  if (current < amount) return false;
  const newTotal = current - amount;
  setItem(STORAGE_KEYS.POINTS, newTotal);
  syncPointsToSupabase(newTotal);
  return true;
}

// Milestones
export function getMilestonesReached(): number {
  return getItem<number>(STORAGE_KEYS.MILESTONES, 0);
}

export function getCurrentMilestone(): number {
  const points = getPoints();
  return Math.floor(points / MILESTONE_INTERVAL) + 1;
}

export function getPointsToNextMilestone(): number {
  const points = getPoints();
  return MILESTONE_INTERVAL - (points % MILESTONE_INTERVAL);
}

export function getMilestoneProgress(): number {
  const points = getPoints();
  return (points % MILESTONE_INTERVAL) / MILESTONE_INTERVAL;
}

// Promo code generation
function generatePromoCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 10; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Redeemed rewards — maps reward ID → promo code
export function getRedeemedRewards(): Record<string, string> {
  const raw = getItem<Record<string, string> | string[]>(STORAGE_KEYS.REDEEMED, {});

  // Migrate old string[] format → Record<string, string>
  if (Array.isArray(raw)) {
    const migrated: Record<string, string> = {};
    for (const id of raw) {
      migrated[id] = generatePromoCode();
    }
    setItem(STORAGE_KEYS.REDEEMED, migrated);
    return migrated;
  }

  return raw;
}

export function redeemReward(rewardId: string, cost: number): string | null {
  // If already redeemed, return the existing code (idempotent)
  const existing = getRedeemedRewards();
  if (rewardId in existing) {
    return existing[rewardId];
  }

  const success = spendPoints(cost);
  if (!success) return null;
  const redeemed = getRedeemedRewards();
  const code = generatePromoCode();
  redeemed[rewardId] = code;
  setItem(STORAGE_KEYS.REDEEMED, redeemed);
  return code;
}

export function getRewardPromoCode(rewardId: string): string | null {
  const redeemed = getRedeemedRewards();
  return redeemed[rewardId] ?? null;
}

// Sync points to Supabase profiles table
function syncPointsToSupabase(points: number): void {
  if (typeof window === "undefined") return;
  const userId = localStorage.getItem("gatwick-go-user-id");
  if (!userId) return;
  // Fire-and-forget update
  supabase
    .from("profiles")
    .update({ points })
    .eq("id", userId)
    .then(() => {});
}

// ---------- Ticket Session (30-minute timer) ----------

export interface TicketSession {
  ticket: BoardingPassTicket;
  scannedAt: number; // epoch ms
  expiresAt: number; // epoch ms
}

export function startTicketSession(ticket: BoardingPassTicket): TicketSession {
  const now = Date.now();
  const session: TicketSession = {
    ticket,
    scannedAt: now,
    expiresAt: now + TICKET_SESSION_DURATION_MS,
  };
  setItem(STORAGE_KEYS.TICKET_SESSION, session);
  return session;
}

export function getTicketSession(): TicketSession | null {
  const session = getItem<TicketSession | null>(STORAGE_KEYS.TICKET_SESSION, null);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    clearTicketSession();
    return null;
  }
  return session;
}

export function getSessionTimeRemaining(): number {
  const session = getTicketSession();
  if (!session) return 0;
  return Math.max(0, session.expiresAt - Date.now());
}

export function clearTicketSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.TICKET_SESSION);
}

// Reset (dev helper)
export function resetAll(): void {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}
