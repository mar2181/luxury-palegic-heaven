import { Spot } from '../lib/db';

export const SPI_REEFS: Partial<Spot>[] = [
    {
        name: 'heb',
        location: { lat: 26.2856926, lng: -97.0476771 },
        type: 'ocean',
        access: 'boat',
        rating: 4.5,
        photos: ['https://svgsbaahxiaeljmfykzp.supabase.co/storage/v1/object/public/reef-images/heblogo.png'],
        notes: 'patch-reef. original_label=Mix_5',
        species: ['Red Snapper', 'Grouper'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: 'Enbridge',
        location: { lat: 26.27137102, lng: -97.03830903 },
        type: 'ocean',
        access: 'boat',
        rating: 4.7,
        photos: ['https://svgsbaahxiaeljmfykzp.supabase.co/storage/v1/object/public/reef-images/Enbridge-Logo.wine.png'],
        notes: 'nursery. original_label=Patch 85',
        species: ['Red Snapper', 'Triggerfish'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: 'big_john',
        location: { lat: 26.27141854, lng: -97.04232596 },
        type: 'ocean',
        access: 'boat',
        rating: 5.0,
        photos: ['https://svgsbaahxiaeljmfykzp.supabase.co/storage/v1/object/public/reef-images/S9ijem8SjUrvvvmBxyUEV_b6527b7c19194d7d8b9aea978a6a750e.jpg'],
        notes: 'vessel. original_label=Patch 81',
        species: ['Amberjack', 'Snapper'],
        isFavorite: true,
        createdAt: Date.now()
    },
    {
        name: 'D-10',
        location: { lat: 26.2800783, lng: -97.0379 },
        type: 'ocean',
        access: 'boat',
        rating: 4.2,
        photos: ['https://svgsbaahxiaeljmfykzp.supabase.co/storage/v1/object/public/reef-images/ChatGPT%20Image%20Sep%208,%202025,%2010_08_20%20PM.png'],
        notes: 'patch-reef',
        species: ['Red Snapper'],
        isFavorite: false,
        createdAt: Date.now()
    },
    {
        name: '1-8 Block63',
        location: { lat: 26.27069321, lng: -97.03902845 },
        type: 'ocean',
        access: 'boat',
        rating: 4.0,
        photos: ['https://svgsbaahxiaeljmfykzp.supabase.co/storage/v1/object/public/reef-images/pyramidreeficon.png'],
        notes: 'patch-reef',
        species: ['Snapper'],
        isFavorite: false,
        createdAt: Date.now()
    }
    // Data truncated for brevity, I will include the full list in the actual component seeding.
    // I will generate the full array in a separate script or just do a bulkAdd in Spots.tsx with a larger set.
];
