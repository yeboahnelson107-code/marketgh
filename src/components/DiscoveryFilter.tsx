import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES, LOCATIONS } from '../data/mockData';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';

interface DiscoveryFilterProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
  maxRate: number;
  setMaxRate: (val: number) => void;
  sortBy: 'rating' | 'jobs' | 'rate_asc' | 'distance';
  setSortBy: (val: 'rating' | 'jobs' | 'rate_asc' | 'distance') => void;
}

export const DiscoveryFilter: React.FC<DiscoveryFilterProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  maxRate,
  setMaxRate,
  sortBy,
  setSortBy
}) => {
  const { buyerCity, setBuyerCityLocation } = useMarketplace();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8 space-y-6">
      
      {/* Title & Origin setup */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-4 border-b border-slate-100 gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center">
            <SlidersHorizontal className="w-5 h-5 text-amber-500 mr-2" />
            Talent Search & Nearby Discovery
          </h2>
          <p className="text-xs text-slate-500">
            Select your local hub to calculate proximity distances to freelancers instantly.
          </p>
        </div>

        {/* Proximity Reference Picker */}
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center space-x-3 self-start md:self-auto">
          <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Your Origin Hub</label>
            <select
              value={buyerCity}
              onChange={(e) => {
                const found = LOCATIONS.find(l => l.city === e.target.value);
                if (found) {
                  setBuyerCityLocation(found.city, found.lat, found.lng);
                }
              }}
              className="bg-transparent font-bold text-xs text-slate-900 focus:outline-none cursor-pointer"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc.city} value={loc.city}>
                  {loc.city} {loc.country !== 'Anywhere' ? `(${loc.country})` : ''}
                </option>
              ))}
            </select>
          </div>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-1 rounded font-mono font-bold">
            Live Proximity
          </span>
        </div>
      </div>

      {/* Main filter inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        
        {/* Keyword search input */}
        <div className="lg:col-span-4 relative">
          <label className="block text-xs font-medium text-slate-600 mb-1">Search Keywords</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="e.g. React, Figma, voice, physics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
            />
          </div>
        </div>

        {/* Category tabs selection */}
        <div className="lg:col-span-8">
          <label className="block text-xs font-medium text-slate-600 mb-1">Service Categories</label>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Additional sort and price adjustments */}
      <div className="flex flex-wrap items-center justify-between pt-2 gap-4 text-xs text-slate-600">
        
        {/* Hourly Rate Slider */}
        <div className="flex items-center space-x-3 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
          <label className="font-medium">Max Budget / Hr:</label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={maxRate}
            onChange={(e) => setMaxRate(parseInt(e.target.value))}
            className="accent-amber-500 cursor-pointer"
          />
          <span className="font-mono font-bold text-slate-900">${maxRate}/hr</span>
        </div>

        {/* Sort By options */}
        <div className="flex items-center space-x-2">
          <span className="font-medium text-slate-500">Sort results:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-slate-100 border border-slate-200 rounded-md px-2 py-1 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
          >
            <option value="rating">⭐ Highest Rated First</option>
            <option value="distance">📍 Nearest Proximity First</option>
            <option value="jobs">🏆 Most Completed Jobs</option>
            <option value="rate_asc">💵 Lowest Hourly Rate</option>
          </select>
        </div>

        <div className="text-[11px] text-slate-400 font-mono italic">
          💡 Proximity calculates real spherical air distance from your origin hub.
        </div>

      </div>

    </div>
  );
};
