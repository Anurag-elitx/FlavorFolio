import React from 'react';
import { FunnelIcon, ArrowsUpDownIcon } from '@heroicons/react/24/outline';

export default function FilterBar({ filter, setFilter, sort, setSort }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-white/20 shadow-sm">
      <div className="flex items-center gap-3">
        <FunnelIcon className="w-5 h-5 text-slate-400" />
        <span className="text-sm font-medium text-slate-700">Filter:</span>
        <div className="flex gap-2">
          <button onClick={() => setFilter('all')} className={`px-3 py-1.5 rounded-lg text-sm transition ${filter === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>All</button>
          <button onClick={() => setFilter('available')} className={`px-3 py-1.5 rounded-lg text-sm transition ${filter === 'available' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 hover:bg-emerald-50'}`}>Available</button>
          <button onClick={() => setFilter('unavailable')} className={`px-3 py-1.5 rounded-lg text-sm transition ${filter === 'unavailable' ? 'bg-amber-600 text-white' : 'bg-white text-slate-600 hover:bg-amber-50'}`}>Sold Out</button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ArrowsUpDownIcon className="w-5 h-5 text-slate-400" />
        <span className="text-sm font-medium text-slate-700">Sort:</span>
        <select value={sort} onChange={e => setSort(e.target.value)} className="px-3 py-1.5 rounded-lg border-none bg-white text-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-primary-500 outline-none">
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="price-asc">Price (Low-High)</option>
          <option value="price-desc">Price (High-Low)</option>
        </select>
      </div>
    </div>
  );
}
