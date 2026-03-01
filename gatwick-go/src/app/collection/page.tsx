"use client";

import { useEffect, useState, useMemo } from "react";
import { getCollection } from "@/lib/store";
import {
  RARITY_COLORS,
  RARITY_LABELS,
  airlines,
  ALL_PLANE_SLOTS,
  AIRLINE_MODELS,
  generateFlightNumber,
} from "@/lib/data";
import type { PlaneCard, PlaneSlot } from "@/lib/data";

type RarityFilter = "all" | "common" | "rare" | "shiny";
type SortMode = "airline" | "alpha" | "collected";

function slotKey(airlineId: string, planeType: string) {
  return `${airlineId}::${planeType}`;
}

export default function CollectionPage() {
  const [collection, setCollection] = useState<PlaneCard[]>([]);
  const [filter, setFilter] = useState<RarityFilter>("all");
  const [sort, setSort] = useState<SortMode>("airline");

  useEffect(() => {
    let cards = getCollection();

    // Filter out orphaned cards whose planeType doesn't match any AIRLINE_MODELS slot
    const validSlotKeys = new Set(
      ALL_PLANE_SLOTS.map((s) => slotKey(s.airlineId, s.planeType))
    );
    cards = cards.filter((c) =>
      validSlotKeys.has(slotKey(c.airline.id, c.planeType))
    );

    // If collection is empty, seed with demo cards: 1 common + 1 rare + 1 shiny per airline
    if (cards.length === 0) {
      const rarities: PlaneCard["rarity"][] = ["common", "rare", "shiny"];
      const seeded: PlaneCard[] = [];
      for (const airline of airlines) {
        const models = AIRLINE_MODELS[airline.id] ?? [];
        for (let r = 0; r < rarities.length; r++) {
          const model = models[r % models.length];
          seeded.push({
            id: `seed-${airline.id}-${rarities[r]}`,
            airline,
            planeType: model,
            flightNumber: generateFlightNumber(airline),
            rarity: rarities[r],
            capturedAt: new Date().toISOString(),
          });
        }
      }
      // Persist seeded cards
      if (typeof window !== "undefined") {
        localStorage.setItem("gatwick-go-collection", JSON.stringify(seeded));
      }
      cards = seeded;
    } else {
      // Persist the filtered (cleaned) list back
      if (typeof window !== "undefined") {
        localStorage.setItem("gatwick-go-collection", JSON.stringify(cards));
      }
    }

    setCollection(cards);
  }, []);

  // Index collection by slot key → array of captures (may have duplicates)
  const collectedMap = useMemo(() => {
    const map = new Map<string, PlaneCard[]>();
    for (const card of collection) {
      const key = slotKey(card.airline.id, card.planeType);
      const arr = map.get(key) ?? [];
      arr.push(card);
      map.set(key, arr);
    }
    return map;
  }, [collection]);

  // Stats
  const stats = {
    total: collection.length,
    uniqueCollected: new Set(
      collection.map((c) => slotKey(c.airline.id, c.planeType))
    ).size,
    totalSlots: ALL_PLANE_SLOTS.length,
    common: collection.filter((c) => c.rarity === "common").length,
    rare: collection.filter((c) => c.rarity === "rare").length,
    shiny: collection.filter((c) => c.rarity === "shiny").length,
  };

  // Build renderable items based on sort mode
  type CardItem =
    | { type: "slot"; slot: PlaneSlot; cards: PlaneCard[] } // collected slot (first card replaces black slot)
    | { type: "uncollected"; slot: PlaneSlot } // blacked-out
    | { type: "duplicate"; card: PlaneCard } // extra captures
    | { type: "section"; label: string }; // section header (airline grouping)

  const items = useMemo(() => {
    const result: CardItem[] = [];

    // When a rarity filter is active, only show captured cards of that rarity (no uncollected)
    if (filter !== "all") {
      const filteredCards = collection.filter((c) => c.rarity === filter);
      // Sort alphabetically by airline then model
      filteredCards.sort((a, b) => {
        const cmp = a.airline.name.localeCompare(b.airline.name);
        return cmp !== 0 ? cmp : a.planeType.localeCompare(b.planeType);
      });
      for (const card of filteredCards) {
        result.push({
          type: "slot",
          slot: { airlineId: card.airline.id, planeType: card.planeType },
          cards: [card],
        });
      }
      return result;
    }

    // "All" filter — show full Pokédex grid
    if (sort === "airline") {
      // Grouped by airline with section headers
      for (const airline of airlines) {
        const airlineSlots = ALL_PLANE_SLOTS.filter(
          (s) => s.airlineId === airline.id
        );
        if (airlineSlots.length === 0) continue;
        result.push({ type: "section", label: airline.name });

        for (const slot of airlineSlots) {
          const key = slotKey(slot.airlineId, slot.planeType);
          const cards = collectedMap.get(key);
          if (cards && cards.length > 0) {
            result.push({ type: "slot", slot, cards });
            // Duplicate captures beyond the first
            for (let i = 1; i < cards.length; i++) {
              result.push({ type: "duplicate", card: cards[i] });
            }
          } else {
            result.push({ type: "uncollected", slot });
          }
        }
      }
    } else if (sort === "alpha") {
      // Flat grid sorted A-Z by airline name, then model
      const sorted = [...ALL_PLANE_SLOTS].sort((a, b) => {
        const aName = airlines.find((al) => al.id === a.airlineId)?.name ?? "";
        const bName = airlines.find((al) => al.id === b.airlineId)?.name ?? "";
        const cmp = aName.localeCompare(bName);
        return cmp !== 0 ? cmp : a.planeType.localeCompare(b.planeType);
      });
      for (const slot of sorted) {
        const key = slotKey(slot.airlineId, slot.planeType);
        const cards = collectedMap.get(key);
        if (cards && cards.length > 0) {
          result.push({ type: "slot", slot, cards });
          for (let i = 1; i < cards.length; i++) {
            result.push({ type: "duplicate", card: cards[i] });
          }
        } else {
          result.push({ type: "uncollected", slot });
        }
      }
    } else {
      // Collected first, uncollected at bottom
      const collectedSlots: CardItem[] = [];
      const uncollectedSlots: CardItem[] = [];
      for (const slot of ALL_PLANE_SLOTS) {
        const key = slotKey(slot.airlineId, slot.planeType);
        const cards = collectedMap.get(key);
        if (cards && cards.length > 0) {
          collectedSlots.push({ type: "slot", slot, cards });
          for (let i = 1; i < cards.length; i++) {
            collectedSlots.push({ type: "duplicate", card: cards[i] });
          }
        } else {
          uncollectedSlots.push({ type: "uncollected", slot });
        }
      }
      result.push(...collectedSlots, ...uncollectedSlots);
    }

    return result;
  }, [collection, collectedMap, filter, sort]);

  function renderCard(card: PlaneCard) {
    const rarityClass =
      card.rarity === "shiny"
        ? "card-shiny"
        : card.rarity === "rare"
        ? "card-rare"
        : "card-common";

    return (
      <div
        className={`rounded-2xl overflow-hidden relative ${rarityClass}`}
        style={{ minHeight: 130 }}
      >
        {/* Card body */}
        <div className="p-3 relative flex flex-col h-full">
          {/* Rarity badge */}
          <span
            className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
            style={{ backgroundColor: RARITY_COLORS[card.rarity] }}
          >
            {RARITY_LABELS[card.rarity]}
          </span>

          {/* Plane model */}
          <p className="font-bold text-base leading-tight text-white mt-5">
            {card.planeType}
          </p>
          <div className="flex items-center justify-between mt-1">
            <span className="text-[10px] font-mono text-white/60">
              {card.flightNumber}
            </span>
            <span className="text-[10px] text-white/60">
              {new Date(card.capturedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
              })}
            </span>
          </div>

          {/* Airline logo image */}
          <div className="mt-2 flex items-center">
            <img
              src={card.airline.logo}
              alt={card.airline.name}
              className="h-5 max-w-[90px] object-contain brightness-0 invert opacity-70"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 pt-4 pb-28">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gatwick-dark">Collection</h1>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>
            {stats.uniqueCollected} / {stats.totalSlots} discovered
          </span>
        </div>
      </header>

      {/* Stats Row */}
      <div className="flex gap-2">
        <div className="flex-1 bg-gray-100 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-gray-600">{stats.common}</p>
          <p className="text-[10px] text-gray-400 font-medium">Common</p>
        </div>
        <div className="flex-1 bg-blue-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-blue-500">{stats.rare}</p>
          <p className="text-[10px] text-blue-400 font-medium">Rare</p>
        </div>
        <div className="flex-1 bg-amber-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-amber-500">{stats.shiny}</p>
          <p className="text-[10px] text-amber-400 font-medium">Shiny</p>
        </div>
      </div>

      {/* Filter tabs + Sort dropdown row */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5 flex-1 overflow-x-auto no-scrollbar">
          {(["all", "common", "rare", "shiny"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                filter === f
                  ? "bg-gatwick-blue text-white"
                  : "bg-white text-gray-500 border border-gray-200"
              }`}
            >
              {f === "all" ? "All" : RARITY_LABELS[f]}
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortMode)}
          className="text-xs bg-white border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 outline-none"
        >
          <option value="airline">By Airline</option>
          <option value="alpha">A — Z</option>
          <option value="collected">Collected ↑</option>
        </select>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 gap-3 pb-4">
        {items.map((item, idx) => {
          if (item.type === "section") {
            return (
              <div
                key={`section-${idx}`}
                className="col-span-2 pt-3 pb-1 flex items-center gap-2"
              >
                <h2 className="text-sm font-bold text-gatwick-dark">
                  {item.label}
                </h2>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
            );
          }

          if (item.type === "uncollected") {
            return (
              <div
                key={`uncollected-${item.slot.airlineId}-${item.slot.planeType}-${idx}`}
                className="rounded-2xl card-uncollected flex items-center justify-center"
                style={{ minHeight: 130 }}
              >
                <span className="text-3xl text-white/10 select-none">?</span>
              </div>
            );
          }

          if (item.type === "duplicate") {
            return (
              <div key={`dup-${item.card.id}`}>{renderCard(item.card)}</div>
            );
          }

          // type === "slot" — collected
          const primaryCard = item.cards[0];
          return (
            <div key={`slot-${primaryCard.id}`}>
              {renderCard(primaryCard)}
            </div>
          );
        })}
      </div>

      {/* Empty state (only when literally nothing to show) */}
      {items.length === 0 && filter !== "all" && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <span className="text-5xl mb-4">✈️</span>
          <p className="text-gray-500 font-medium">
            No {filter} planes yet!
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Head to the camera to start spotting
          </p>
        </div>
      )}
    </div>
  );
}
