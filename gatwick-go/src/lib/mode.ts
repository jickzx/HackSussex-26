// Dev/User mode helper for Gatwick GO!
// Set NEXT_PUBLIC_DEV_MODE=true in .env.local for developer mode

export function isDevMode(): boolean {
  return process.env.NEXT_PUBLIC_DEV_MODE === "true";
}
