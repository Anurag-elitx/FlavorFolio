import React from 'react';
import { motion } from 'framer-motion';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { CheckIcon, NoSymbolIcon } from '@heroicons/react/24/solid';

export default function MenuItemCard({ item, onToggle, onDetails }) {
    return (
        <motion.div layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl overflow-hidden border border-gray-100 card-shadow flex flex-col h-full">
            <div className="h-40 w-full bg-slate-50 overflow-hidden relative">
                {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">No Image</div>
                )}
                <div className="absolute top-2 right-2">
                    {item.isAvailable ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold shadow-sm">
                            <CheckIcon className="w-3 h-3" /> Available
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-bold shadow-sm">
                            <NoSymbolIcon className="w-3 h-3" /> Sold Out
                        </span>
                    )}
                </div>
            </div>

            <div className="p-4 flex flex-col flex-1">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">{item.title}</h3>
                    <span className="text-sm font-semibold text-primary-600">${item.price?.toFixed(2)}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 flex-1">{item.description}</p>

                <div className="mt-4 flex gap-3 pt-3 border-t border-gray-50">
                    <button onClick={() => onToggle(item.itemId)} className={`flex-1 py-2 rounded-lg text-white text-sm font-semibold transition shadow-sm ${item.isAvailable ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-500 hover:bg-emerald-600'}`}>
                        {item.isAvailable ? 'Mark Sold Out' : 'Mark Available'}
                    </button>

                    <button onClick={() => onDetails(item)} className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition" aria-label="Details">
                        <InformationCircleIcon className="w-5 h-5 text-slate-600" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
