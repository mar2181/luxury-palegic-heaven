export interface FishingKnowledge {
    species: Record<string, {
        habitats: string[];
        bestBaits: string[];
        strategies: string[];
        regulations: string;
        biometrics: { a: number; b: number }; // W = a * L^b
    }>;
    weatherStrategies: Record<string, string>;
    generalTips: string[];
}

export const FISHING_KNOWLEDGE: FishingKnowledge = {
    species: {
        'Redfish': {
            habitats: ['Shallow flats', 'Mangroves', 'Artifical reefs', 'Grass lines'],
            bestBaits: ['Gold spoons', 'Live shrimp', 'Soft plastic jigs', 'Cut mullet'],
            strategies: ['Sight casting in shallow water', 'Slow retrieve near structure', 'Popping corks in the grass'],
            regulations: 'Limit is 3 fish per person, 20-28 inches in Texas.',
            biometrics: { a: 0.000045, b: 2.95 }
        },
        'Snapper': {
            habitats: ['Deep reefs', 'Shipwrecks', 'Oil platforms', 'Ledges'],
            bestBaits: ['Squid', 'Cigar minnows', 'Vertical jigs', 'Pinfish'],
            strategies: ['Bottom fishing with heavy weights', 'Drifting over structure', 'Chumming the surface'],
            regulations: 'Size/bag limits vary by season. Generally 16-inch minimum in Federal waters for Red Snapper.',
            biometrics: { a: 0.00004, b: 2.98 }
        },
        'Mahi-Mahi': {
            habitats: ['Open ocean', 'Floating debris', 'Weed lines', 'Current rips'],
            bestBaits: ['Ballyhoo', 'Brightly colored trolling lures', 'Live bait', 'Bucktail jigs'],
            strategies: ['Trolling 7-9 knots near sargassum', 'Casting near floating objects', 'Keeping one fish in the water to hold the school'],
            regulations: 'Varies by state, often 20-inch minimum fork length.',
            biometrics: { a: 0.000028, b: 3.02 }
        },
        'Tuna': {
            habitats: ['Deep open ocean', 'Temperature breaks', 'Bird schools', 'Canyons'],
            bestBaits: ['Topwater poppers', 'Chunked sardines', 'Deep diving lures', 'Cedar plugs'],
            strategies: ['Chumming behind the boat', 'Casting into boiling schools', 'Trolling deep diving lures near breaks'],
            regulations: 'Strict federal permits required. Yellowfin minimum 27-inch curved fork length.',
            biometrics: { a: 0.000022, b: 3.05 }
        },
        'Wahoo': {
            habitats: ['Deep water', 'Structure changes', 'Current edges'],
            bestBaits: ['High-speed lures', 'Large ballyhoo', 'Deep diving plugs'],
            strategies: ['Trolling at 15-20 knots', 'Staggering lines at different depths'],
            regulations: 'Check local state limits; often 2 fish per person.',
            biometrics: { a: 0.000015, b: 3.12 }
        }
    },
    weatherStrategies: {
        'highPressure': "Pressure is high and stable. Fish should be active throughout the column. Aggressive presentations like topwaters will work well.",
        'fallingPressure': "Pressure is falling. The bite will likely intensify as a storm approaches. Use faster retrieves and larger baits.",
        'lowPressure': "Pressure is low. Fish may go deep or into heavy cover. Use slow, subtle presentations like weighted soft plastics.",
        'windy': "Choppy water adds oxygen but makes sight casting hard. Use noisier baits like rattle rigs or popping corks."
    },
    generalTips: [
        "Always check the tide charts; fish are more active during moving water.",
        "Watch for bird activity; diving birds often indicate baitfish being chased by predators.",
        "If the surface is calm, try topwater lures for explosive strikes.",
        "When the barometric pressure is falling, fish often bite more aggressively before a front.",
        "Keep your hooks sharp - if it doesn't stick in your fingernail, it's not sharp enough."
    ]
};
