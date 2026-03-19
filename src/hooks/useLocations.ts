'use client';

import { useState, useEffect, useCallback } from 'react';
import { Location, WaitTimeReport, LocationCategory } from '@/types';

const STORAGE_KEY = 'waitpulse_locations';

const defaultLocations: Location[] = [
  {
    id: '1',
    name: 'Downtown DMV',
    category: 'DMV',
    address: '123 Main St, Downtown',
    latitude: 40.7128,
    longitude: -74.006,
    reports: [
      { id: 'r1', locationId: '1', waitMinutes: 25, timestamp: Date.now() - 15 * 60 * 1000 },
      { id: 'r2', locationId: '1', waitMinutes: 35, timestamp: Date.now() - 30 * 60 * 1000 },
    ],
  },
  {
    id: '2',
    name: 'City Medical Center',
    category: 'Clinic',
    address: '456 Health Ave, Midtown',
    latitude: 40.758,
    longitude: -73.9855,
    reports: [
      { id: 'r3', locationId: '2', waitMinutes: 10, timestamp: Date.now() - 10 * 60 * 1000 },
    ],
  },
  {
    id: '3',
    name: 'Central Post Office',
    category: 'Post Office',
    address: '789 Postal Rd, Uptown',
    latitude: 40.7831,
    longitude: -73.9712,
    reports: [
      { id: 'r4', locationId: '3', waitMinutes: 55, timestamp: Date.now() - 20 * 60 * 1000 },
      { id: 'r5', locationId: '3', waitMinutes: 60, timestamp: Date.now() - 45 * 60 * 1000 },
    ],
  },
  {
    id: '4',
    name: 'County Social Services',
    category: 'Government Office',
    address: '321 Government Plaza',
    latitude: 40.7489,
    longitude: -73.968,
    reports: [],
  },
  {
    id: '5',
    name: 'Public Library',
    category: 'Library',
    address: '555 Knowledge Lane',
    latitude: 40.7532,
    longitude: -73.9823,
    reports: [
      { id: 'r6', locationId: '5', waitMinutes: 5, timestamp: Date.now() - 5 * 60 * 1000 },
    ],
  },
];

export function useLocations() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setLocations(JSON.parse(stored));
      } catch {
        setLocations(defaultLocations);
      }
    } else {
      setLocations(defaultLocations);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
    }
  }, [locations, isLoaded]);

  const addReport = useCallback((locationId: string, waitMinutes: number) => {
    const report: WaitTimeReport = {
      id: `r${Date.now()}`,
      locationId,
      waitMinutes,
      timestamp: Date.now(),
    };
    
    setLocations(prev => prev.map(loc => {
      if (loc.id === locationId) {
        return { ...loc, reports: [...loc.reports, report] };
      }
      return loc;
    }));
  }, []);

  const addLocation = useCallback((
    name: string,
    category: LocationCategory,
    address: string,
    latitude: number,
    longitude: number
  ) => {
    const newLocation: Location = {
      id: `loc_${Date.now()}`,
      name,
      category,
      address,
      latitude,
      longitude,
      reports: [],
    };
    setLocations(prev => [...prev, newLocation]);
  }, []);

  return { locations, addReport, addLocation, isLoaded };
}
