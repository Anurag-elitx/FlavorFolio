import React from 'react';
import { Dialog } from '@headlessui/react';
import { motion } from 'framer-motion';

export default function DetailsModal({ item, onClose }) {
  if (!item) return null;

  return (
    <Dialog open={!!item} onClose={onClose} className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" />
      <div className="flex items-center justify-center min-h-screen p-4">
        <Dialog.Panel as={motion.div} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
          <div className="h-48 w-full overflow-hidden bg-slate-100">
            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
          </div>

          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <Dialog.Title className="text-xl font-bold text-slate-900">{item.title}</Dialog.Title>
              <span className="text-lg font-bold text-primary-600">${item.price?.toFixed(2)}</span>
            </div>
            <p className="text-sm text-slate-500">{item.description}</p>

            <div className="mt-6 flex flex-col gap-2 bg-slate-50 p-4 rounded-xl">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Category</span>
                <span className="font-medium text-slate-900">{item.category}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Status</span>
                <span className={`font-medium ${item.isAvailable ? 'text-emerald-600' : 'text-red-500'}`}>
                  {item.isAvailable ? 'Available Now' : 'Currently Unavailable'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">ID</span>
                <span className="font-mono text-xs text-slate-400">{item.itemId}</span>
              </div>
            </div>

            <div className="mt-6">
              <button onClick={onClose} className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition">Close</button>
            </div>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
