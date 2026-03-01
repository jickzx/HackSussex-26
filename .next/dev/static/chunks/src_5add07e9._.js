(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/mode.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Dev/User mode helper for Gatwick GO!
// Set NEXT_PUBLIC_DEV_MODE=true in .env.local for developer mode
__turbopack_context__.s([
    "isDevMode",
    ()=>isDevMode
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
function isDevMode() {
    return ("TURBOPACK compile-time value", "true") === "true";
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AIRLINE_KEYWORDS",
    ()=>AIRLINE_KEYWORDS,
    "AIRLINE_MODELS",
    ()=>AIRLINE_MODELS,
    "ALL_PLANE_SLOTS",
    ()=>ALL_PLANE_SLOTS,
    "MILESTONE_INTERVAL",
    ()=>MILESTONE_INTERVAL,
    "MOCK_TICKETS",
    ()=>MOCK_TICKETS,
    "POINTS_PER_CAPTURE",
    ()=>POINTS_PER_CAPTURE,
    "RARITY_COLORS",
    ()=>RARITY_COLORS,
    "RARITY_LABELS",
    ()=>RARITY_LABELS,
    "TICKET_SESSION_DURATION_MS",
    ()=>TICKET_SESSION_DURATION_MS,
    "airlines",
    ()=>airlines,
    "generateFlightNumber",
    ()=>generateFlightNumber,
    "generatePlaneCard",
    ()=>generatePlaneCard,
    "getAvailableAirlines",
    ()=>getAvailableAirlines,
    "getAvailableRewards",
    ()=>getAvailableRewards,
    "getRandomAirline",
    ()=>getRandomAirline,
    "getRandomPlaneType",
    ()=>getRandomPlaneType,
    "getRandomRarity",
    ()=>getRandomRarity,
    "getTodaysShiny",
    ()=>getTodaysShiny,
    "matchAirlineFromText",
    ()=>matchAirlineFromText,
    "planeTypes",
    ()=>planeTypes,
    "rewards",
    ()=>rewards,
    "todaysFlights",
    ()=>todaysFlights,
    "validateTicket",
    ()=>validateTicket
]);
// Mock data layer for Gatwick GO!
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mode$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/mode.ts [app-client] (ecmascript)");
;
const airlines = [
    {
        id: "ba",
        name: "British Airways",
        logo: "🇬🇧",
        color: "#2E3092",
        country: "United Kingdom"
    },
    {
        id: "ej",
        name: "easyJet",
        logo: "🟠",
        color: "#FF6600",
        country: "United Kingdom"
    },
    {
        id: "ryr",
        name: "Ryanair",
        logo: "🟡",
        color: "#073590",
        country: "Ireland"
    },
    {
        id: "vs",
        name: "Virgin Atlantic",
        logo: "🔴",
        color: "#E50000",
        country: "United Kingdom"
    },
    {
        id: "nk",
        name: "Norwegian",
        logo: "❄️",
        color: "#D81939",
        country: "Norway"
    },
    {
        id: "wz",
        name: "Wizz Air",
        logo: "💜",
        color: "#CE0E71",
        country: "Hungary"
    },
    {
        id: "tk",
        name: "Turkish Airlines",
        logo: "🇹🇷",
        color: "#E31837",
        country: "Turkey"
    },
    {
        id: "ek",
        name: "Emirates",
        logo: "✈️",
        color: "#D71A21",
        country: "United Arab Emirates"
    },
    {
        id: "u2",
        name: "easyJet Europe",
        logo: "🟠",
        color: "#FF6600",
        country: "Austria"
    },
    {
        id: "lg",
        name: "Luxair",
        logo: "🇱🇺",
        color: "#009DE0",
        country: "Luxembourg"
    },
    {
        id: "tui",
        name: "TUI Airways",
        logo: "🔵",
        color: "#0054A6",
        country: "United Kingdom"
    },
    {
        id: "vlg",
        name: "Vueling",
        logo: "🟡",
        color: "#FFDD00",
        country: "Spain"
    },
    {
        id: "qr",
        name: "Qatar Airways",
        logo: "🇶🇦",
        color: "#5C0632",
        country: "Qatar"
    },
    {
        id: "nb",
        name: "Norse Atlantic Airways",
        logo: "🇳🇴",
        color: "#002D62",
        country: "Norway"
    },
    {
        id: "dl",
        name: "Delta Air Lines",
        logo: "🔺",
        color: "#003366",
        country: "United States"
    }
];
const AIRLINE_MODELS = {
    ba: [
        "A320-family",
        "A350",
        "A380",
        "B777",
        "B787",
        "B747"
    ],
    ej: [
        "A319",
        "A320",
        "A320neo",
        "A321"
    ],
    ryr: [
        "B737"
    ],
    vs: [
        "A330",
        "A350",
        "B787"
    ],
    nk: [
        "B737",
        "B787"
    ],
    wz: [
        "A320-family"
    ],
    tk: [
        "A320-family",
        "A330",
        "A350",
        "B737",
        "B777",
        "B787"
    ],
    ek: [
        "A380",
        "B777"
    ],
    u2: [
        "A319",
        "A320",
        "A320neo"
    ],
    lg: [
        "Dash 8",
        "B737"
    ],
    tui: [
        "B737",
        "B757",
        "B767",
        "B787",
        "A320-family"
    ],
    vlg: [
        "A320-family"
    ],
    qr: [
        "A350",
        "B787",
        "B777",
        "A320-family"
    ],
    nb: [
        "B787"
    ],
    dl: [
        "A220",
        "A320-family",
        "A330",
        "B737",
        "B757",
        "B767",
        "B777",
        "B787"
    ]
};
const ALL_PLANE_SLOTS = airlines.flatMap(_c = (a)=>(AIRLINE_MODELS[a.id] ?? []).map((model)=>({
            airlineId: a.id,
            planeType: model
        })));
_c1 = ALL_PLANE_SLOTS;
const planeTypes = [
    "A319",
    "A320",
    "A320neo",
    "A321",
    "A320-family",
    "A220",
    "A330",
    "A350",
    "A380",
    "B737",
    "B747",
    "B757",
    "B767",
    "B777",
    "B787",
    "Dash 8"
];
// Rarity weights
const rarityWeights = [
    {
        rarity: "common",
        weight: 70
    },
    {
        rarity: "rare",
        weight: 25
    },
    {
        rarity: "shiny",
        weight: 5
    }
];
function getRandomRarity() {
    const roll = Math.random() * 100;
    let cumulative = 0;
    for (const { rarity, weight } of rarityWeights){
        cumulative += weight;
        if (roll < cumulative) return rarity;
    }
    return "common";
}
function getRandomAirline() {
    return airlines[Math.floor(Math.random() * airlines.length)];
}
function getRandomPlaneType() {
    return planeTypes[Math.floor(Math.random() * planeTypes.length)];
}
function generateFlightNumber(airline) {
    const prefix = airline.id.toUpperCase();
    const num = Math.floor(Math.random() * 9000) + 1000;
    return `${prefix}${num}`;
}
function generatePlaneCard(detectedAirline, imageUrl) {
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
        imageUrl
    };
}
const TICKET_SESSION_DURATION_MS = 30 * 60 * 1000;
const MOCK_TICKETS = [
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-001",
        passenger: "James Smith",
        flight: "BA2764",
        gate: "A12",
        destination: "Barcelona",
        seat: "14A"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-002",
        passenger: "Emily Johnson",
        flight: "EJ4521",
        gate: "B7",
        destination: "Amsterdam",
        seat: "22C"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-003",
        passenger: "Oliver Brown",
        flight: "RYR8832",
        gate: "C3",
        destination: "Dublin",
        seat: "8F"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-004",
        passenger: "Sophia Williams",
        flight: "VS0401",
        gate: "S1",
        destination: "New York JFK",
        seat: "3A"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-005",
        passenger: "Liam Davis",
        flight: "EK0015",
        gate: "S5",
        destination: "Dubai",
        seat: "19K"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-006",
        passenger: "Amelia Wilson",
        flight: "NK1892",
        gate: "B12",
        destination: "Oslo",
        seat: "11B"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-007",
        passenger: "Noah Taylor",
        flight: "WZ6614",
        gate: "C8",
        destination: "Budapest",
        seat: "27D"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-008",
        passenger: "Isla Anderson",
        flight: "TK1990",
        gate: "A5",
        destination: "Istanbul",
        seat: "6A"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-009",
        passenger: "George Thomas",
        flight: "U28430",
        gate: "B3",
        destination: "Vienna",
        seat: "31E"
    },
    {
        type: "gatwick-go-boarding-pass",
        id: "GGO-010",
        passenger: "Charlotte Jackson",
        flight: "LG4752",
        gate: "A9",
        destination: "Luxembourg",
        seat: "5C"
    }
];
const VALID_TICKET_IDS = new Set(MOCK_TICKETS.map((t)=>t.id));
function validateTicket(code) {
    try {
        const parsed = JSON.parse(code.trim());
        if (parsed && parsed.type === "gatwick-go-boarding-pass" && VALID_TICKET_IDS.has(parsed.id)) {
            return parsed;
        }
        return null;
    } catch  {
        return null;
    }
}
function matchAirlineFromText(text) {
    const normalized = text.toLowerCase();
    // Try exact-ish matches first (longer names first to avoid partial matches)
    const sorted = [
        ...airlines
    ].sort((a, b)=>b.name.length - a.name.length);
    for (const airline of sorted){
        if (normalized.includes(airline.name.toLowerCase())) {
            return airline;
        }
    }
    // Try partial keyword matches
    const keywords = {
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
        "delta": "dl"
    };
    for (const [keyword, airlineId] of Object.entries(keywords)){
        if (normalized.includes(keyword)) {
            return airlines.find((a)=>a.id === airlineId) ?? null;
        }
    }
    return null;
}
const POINTS_PER_CAPTURE = {
    common: 10,
    rare: 25,
    shiny: 100
};
const MILESTONE_INTERVAL = 100; // every 100 points
const AIRLINE_KEYWORDS = airlines.map(_c2 = (a)=>a.name.toLowerCase());
_c3 = AIRLINE_KEYWORDS;
const RARITY_COLORS = {
    common: "#9CA3AF",
    rare: "#3B82F6",
    shiny: "#F59E0B"
};
const RARITY_LABELS = {
    common: "Common",
    rare: "Rare",
    shiny: "Shiny ✨"
};
const todaysFlights = [
    {
        flightNumber: "BA2764",
        airline: airlines[0],
        planeType: "Boeing 737-800",
        destination: "Barcelona",
        departureTime: "14:30",
        status: "on-time",
        gate: "A12"
    },
    {
        flightNumber: "EJ4521",
        airline: airlines[1],
        planeType: "Airbus A320neo",
        destination: "Amsterdam",
        departureTime: "15:00",
        status: "on-time",
        gate: "B7"
    },
    {
        flightNumber: "RYR8832",
        airline: airlines[2],
        planeType: "Boeing 737-800",
        destination: "Dublin",
        departureTime: "15:45",
        status: "delayed",
        gate: "C3"
    },
    {
        flightNumber: "VS0401",
        airline: airlines[3],
        planeType: "Airbus A350-900",
        destination: "New York JFK",
        departureTime: "16:00",
        status: "on-time",
        gate: "S1"
    },
    {
        flightNumber: "EK0015",
        airline: airlines[7],
        planeType: "Airbus A380",
        destination: "Dubai",
        departureTime: "16:30",
        status: "on-time",
        gate: "S5"
    }
];
function getTodaysShiny() {
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    const airlineIdx = dayOfYear % airlines.length;
    const planeIdx = dayOfYear * 3 % planeTypes.length; // offset so airline and plane don't lock-step
    const airline = airlines[airlineIdx];
    return {
        airline,
        planeType: planeTypes[planeIdx],
        country: airline.country
    };
}
function getAvailableAirlines() {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mode$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDevMode"])()) return airlines;
    // User mode: show 5 airlines
    return airlines.slice(0, 5);
}
function getAvailableRewards() {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mode$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDevMode"])()) return rewards;
    // User mode: show 3 cheapest rewards
    return rewards.filter((r)=>r.pointsCost <= 150);
}
const rewards = [
    {
        id: "r1",
        name: "Business Class Upgrade",
        description: "Upgrade your next flight to Business Class",
        pointsCost: 500,
        icon: "💎",
        category: "Flight"
    },
    {
        id: "r2",
        name: "Lounge Access",
        description: "Access to the Gatwick Premium Lounge",
        pointsCost: 200,
        icon: "🛋️",
        category: "Airport"
    },
    {
        id: "r3",
        name: "Priority Boarding",
        description: "Board your flight before everyone else",
        pointsCost: 100,
        icon: "⚡",
        category: "Flight"
    },
    {
        id: "r4",
        name: "Duty Free Voucher",
        description: "£20 off at any Duty Free store",
        pointsCost: 150,
        icon: "🛍️",
        category: "Shopping"
    },
    {
        id: "r5",
        name: "Free Coffee",
        description: "A free coffee at any airport café",
        pointsCost: 30,
        icon: "☕",
        category: "Food"
    },
    {
        id: "r6",
        name: "Extra Baggage",
        description: "Add an extra 10kg to your luggage allowance",
        pointsCost: 250,
        icon: "🧳",
        category: "Flight"
    }
];
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "ALL_PLANE_SLOTS$airlines.flatMap");
__turbopack_context__.k.register(_c1, "ALL_PLANE_SLOTS");
__turbopack_context__.k.register(_c2, "AIRLINE_KEYWORDS$airlines.map");
__turbopack_context__.k.register(_c3, "AIRLINE_KEYWORDS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addPoints",
    ()=>addPoints,
    "addToCollection",
    ()=>addToCollection,
    "clearTicketSession",
    ()=>clearTicketSession,
    "getCollection",
    ()=>getCollection,
    "getCurrentMilestone",
    ()=>getCurrentMilestone,
    "getMilestoneProgress",
    ()=>getMilestoneProgress,
    "getMilestonesReached",
    ()=>getMilestonesReached,
    "getPoints",
    ()=>getPoints,
    "getPointsToNextMilestone",
    ()=>getPointsToNextMilestone,
    "getRedeemedRewards",
    ()=>getRedeemedRewards,
    "getRewardPromoCode",
    ()=>getRewardPromoCode,
    "getSessionTimeRemaining",
    ()=>getSessionTimeRemaining,
    "getTicketSession",
    ()=>getTicketSession,
    "redeemReward",
    ()=>redeemReward,
    "resetAll",
    ()=>resetAll,
    "spendPoints",
    ()=>spendPoints,
    "startTicketSession",
    ()=>startTicketSession
]);
// localStorage-based state management for Gatwick GO!
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mode$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/mode.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabaseClient.ts [app-client] (ecmascript)");
;
;
;
const STORAGE_KEYS = {
    COLLECTION: "gatwick-go-collection",
    POINTS: "gatwick-go-points",
    MILESTONES: "gatwick-go-milestones",
    REDEEMED: "gatwick-go-redeemed",
    TICKET_SESSION: "gatwick-go-ticket-session"
};
function getItem(key, fallback) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const val = localStorage.getItem(key);
        return val ? JSON.parse(val) : fallback;
    } catch  {
        return fallback;
    }
}
function setItem(key, value) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.setItem(key, JSON.stringify(value));
}
function getCollection() {
    return getItem(STORAGE_KEYS.COLLECTION, []);
}
function addToCollection(card) {
    const collection = getCollection();
    collection.unshift(card);
    setItem(STORAGE_KEYS.COLLECTION, collection);
}
function getPoints() {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mode$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDevMode"])()) return 999999;
    return getItem(STORAGE_KEYS.POINTS, 0);
}
function addPoints(card) {
    const earned = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["POINTS_PER_CAPTURE"][card.rarity];
    const current = getPoints();
    const newTotal = current + earned;
    setItem(STORAGE_KEYS.POINTS, newTotal);
    syncPointsToSupabase(newTotal);
    return newTotal;
}
function spendPoints(amount) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mode$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDevMode"])()) return true; // Always succeed in dev mode
    const current = getPoints();
    if (current < amount) return false;
    const newTotal = current - amount;
    setItem(STORAGE_KEYS.POINTS, newTotal);
    syncPointsToSupabase(newTotal);
    return true;
}
function getMilestonesReached() {
    return getItem(STORAGE_KEYS.MILESTONES, 0);
}
function getCurrentMilestone() {
    const points = getPoints();
    return Math.floor(points / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MILESTONE_INTERVAL"]) + 1;
}
function getPointsToNextMilestone() {
    const points = getPoints();
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MILESTONE_INTERVAL"] - points % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MILESTONE_INTERVAL"];
}
function getMilestoneProgress() {
    const points = getPoints();
    return points % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MILESTONE_INTERVAL"] / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MILESTONE_INTERVAL"];
}
// Promo code generation
function generatePromoCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for(let i = 0; i < 10; i++){
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}
function getRedeemedRewards() {
    const raw = getItem(STORAGE_KEYS.REDEEMED, {});
    // Migrate old string[] format → Record<string, string>
    if (Array.isArray(raw)) {
        const migrated = {};
        for (const id of raw){
            migrated[id] = generatePromoCode();
        }
        setItem(STORAGE_KEYS.REDEEMED, migrated);
        return migrated;
    }
    return raw;
}
function redeemReward(rewardId, cost) {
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
function getRewardPromoCode(rewardId) {
    const redeemed = getRedeemedRewards();
    return redeemed[rewardId] ?? null;
}
// Sync points to Supabase profiles table
function syncPointsToSupabase(points) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const userId = localStorage.getItem("gatwick-go-user-id");
    if (!userId) return;
    // Fire-and-forget update
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].from("profiles").update({
        points
    }).eq("id", userId).then(()=>{});
}
function startTicketSession(ticket) {
    const now = Date.now();
    const session = {
        ticket,
        scannedAt: now,
        expiresAt: now + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TICKET_SESSION_DURATION_MS"]
    };
    setItem(STORAGE_KEYS.TICKET_SESSION, session);
    return session;
}
function getTicketSession() {
    const session = getItem(STORAGE_KEYS.TICKET_SESSION, null);
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
        clearTicketSession();
        return null;
    }
    return session;
}
function getSessionTimeRemaining() {
    const session = getTicketSession();
    if (!session) return 0;
    return Math.max(0, session.expiresAt - Date.now());
}
function clearTicketSession() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.removeItem(STORAGE_KEYS.TICKET_SESSION);
}
function resetAll() {
    Object.values(STORAGE_KEYS).forEach((key)=>localStorage.removeItem(key));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function Home() {
    _s();
    const [points, setPoints] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [pointsToNext, setPointsToNext] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(100);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [collectionCount, setCollectionCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const todaysShiny = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTodaysShiny"])();
    const { email, signOut } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            setPoints((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPoints"])());
            setPointsToNext((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPointsToNextMilestone"])());
            setProgress((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMilestoneProgress"])());
            setCollectionCount((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCollection"])().length);
        }
    }["Home.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-4 px-4 pt-4",
        children: [
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_ON"] && email && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between mb-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs text-gray-500 truncate max-w-[200px]",
                        children: email
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: signOut,
                        className: "text-xs text-gatwick-red font-medium",
                        children: "Sign out"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 36,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-2 h-8 bg-gatwick-red rounded-full"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-bold text-gatwick-dark tracking-tight",
                                children: "GATWICK GO!"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-10 h-10 rounded-full bg-gatwick-light flex items-center justify-center text-gatwick-blue font-bold text-sm border-2 border-gatwick-blue",
                            children: "✈️"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-card-bg rounded-2xl p-4 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs text-gray-500 font-medium",
                                children: "Points to next milestone"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-bold text-gatwick-blue",
                                children: pointsToNext
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full h-3 bg-gatwick-light rounded-full overflow-hidden",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-full bg-gradient-to-r from-gatwick-blue to-gatwick-red rounded-full progress-fill transition-all duration-700",
                            style: {
                                width: `${progress * 100}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mt-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-lg",
                                    children: "✈️"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-lg",
                                    children: "🏆"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gradient-to-r from-gatwick-blue to-gatwick-dark rounded-2xl p-4 shadow-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-white/70 text-xs font-medium",
                                    children: "Current Points"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-4xl font-bold text-white",
                                    children: points
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 95,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-right",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-white/70 text-xs font-medium",
                                    children: "Cards Collected"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-2xl font-bold text-white",
                                    children: collectionCount
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 99,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/camera",
                className: "block",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col items-center py-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 rounded-full bg-gatwick-blue/20 pulse-ring"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-40 h-40 rounded-full bg-gradient-to-br from-gatwick-blue to-gatwick-dark flex flex-col items-center justify-center shadow-xl border-4 border-white",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-3xl mb-1",
                                            children: "📸"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 110,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-white font-bold text-sm text-center leading-tight px-4",
                                            children: [
                                                "Enter the",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/src/app/page.tsx",
                                                    lineNumber: 113,
                                                    columnNumber: 17
                                                }, this),
                                                "world of",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/src/app/page.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 17
                                                }, this),
                                                "aircrafts"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-400 mt-3 font-medium",
                            children: "Tap to open camera"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 120,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-card-bg rounded-2xl p-4 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-lg font-bold text-gatwick-dark",
                                children: "Today's Shiny ✨"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RARITY_LABELS"].shiny
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "shiny-card rounded-xl p-4 flex items-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-16 h-16 bg-white/30 rounded-xl flex items-center justify-center text-3xl backdrop-blur-sm",
                                children: todaysShiny.airline.logo
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-bold text-white text-lg",
                                        children: todaysShiny.airline.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 141,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-white/80 text-sm",
                                        children: todaysShiny.planeType
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 144,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-white/70 text-xs mt-1",
                                        children: [
                                            "Arriving from ",
                                            todaysShiny.country
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-white/60 text-xs mt-0.5",
                                        children: "Spot this plane today for bonus points!"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(Home, "+6ZRD1tqYtLAhTB03YXw+FG+bwU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_5add07e9._.js.map