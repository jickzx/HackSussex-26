// localStorage-based state management for Gatwick GO!

import { PlaneCard, POINTS_PER_CAPTURE, MILESTONE_INTERVAL } from "./data";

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
  return getItem<number>(STORAGE_KEYS.POINTS, 0);
}

export function addPoints(card: PlaneCard): number {
  const earned = POINTS_PER_CAPTURE[card.rarity];
  const current = getPoints();
  const newTotal = current + earned;
  setItem(STORAGE_KEYS.POINTS, newTotal);
  return newTotal;
}

export function spendPoints(amount: number): boolean {
  const current = getPoints();
  if (current < amount) return false;
  setItem(STORAGE_KEYS.POINTS, current - amount);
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

// Redeemed rewards
export function getRedeemedRewards(): string[] {
  return getItem<string[]>(STORAGE_KEYS.REDEEMED, []);
}

export function redeemReward(rewardId: string, cost: number): boolean {
  const success = spendPoints(cost);
  if (!success) return false;
  const redeemed = getRedeemedRewards();
  redeemed.push(rewardId);
  setItem(STORAGE_KEYS.REDEEMED, redeemed);
  return true;
}

// Reset (dev helper)
export function resetAll(): void {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}
