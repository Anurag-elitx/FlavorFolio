import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5001/api';

// Pointing to /menu (was /dishes)
export const fetchMenu = () => axios.get(`${API_BASE}/menu`).then(r => r.data);
export const toggleItem = (itemId) => axios.patch(`${API_BASE}/menu/${itemId}/toggle`).then(r => r.data);
