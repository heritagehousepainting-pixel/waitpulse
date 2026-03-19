'use client';

import { Location, getAverageWaitTime, getWaitTimeStatus, getStatusLabel } from '@/types';

interface LocationCardProps {
  location: Location;
  onReport: (location: Location) => void;
}

const categoryIcons: Record<string, string> = {
  'DMV': '🚗',
  'Clinic': '🏥',
  'Post Office': '📮',
  'Government Office': '🏛️',
  'Library': '📚',
  'Other': '📍',
};

const statusColors = {
  green: 'bg-green-500',
  yellow: 'bg-yellow-500',
  red: 'bg-red-500',
};

export default function LocationCard({ location, onReport }: LocationCardProps) {
  const avgWait = getAverageWaitTime(location.reports);
  const status = getWaitTimeStatus(avgWait);
  const statusText = getStatusLabel(status);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-3 border-l-4" style={{ borderLeftColor: statusColors[status].replace('bg-', '') }}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{categoryIcons[location.category]}</span>
            <h3 className="font-semibold text-gray-900">{location.name}</h3>
          </div>
          <p className="text-sm text-gray-500 mt-1">{location.address}</p>
          <span className="inline-block text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded mt-2">
            {location.category}
          </span>
        </div>
        
        <div className="text-right">
          <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${statusColors[status]} bg-opacity-20`}>
            <div className={`w-3 h-3 rounded-full ${statusColors[status]}`} />
            <span className="font-bold text-gray-900">
              {avgWait > 0 ? `${avgWait} min` : 'No data'}
            </span>
          </div>
          {avgWait > 0 && (
            <p className="text-xs text-gray-500 mt-1">{statusText}</p>
          )}
        </div>
      </div>

      <button
        onClick={() => onReport(location)}
        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
      >
        {avgWait > 0 ? 'Report New Wait Time' : 'Report Wait Time'}
      </button>
      
      {location.reports.length > 0 && (
        <p className="text-xs text-gray-400 mt-2 text-center">
          Based on {location.reports.length} report{location.reports.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}
