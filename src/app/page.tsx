'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useLocations } from '@/hooks/useLocations';
import { Location, LocationCategory } from '@/types';
import LocationCard from '@/components/LocationCard';
import ReportModal from '@/components/ReportModal';
import AddLocationModal from '@/components/AddLocationModal';

// Dynamic import to avoid SSR issues with leaflet
const MapView = dynamic(
  () => import('@/components/MapView'),
  { ssr: false, loading: () => <div className="h-[calc(100vh-200px)] min-h-[400px] bg-gray-100 rounded-lg flex items-center justify-center"><p className="text-gray-500">Loading map...</p></div> }
);

export default function Home() {
  const { locations, addReport, addLocation, isLoaded } = useLocations();
  const [activeTab, setActiveTab] = useState<'list' | 'map'>('list');
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterCategory, setFilterCategory] = useState<LocationCategory | 'All'>('All');

  const categories: (LocationCategory | 'All')[] = ['All', 'DMV', 'Clinic', 'Post Office', 'Government Office', 'Library', 'Other'];

  const filteredLocations = filterCategory === 'All'
    ? locations
    : locations.filter(loc => loc.category === filterCategory);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏱️</div>
          <p className="text-gray-600">Loading WaitPulse...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⏱️</span>
              <h1 className="text-xl font-bold text-gray-900">WaitPulse</h1>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-1"
            >
              <span>+</span> Add
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('list')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                activeTab === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              📋 List
            </button>
            <button
              onClick={() => setActiveTab('map')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                activeTab === 'map'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🗺️ Map
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-4">
        {activeTab === 'list' ? (
          <>
            {/* Category Filter */}
            <div className="mb-4 overflow-x-auto">
              <div className="flex gap-2 pb-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      filterCategory === cat
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Location List */}
            {filteredLocations.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No locations found</p>
              </div>
            ) : (
              filteredLocations.map((location) => (
                <LocationCard
                  key={location.id}
                  location={location}
                  onReport={setSelectedLocation}
                />
              ))
            )}
          </>
        ) : (
          <div className="h-[calc(100vh-200px)] min-h-[400px] rounded-lg overflow-hidden shadow-lg">
            <MapView
              locations={locations}
              onReport={setSelectedLocation}
            />
          </div>
        )}
      </main>

      {/* Legend */}
      {activeTab === 'list' && (
        <div className="fixed bottom-4 left-4 right-4 max-w-md mx-auto">
          <div className="bg-white rounded-full shadow-lg px-4 py-2 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-gray-600">&lt;15 min</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-xs text-gray-600">15-45 min</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-xs text-gray-600">&gt;45 min</span>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {selectedLocation && (
        <ReportModal
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
          onSubmit={(waitMinutes) => addReport(selectedLocation.id, waitMinutes)}
        />
      )}

      {showAddModal && (
        <AddLocationModal
          onClose={() => setShowAddModal(false)}
          onSubmit={addLocation}
        />
      )}
    </div>
  );
}
