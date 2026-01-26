import type { Spot } from '../lib/db';

export const GLOBAL_ELITE_SPOTS: Partial<Spot>[] = [
    // MEXICO
    {
        name: 'Cabo San Lucas - Marlin Capital',
        location: { lat: 22.8906, lng: -109.9167 },
        type: 'ocean',
        access: 'boat',
        rating: 5,
        photos: ['https://svgsbaahxiaeljmfykzp.supabase.co/storage/v1/object/public/reef-images/S9ijem8SjUrvvvmBxyUEV_b6527b7c19194d7d8b9aea978a6a750e.jpg'],
        notes: 'World-renowned for Black & Blue Marlin. Year-round deep sea action.',
        species: ['Marlin', 'Yellowfin Tuna', 'Dorado', 'Wahoo'],
        isFavorite: true,
        createdAt: Date.now()
    },
    {
        name: 'Cancun Deep Wrecks',
        location: { lat: 21.1619, lng: -86.8515 },
        type: 'ocean',
        access: 'boat',
        rating: 4.8,
        photos: [],
        notes: 'Access to Ultrafreeze and C58 wrecks. Premier Caribbean sportfishing.',
        species: ['Sailfish', 'Mahi-Mahi', 'Barracuda', 'Kingfish'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: 'Lake El Salto - Trophy Bass',
        location: { lat: 23.7500, lng: -106.3000 },
        type: 'lake',
        access: 'boat',
        rating: 5,
        photos: [],
        notes: 'The undisputed #1 Largemouth Bass lake in the world.',
        species: ['Largemouth Bass'],
        isFavorite: true,
        createdAt: Date.now()
    },
    {
        name: 'Cozumel Drop-off',
        location: { lat: 20.4230, lng: -86.9221 },
        type: 'ocean',
        access: 'boat',
        rating: 4.7,
        photos: [],
        notes: 'Technical fishing along the deep shelf. Great for trolling.',
        species: ['Tuna', 'White Marlin', 'Sailfish'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: 'Puerto Vallarta - El Banco',
        location: { lat: 20.6535, lng: -105.2253 },
        type: 'ocean',
        access: 'boat',
        rating: 4.9,
        photos: [],
        notes: 'Legendary offshore bank. Home to cow-grade Yellowfin Tuna.',
        species: ['Yellowfin Tuna', 'Black Marlin', 'Cubera Snapper'],
        isFavorite: false,
        createdAt: Date.now()
    },

    // USA
    {
        name: 'Key West - The Flats',
        location: { lat: 24.5551, lng: -81.7824 },
        type: 'ocean',
        access: 'both',
        rating: 5,
        photos: ['/assets/images/spot_luxury_coastline_1769427278413.png'],
        notes: 'World-class flats fishing for the Grand Slam (Permit, Bonefish, Tarpon).',
        species: ['Tarpon', 'Bonefish', 'Permit', 'Snook'],
        isFavorite: true,
        createdAt: Date.now()
    },
    {
        name: 'Kona Coast - Big Island',
        location: { lat: 19.6406, lng: -155.9953 },
        type: 'ocean',
        access: 'boat',
        rating: 5,
        photos: [],
        notes: 'Deep water starts just offshore. Massive Blue Marlin territory.',
        species: ['Blue Marlin', 'Ahi (Tuna)', 'Ono', 'Mahimahi'],
        isFavorite: true,
        createdAt: Date.now()
    },
    {
        name: 'Chesapeake Bay Bridge-Tunnel',
        location: { lat: 38.5600, lng: -76.2800 },
        type: 'ocean',
        access: 'boat',
        rating: 4.6,
        photos: [],
        notes: 'The premier destination for trophy Striped Bass (Rockfish).',
        species: ['Striped Bass', 'Bluefish', 'Drum'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: 'Bighorn River - Fort Smith',
        location: { lat: 45.3344, lng: -107.9358 },
        type: 'river',
        access: 'both',
        rating: 4.9,
        photos: [],
        notes: 'One of the best tailwater trout fisheries in the United States.',
        species: ['Brown Trout', 'Rainbow Trout'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: 'Thousand Islands - St. Lawrence',
        location: { lat: 44.2381, lng: -76.0522 },
        type: 'river',
        access: 'boat',
        rating: 4.7,
        photos: [],
        notes: 'Elite Smallmouth Bass and Muskie territory.',
        species: ['Smallmouth Bass', 'Muskellunge', 'Northern Pike'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: 'Martha\'s Vineyard Surf',
        location: { lat: 41.3907, lng: -70.5159 },
        type: 'ocean',
        access: 'shore',
        rating: 4.8,
        photos: [],
        notes: 'Legendary surfcasting for Striped Bass during the Fall Run.',
        species: ['Striped Bass', 'Bluefish', 'False Albacore'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: 'Lake Tahoe - Blue High',
        location: { lat: 39.0968, lng: -120.0324 },
        type: 'lake',
        access: 'boat',
        rating: 4.5,
        photos: ['/assets/images/spot_luxury_lake_pier_1769427351391.png'],
        notes: 'Deep alpine lake fishing. Crystal clear waters.',
        species: ['Mackinaw Trout', 'Rainbow Trout', 'Kokanee Salmon'],
        isFavorite: false,
        createdAt: Date.now()
    }
];
