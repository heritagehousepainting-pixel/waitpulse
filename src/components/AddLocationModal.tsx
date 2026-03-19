'use client';

import { useState } from 'react';
import { LocationCategory } from '@/types';

interface AddLocationModalProps {
  onClose: () => void;
  onSubmit: (name: string, category: LocationCategory, address: string, latitude: number, longitude: number) => void;
}

const categories: LocationCategory[] = ['DMV', 'Clinic', 'Post Office', 'Government Office', 'Library', 'Other'];

const categoryIcons: Record<LocationCategory, string> = {
  'DMV': '🚗',
  'Clinic': '🏥',
  'Post Office': '📮',
  'Government Office': '🏛️',
  'Library': '📚',
  'Other': '📍',
};

export default function AddLocationModal({ onClose, onSubmit }: AddLocationModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<LocationCategory>('DMV');
  const [address, setAddress] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!name.trim()) {
      newErrors.name = 'Location name is required';
    }
    if (!address.trim()) {
      newErrors.address = 'Address is required';
    }
    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);
    if (isNaN(lat) || lat < -90 || lat > 90) {
      newErrors.latitude = 'Enter a valid latitude (-90 to 90)';
    }
    if (isNaN(lng) || lng < -180 || lng > 180) {
      newErrors.longitude = 'Enter a valid longitude (-180 to 180)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);
    onSubmit(name, category, address, lat, lng);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Add New Location</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Location Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setErrors(prev => ({ ...prev, name: '' })); }}
              placeholder="e.g., Downtown DMV"
              required
              className={`w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 px-3 rounded-lg font-medium transition-colors ${
                    category === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {categoryIcons[cat]} {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => { setAddress(e.target.value); setErrors(prev => ({ ...prev, address: '' })); }}
              placeholder="123 Main St, City"
              required
              className={`w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.address ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
            />
            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Latitude</label>
              <input
                type="number"
                step="any"
                value={latitude}
                onChange={(e) => { setLatitude(e.target.value); setErrors(prev => ({ ...prev, latitude: '' })); }}
                placeholder="40.7128"
                required
                className={`w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.latitude ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
              />
              {errors.latitude && <p className="mt-1 text-sm text-red-600">{errors.latitude}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Longitude</label>
              <input
                type="number"
                step="any"
                value={longitude}
                onChange={(e) => { setLongitude(e.target.value); setErrors(prev => ({ ...prev, longitude: '' })); }}
                placeholder="-74.006"
                required
                className={`w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.longitude ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
              />
              {errors.longitude && <p className="mt-1 text-sm text-red-600">{errors.longitude}</p>}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Add Location
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
