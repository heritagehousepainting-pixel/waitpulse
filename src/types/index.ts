export type LocationCategory = 'DMV' | 'Clinic' | 'Post Office' | 'Government Office' | 'Library' | 'Other';

export interface WaitTimeReport {
  id: string;
  locationId: string;
  waitMinutes: number;
  timestamp: number;
}

export interface Location {
  id: string;
  name: string;
  category: LocationCategory;
  address: string;
  latitude: number;
  longitude: number;
  reports: WaitTimeReport[];
}

export function getAverageWaitTime(reports: WaitTimeReport[]): number {
  if (reports.length === 0) return 0;
  const now = Date.now();
  const recentReports = reports.filter(r => now - r.timestamp < 60 * 60 * 1000); // Last hour
  if (recentReports.length === 0) return 0;
  return Math.round(recentReports.reduce((sum, r) => sum + r.waitMinutes, 0) / recentReports.length);
}

export function getWaitTimeStatus(minutes: number): 'green' | 'yellow' | 'red' {
  if (minutes < 15) return 'green';
  if (minutes <= 45) return 'yellow';
  return 'red';
}

export function getStatusLabel(status: 'green' | 'yellow' | 'red'): string {
  switch (status) {
    case 'green': return '< 15 min';
    case 'yellow': return '15-45 min';
    case 'red': return '> 45 min';
  }
}
