export interface FishingKnowledge {
    species: Record<string, {
        habitats: string[];
        bestBaits: string[];
        strategies: string[];
        regulations: string;
    }>;
    generalTips: string[];
}

export const FISHING_KNOWLEDGE: FishingKnowledge = {
    species: {
        'Redfish': {
            habitats: ['Shallow flats', 'Mangroves', 'Artifical reefs'],
            bestBaits: ['Gold spoons', 'Live shrimp', 'Soft plastic jigs'],
            strategies: ['Sight casting in shallow water', 'Slow retrieve near structure'],
            regulations: 'Limit is 3 fish per person, 20-28 inches in Texas.'
        },
        'Snapper': {
            habitats: ['Deep reefs', 'Shipwrecks', 'Oil platforms'],
            bestBaits: ['Squid', 'Cigar minnows', 'Vertical jigs'],
            strategies: ['Bottom fishing with heavy weights', 'Drifting over structure'],
            regulations: 'Size and bag limits vary by season. Generally 16-inch minimum in Federal waters.'
        },
        'Mahi-Mahi': {
            habitats: ['Open ocean', 'Floating debris', 'Weed lines'],
            bestBaits: ['Ballyhoo', 'Brightly colored trolling lures', 'Live bait'],
            strategies: ['Trolling high speed near weed lines', 'Casting near floating objects'],
            regulations: 'Varies by state, often 10-20 inch minimum.'
        },
        'Tuna': {
            habitats: ['Deep open ocean', 'Temperature breaks', 'Bird schools'],
            bestBaits: ['Topwater poppers', 'Chunked sardines', 'Deep diving lures'],
            strategies: ['Chumming behind the boat', 'Casting into boiling schools'],
            regulations: 'Strict federal permits required for Bluefin. Yellowfin limits vary.'
        }
    },
    generalTips: [
        "Always check the tide charts; fish are more active during moving water.",
        "Watch for bird activity; diving birds often indicate baitfish being chased by predators.",
        "If the surface is calm, try topwater lures for explosive strikes.",
        "When the barometric pressure is falling, fish often bite more aggressively before a front.",
        "Keep your hooks sharp - if it doesn't stick in your fingernail, it's not sharp enough."
    ]
};
