import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { MapPin, Navigation, Search, Anchor, Layers, Wind, Thermometer, Waves, X, Star, Compass, Info, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { db, type Spot } from '../lib/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { API_CONFIG } from '../config';
import { SPI_REEFS } from '../data/spi_reefs';
import { fetchWeather, type WeatherData } from '../services/weather';
import L from 'leaflet';

// Fix for default marker icons
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const goldIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

interface MapLayer {
    id: string;
    name: string;
    icon: React.ElementType;
    url: string;
    opacity: number;
    isActive: boolean;
    color: string;
}

interface SpotsProps {
    onSelectSpot?: (spot: Spot) => void;
}

export const Spots: React.FC<SpotsProps> = ({ onSelectSpot }) => {
    const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [showLayerPanel, setShowLayerPanel] = useState(false);
    const [mapCenter, setMapCenter] = useState<[number, number]>([26.27, -97.04]);
    const [centerWeather, setCenterWeather] = useState<WeatherData | null>(null);
    const [isLoadingWeather, setIsLoadingWeather] = useState(false);

    const loadCenterWeather = async (lat: number, lng: number) => {
        setIsLoadingWeather(true);
        const data = await fetchWeather(lat, lng);
        setCenterWeather(data);
        setIsLoadingWeather(false);
    };

    const MapEventsHandler = () => {
        useMapEvents({
            moveend: (e) => {
                const center = e.target.getCenter();
                setMapCenter([center.lat, center.lng]);
                loadCenterWeather(center.lat, center.lng);
            }
        });
        return null;
    };

    const [layers, setLayers] = useState<MapLayer[]>([
        {
            id: 'depth',
            name: 'Bathymetry',
            icon: Waves,
            url: 'https://tiles.emodnet-bathymetry.eu/2020/baselayer/web_mercator/{z}/{x}/{y}.png',
            opacity: 0.6,
            isActive: false,
            color: 'text-primary-blue'
        },
        {
            id: 'temp',
            name: 'Temp (SST)',
            icon: Thermometer,
            url: `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_CONFIG.OPENWEATHER_API_KEY}`,
            opacity: 0.5,
            isActive: false,
            color: 'text-orange-500'
        },
        {
            id: 'wind',
            name: 'Wind (Speed/Dir)',
            icon: Wind,
            url: `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${API_CONFIG.OPENWEATHER_API_KEY}`,
            opacity: 0.5,
            isActive: false,
            color: 'text-primary-blue'
        },
        {
            id: 'pressure',
            name: 'Barometer',
            icon: Layers,
            url: `https://tile.openweathermap.org/map/pressure_new/{z}/{x}/{y}.png?appid=${API_CONFIG.OPENWEATHER_API_KEY}`,
            opacity: 0.4,
            isActive: false,
            color: 'text-purple-400'
        },
        {
            id: 'rain',
            name: 'Radar (Precip)',
            icon: Waves,
            url: `${API_CONFIG.RAINVIEWER_BASE_URL}/v2/radar/nowcast_10/256/{z}/{x}/{y}/1/1_1.png`,
            opacity: 0.6,
            isActive: false,
            color: 'text-primary-gold'
        },
    ]);

    const spots = useLiveQuery(() => db.spots.toArray()) || [];

    const filteredSpots = spots.filter((spot: Spot) => {
        const matchesSearch = spot.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterType === 'all' || spot.type === filterType;
        return matchesSearch && matchesFilter;
    });

    const toggleLayer = (id: string) => {
        setLayers(prev => prev.map((l: MapLayer) => l.id === id ? { ...l, isActive: !l.isActive } : l));
    };

    const updateOpacity = (id: string, opacity: number) => {
        setLayers(prev => prev.map((l: MapLayer) => l.id === id ? { ...l, opacity } : l));
    };

    // Mock initial spots if empty or SPI data missing
    React.useEffect(() => {
        const seedSpots = async () => {
            const spiCheck = await db.spots.where('name').equals('heb').first();

            if (!spiCheck) {
                // If the user had initial mock data but not SPI data, we still want to add them
                const existing = await db.spots.toArray();
                const alreadyHasInitial = existing.some(s => s.name === 'Azure Coast - Site A');

                const newSpots = [];
                if (!alreadyHasInitial) {
                    newSpots.push(
                        {
                            name: 'Azure Coast - Site A',
                            location: { lat: 30.2672, lng: -97.7431 },
                            type: 'ocean',
                            access: 'both',
                            rating: 5,
                            photos: ['/assets/images/spot_luxury_coastline_1769427278413.png'],
                            notes: 'Premium deep sea access point with luxury amenities.',
                            species: ['Tuna', 'Mahi-Mahi', 'Wahoo'],
                            isFavorite: true,
                            createdAt: Date.now()
                        },
                        {
                            name: 'Emerald River Lodge',
                            location: { lat: 30.3672, lng: -97.8431 },
                            type: 'river',
                            access: 'shore',
                            rating: 4.8,
                            photos: ['/assets/images/spot_luxury_river_mountains_1769427336427.png'],
                            notes: 'Crystal clear waters, ideal for fly fishing.',
                            species: ['Rainbow Trout', 'Brook Trout'],
                            isFavorite: false,
                            createdAt: Date.now()
                        },
                        {
                            name: 'Sunset Lake Pier',
                            location: { lat: 30.1672, lng: -97.6431 },
                            type: 'lake',
                            access: 'boat',
                            rating: 4.9,
                            photos: ['/assets/images/spot_luxury_lake_pier_1769427351391.png'],
                            notes: 'Private pier access with stunning sunrise views.',
                            species: ['Largemouth Bass', 'Crappie'],
                            isFavorite: true,
                            createdAt: Date.now()
                        }
                    );
                }

                // Add all SPI reefs
                await db.spots.bulkAdd([
                    ...newSpots,
                    ...(SPI_REEFS as any[])
                ]);
            }
        };
        seedSpots();
    }, []);

    return (
        <div className="relative h-screen w-full flex flex-col overflow-hidden">
            {/* Search Header Overlay */}
            <div className="absolute top-6 left-6 right-6 z-[1000] flex flex-col gap-3">
                <div className="glass flex items-center p-2 rounded-2xl border-white/10 shadow-lg">
                    <Search className="text-slate-500 ml-2" size={18} />
                    <input
                        type="text"
                        placeholder="Search premium spots..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1 bg-transparent px-3 py-1 outline-none text-sm placeholder:text-slate-600 font-medium"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {['all', 'lake', 'river', 'pond', 'ocean'].map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={`px-4 py-1.5 rounded-full text-[10px] font-bold transition-all whitespace-nowrap ${filterType === type
                                ? 'bg-primary-gold text-black shadow-lg shadow-primary-gold/30'
                                : 'glass text-slate-400 hover:text-white'
                                }`}
                        >
                            {type.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            {/* Layer Control Button */}
            <div className="absolute top-36 right-6 z-[1000] flex flex-col gap-3">
                <button
                    onClick={() => setShowLayerPanel(!showLayerPanel)}
                    className={`h-12 w-12 glass flex items-center justify-center rounded-2xl border-white/10 shadow-xl transition-all duration-300 ${showLayerPanel ? 'bg-primary-gold text-black' : 'text-primary-gold'}`}
                >
                    <Layers size={22} />
                </button>
            </div>

            {/* Modern Layer Panel */}
            <AnimatePresence>
                {showLayerPanel && (
                    <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.95 }}
                        className="absolute top-36 right-20 z-[1001] w-56"
                    >
                        <div className="glass-dark rounded-3xl p-4 shadow-2xl border-primary-gold/10">
                            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[2px] mb-4">Environmental Layers</h3>
                            <div className="flex flex-col gap-4">
                                {layers.map((layer: MapLayer) => (
                                    <div key={layer.id} className="flex flex-col gap-2">
                                        <button
                                            onClick={() => toggleLayer(layer.id)}
                                            className={`flex items-center justify-between p-2 rounded-xl transition-all ${layer.isActive ? 'bg-white/10 ring-1 ring-primary-gold/30' : 'hover:bg-white/5'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <layer.icon size={16} className={layer.isActive ? layer.color : 'text-slate-500'} />
                                                <span className={`text-xs font-bold ${layer.isActive ? 'text-white' : 'text-slate-400'}`}>{layer.name}</span>
                                            </div>
                                            <div className={`h-2 w-2 rounded-full ${layer.isActive ? 'bg-primary-gold' : 'bg-slate-700'}`} />
                                        </button>
                                        {layer.isActive && (
                                            <div className="px-2 pb-2 flex items-center gap-3">
                                                <span className="text-[9px] text-slate-500 font-bold uppercase">Opacity</span>
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="1"
                                                    step="0.05"
                                                    value={layer.opacity}
                                                    onChange={(e) => updateOpacity(layer.id, parseFloat(e.target.value))}
                                                    className="flex-1 accent-primary-gold h-1"
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Map Content */}
            <div className="flex-1 z-0">
                <MapContainer
                    center={[26.27, -97.04]}
                    zoom={12}
                    style={{ height: '100%', width: '100%' }}
                    zoomControl={false}
                >
                    {/* Base Dark Map */}
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    />

                    {/* Environmental Overlays */}
                    {layers.map((layer: MapLayer) => layer.isActive && (
                        <TileLayer
                            key={layer.id}
                            url={layer.url}
                            opacity={layer.opacity}
                            zIndex={layer.id === 'depth' ? 10 : 20}
                        />
                    ))}

                    {filteredSpots.map((spot: Spot) => (
                        <Marker
                            key={spot.id}
                            position={[spot.location.lat, spot.location.lng]}
                            icon={goldIcon}
                            eventHandlers={{
                                click: () => setSelectedSpot(spot)
                            }}
                        >
                            <Popup className="premium-popup">
                                <div className="p-1">
                                    <h3 className="font-bold text-slate-100">{spot.name}</h3>
                                    <p className="text-xs text-slate-400">{spot.type.toUpperCase()} • {spot.rating}⭐</p>
                                </div>
                            </Popup>
                        </Marker>
                    ))}

                    <MapEventsHandler />
                </MapContainer>
            </div>

            {/* Map Intelligence Overlay */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000] w-full max-w-md px-4 pointer-events-none">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="glass-dark pointer-events-auto rounded-2xl p-3 border-white/5 shadow-2xl flex items-center gap-4"
                >
                    <div className="flex flex-col items-center justify-center h-12 w-12 rounded-xl bg-white/5 border border-white/10 shrink-0">
                        <Compass className={`text-primary-gold transition-transform duration-700 ${isLoadingWeather ? 'animate-spin' : ''}`} style={{ transform: centerWeather ? `rotate(${centerWeather.windDeg}deg)` : 'none' }} size={20} />
                        <span className="text-[8px] font-bold text-slate-500 mt-1">WIND</span>
                    </div>

                    <div className="flex-1 grid grid-cols-3 gap-2 px-2 border-x border-white/10">
                        <div className="flex flex-col items-center">
                            <span className="text-[7px] font-bold text-slate-500 uppercase tracking-tighter">Temp</span>
                            <span className="text-sm font-bold text-white">{centerWeather ? `${Math.round(centerWeather.temp)}°` : '--'}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-[7px] font-bold text-slate-500 uppercase tracking-tighter">Wind</span>
                            <span className="text-sm font-bold text-white">{centerWeather ? `${Math.round(centerWeather.windSpeed)}m` : '--'}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-[7px] font-bold text-slate-500 uppercase tracking-tighter">Baro</span>
                            <span className="text-sm font-bold text-white tracking-tighter">{centerWeather ? `${centerWeather.pressure}h` : '--'}</span>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0 px-2">
                        <span className="text-[8px] font-bold text-slate-400 italic">Center Coordinates</span>
                        <div className="flex items-center gap-2 text-[9px] font-mono text-primary-blue">
                            <span>{mapCenter[0].toFixed(3)}°N</span>
                            <span>{mapCenter[1].toFixed(3)}°W</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Map Legends */}
            <div className="absolute top-48 left-6 z-[999] flex flex-col gap-2">
                {layers.filter(l => l.isActive && (l.id === 'wind' || l.id === 'temp' || l.id === 'rain' || l.id === 'pressure')).map(layer => (
                    <motion.div
                        key={`legend-${layer.id}`}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="glass-dark p-2 rounded-xl border-white/5 shadow-xl min-w-[120px]"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <layer.icon size={12} className={layer.color} />
                            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-300">{layer.name}</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-gradient-to-r from-blue-500 via-green-400 to-red-500 mb-1" />
                        <div className="flex justify-between text-[8px] font-bold text-slate-500">
                            <span>{layer.id === 'temp' ? '40°F' : layer.id === 'wind' ? '0kts' : layer.id === 'pressure' ? '980h' : 'Light'}</span>
                            <span>{layer.id === 'temp' ? '95°F' : layer.id === 'wind' ? '40kts' : layer.id === 'pressure' ? '1040h' : 'Heavy'}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Spot Detail Sheets */}
            <AnimatePresence>
                {selectedSpot && (
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        className="absolute bottom-28 left-4 right-4 z-[1001]"
                    >
                        <div className="glass-dark rounded-3xl p-5 shadow-2xl border-primary-gold/20">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-xl font-bold text-gold">{selectedSpot.name}</h2>
                                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                                        <MapPin size={12} className="text-primary-blue" />
                                        <span>Austin, TX • 12 mi away</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedSpot(null)}
                                    className="p-2 hover:bg-white/5 rounded-full"
                                >
                                    <X size={20} className="text-slate-500" />
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
                                    <span className="text-[10px] text-slate-500 block uppercase font-bold mb-1">Access</span>
                                    <div className="flex items-center gap-2">
                                        <Anchor size={14} className="text-primary-blue" />
                                        <span className="text-sm font-semibold capitalize">{selectedSpot.access}</span>
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
                                    <span className="text-[10px] text-slate-500 block uppercase font-bold mb-1">Rating</span>
                                    <div className="flex items-center gap-2">
                                        <Star size={14} className="text-primary-gold" />
                                        <span className="text-sm font-semibold">{selectedSpot.rating} / 5</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => selectedSpot && onSelectSpot?.(selectedSpot)}
                                    className="btn-accent flex-[1.5] flex items-center justify-center gap-2 text-[10px] font-bold shadow-[0_0_20px_rgba(229,193,0,0.3)]"
                                >
                                    <Navigation size={14} />
                                    VIEW FULL DETAILS
                                </button>
                                <button className="glass flex-1 flex items-center justify-center gap-2 text-[10px] font-bold text-gold py-3 rounded-xl border-primary-gold/20">
                                    <Anchor size={14} />
                                    LOG HERE
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
