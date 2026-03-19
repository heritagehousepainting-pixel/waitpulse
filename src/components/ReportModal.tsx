'use client';

import { useState } from 'react';
import { Location } from '@/types';

interface ReportModalProps {
  location: Location;
  onClose: () => void;
  onSubmit: (waitMinutes: number) => void;
}

const waitOptions = [5, 10, 15, 20, 30, 45, 60, 90, 120];

export default function ReportModal({ location, onClose, onSubmit }: ReportModalProps) {
  const [selectedWait, setSelectedWait] = useState<number | null>(null);
  const [customWait, setCustomWait] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waitTime = selectedWait || parseInt(customWait, 10);
    if (waitTime > 0) {
      onSubmit(waitTime);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Report Wait Time</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <p className="text-gray-600 mb-4">
          How long did you wait at <strong>{location.name}</strong>?
        </p>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {waitOptions.map((minutes) => (
              <button
                key={minutes}
                type="button"
                onClick={() => {
                  setSelectedWait(minutes);
                  setCustomWait('');
                }}
                className={`py-3 px-2 rounded-lg font-medium transition-colors ${
                  selectedWait === minutes
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {minutes} min
              </button>
            ))}
          </div>

          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-2">Or enter custom time:</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="500"
                value={customWait}
                onChange={(e) => {
                  setCustomWait(e.target.value);
                  setSelectedWait(null);
                }}
                placeholder="Minutes"
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-gray-500">min</span>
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
              disabled={!selectedWait && !customWait}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Submit Report
            </button>
          </div>
        </form>

        <p className="text-xs text-gray-400 mt-4 text-center">
          No account required. Thanks for helping the community!
        </p>
      </div>
    </div>
  );
}
