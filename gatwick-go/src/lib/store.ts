// localStorage-based state management for Gatwick GO!

import { PlaneCard, POINTS_PER_CAPTURE, MILESTONE_INTERVAL } from "./data";
import { isDevMode } from "./mode";
import { supabase } from "./supabaseClient";

const STORAGE_KEYS = {
  COLLECTION: "gatwick-go-collection",
  POINTS: "gatwick-go-points",
  MILESTONES: "gatwick-go-milestones",
  REDEEMED: "gatwick-go-redeemed",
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
  if (isDevMode()) return 999999;
  return getItem<number>(STORAGE_KEYS.POINTS, 0);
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
  if (isDevMode()) return true; // Always succeed in dev mode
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

// Reset (dev helper)
export function resetAll(): void {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}
