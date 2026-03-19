'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Location, getAverageWaitTime, getWaitTimeStatus } from '@/types';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet marker icons - properly set the icon URLs
delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MapViewProps {
  locations: Location[];
  onReport: (location: Location) => void;
}

const statusColors = {
  green: '#22c55e',
  yellow: '#eab308',
  red: '#ef4444',
};

const categoryIcons: Record<string, string> = {
  'DMV': '🚗',
  'Clinic': '🏥',
  'Post Office': '📮',
  'Government Office': '🏛️',
  'Library': '📚',
  'Other': '📍',
};

export default function MapView({ locations, onReport }: MapViewProps) {
  // Calculate center based on locations
  const center: [number, number] = locations.length > 0
    ? [
        locations.reduce((sum, loc) => sum + loc.latitude, 0) / locations.length,
        locations.reduce((sum, loc) => sum + loc.longitude, 0) / locations.length,
      ]
    : [40.7128, -74.006]; // Default to NYC

  return (
    <div className="h-full w-full">
      <MapContainer
        center={center}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {locations.map((location) => {
          const avgWait = getAverageWaitTime(location.reports);
          const status = getWaitTimeStatus(avgWait);
          
          return (
            <Marker
              key={location.id}
              position={[location.latitude, location.longitude]}
            >
              <Popup>
                <div className="min-w-[200px] p-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{categoryIcons[location.category]}</span>
                    <h3 className="font-bold text-gray-900">{location.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{location.address}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: statusColors[status] }}
                    />
                    <span className="font-semibold">
                      {avgWait > 0 ? `${avgWait} min` : 'No data'}
                    </span>
                  </div>
                  <button
                    onClick={() => onReport(location)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-3 rounded transition-colors"
                  >
                    Report Wait Time
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
