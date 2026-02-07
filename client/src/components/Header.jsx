import React from 'react';
import { SparklesIcon } from '@heroicons/react/24/solid';

export default function Header({ name }) {
  return (
    <header className="mb-2">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary-100 rounded-xl">
          <SparklesIcon className="w-8 h-8 text-primary-600" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{name}</h1>
          <p className="text-sm font-medium text-slate-500">Live Menu Management System</p>
        </div>
      </div>
    </header>
  );
}
