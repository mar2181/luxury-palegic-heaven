import { db, type Spot } from '../lib/db';

export const exportSpots = async (format: 'json' | 'csv' | 'gpx' | 'pdf'): Promise<{ blob: Blob; filename: string }> => {
    const spots = await db.spots.toArray();

    switch (format) {
        case 'json':
            const jsonString = JSON.stringify(spots, null, 2);
            return {
                blob: new Blob([jsonString], { type: 'application/json' }),
                filename: `fishing_spots_${Date.now()}.json`
            };

        case 'csv':
            const headers = ['Name', 'Latitude', 'Longitude', 'Type', 'Access', 'Rating', 'Notes'];
            const rows = spots.map(s => [
                s.name,
                s.location.lat,
                s.location.lng,
                s.type,
                s.access,
                s.rating,
                s.notes.replace(/,/g, ';') // Prevent CSV breakage
            ].join(','));
            const csvString = [headers.join(','), ...rows].join('\n');
            return {
                blob: new Blob([csvString], { type: 'text/csv' }),
                filename: `fishing_spots_${Date.now()}.csv`
            };

        case 'gpx':
            const gpxString = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Pelagic Heaven" xmlns="http://www.topografix.com/GPX/1/1">
    <metadata>
        <name>Fishing Spots Export</name>
        <time>${new Date().toISOString()}</time>
    </metadata>
    ${spots.map(s => `
    <wpt lat="${s.location.lat}" lon="${s.location.lng}">
        <name>${s.name}</name>
        <desc>${s.notes}</desc>
        <type>${s.type}</type>
    </wpt>`).join('')}
</gpx>`;
            return {
                blob: new Blob([gpxString], { type: 'application/gpx+xml' }),
                filename: `fishing_spots_${Date.now()}.gpx`
            };

        default:
            throw new Error(`Format ${format} not implemented yet`);
    }
};

export const importSpots = async (file: File): Promise<{ count: number }> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const content = e.target?.result as string;
                let spotsToImport: Partial<Spot>[] = [];

                if (file.name.endsWith('.json')) {
                    spotsToImport = JSON.parse(content);
                } else if (file.name.endsWith('.csv')) {
                    const lines = content.split('\n');
                    spotsToImport = lines.slice(1).map(line => {
                        const values = line.split(',');
                        return {
                            name: values[0],
                            location: { lat: parseFloat(values[1]), lng: parseFloat(values[2]) },
                            type: values[3] as any,
                            access: values[4] as any,
                            rating: parseFloat(values[5]),
                            notes: values[6] || '',
                            photos: [],
                            species: [],
                            isFavorite: false,
                            createdAt: Date.now()
                        };
                    });
                } else if (file.name.endsWith('.gpx')) {
                    const parser = new DOMParser();
                    const xmlDoc = parser.parseFromString(content, 'text/xml');
                    const wpts = xmlDoc.getElementsByTagName('wpt');
                    for (let i = 0; i < wpts.length; i++) {
                        const wpt = wpts[i];
                        spotsToImport.push({
                            name: wpt.getElementsByTagName('name')[0]?.textContent || `Spot ${i + 1}`,
                            location: {
                                lat: parseFloat(wpt.getAttribute('lat') || '0'),
                                lng: parseFloat(wpt.getAttribute('lon') || '0')
                            },
                            type: 'ocean',
                            access: 'boat',
                            rating: 4.0,
                            notes: wpt.getElementsByTagName('desc')[0]?.textContent || '',
                            photos: [],
                            species: [],
                            isFavorite: false,
                            createdAt: Date.now()
                        });
                    }
                }

                // Deduplicate and Add
                let added = 0;
                for (const spot of spotsToImport) {
                    if (spot.name && spot.location) {
                        const existing = await db.spots.where('name').equals(spot.name).first();
                        if (!existing) {
                            await db.spots.add(spot as any);
                            added++;
                        }
                    }
                }
                resolve({ count: added });
            } catch (err) {
                reject(err);
            }
        };
        reader.readAsText(file);
    });
};
