import React, { useEffect, useState, useRef, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import MenuItemCard from './components/MenuItemCard';
import DetailsModal from './components/DetailsModal';
import { fetchMenu, toggleItem } from './services/api';
import { io } from 'socket.io-client';
import toast, { Toaster } from 'react-hot-toast';

const SOCKET_SERVER = import.meta.env.VITE_SOCKET_SERVER || 'http://localhost:5001';
const APP_NAME = 'FlavorFolio';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('name-asc');
  const socketRef = useRef(null);

  useEffect(() => {
    load();
    socketRef.current = io(SOCKET_SERVER);

    socketRef.current.on('menuUpdated', (payload) => {
      setItems(prev => {
        const found = prev.find(p => p.itemId === payload.itemId);
        if (found) {
          // Update existing
          return prev.map(d => d.itemId === payload.itemId ? { ...d, ...payload } : d);
        } else {
          // Add new (if complex logic needed) or ignore
          return prev;
        }
      });
      // Optional: Toast on external update
      // toast('Menu updated externally', { icon: '🔄' });
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await fetchMenu();
      setItems(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load menu');
    } finally {
      setLoading(false);
    }
  }

  const handleToggle = async (itemId) => {
    // Optimistic UI
    setItems(prev => prev.map(d => d.itemId === itemId ? { ...d, isAvailable: !d.isAvailable } : d));
    try {
      await toggleItem(itemId);
      toast.success('Status updated');
    } catch (err) {
      // Revert
      setItems(prev => prev.map(d => d.itemId === itemId ? { ...d, isAvailable: !d.isAvailable } : d));
      toast.error('Update failed');
    }
  };

  const filtered = useMemo(() => {
    let list = items.slice();
    if (filter === 'available') list = list.filter(d => d.isAvailable);
    if (filter === 'unavailable') list = list.filter(d => !d.isAvailable);

    if (sort === 'name-asc') list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'name-desc') list.sort((a, b) => b.title.localeCompare(a.title));
    if (sort === 'price-asc') list.sort((a, b) => (a.price || 0) - (b.price || 0));
    if (sort === 'price-desc') list.sort((a, b) => (b.price || 0) - (a.price || 0));

    return list;
  }, [items, filter, sort]);

  return (
    <div className="min-h-screen bg-slate-50/50 pb-12">
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#334155', color: '#fff' } }} />
      <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        <Header name={APP_NAME} />
        <FilterBar filter={filter} setFilter={setFilter} sort={sort} setSort={setSort} />

        {loading ? (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (<div key={i} className="h-72 rounded-2xl bg-slate-200 animate-pulse" />))}
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(item => (
              <MenuItemCard key={item.itemId} item={item} onToggle={handleToggle} onDetails={(i) => setSelected(i)} />
            ))}
          </div>
        )}
      </div>

      <DetailsModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
