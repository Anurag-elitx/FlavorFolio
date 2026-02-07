# FlavorFolio — Real-time Menu Manager

**FlavorFolio** is a modern, full-stack application for managing restaurant menus in real-time. Built with the MERN stack (MongoDB, Express, React, Node) and Socket.IO, it allows instant updates across all connected clients when menu items are modified.



---

## Features
- **Real-time Updates**: Changes to availability propagate instantly to all users.
- **Dynamic Menu Grid**: Responsive layout with sorting and filtering.
- **Admin Controls**: Easy toggle for item availability.
- **Modern UI**: Clean, accessible interface built with Tailwind CSS.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Headless UI
- **Backend**: Node.js, Express, MongoDB, Socket.IO
- **Tools**: Netlify/Vercel (Frontend), Railway/Render (Backend)

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB URI (Atlas or Local)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Anurag-elitx/FlavorFolio.git
   cd FlavorFolio
   ```

2. **Setup Server**
   ```bash
   cd server
   npm install
   # Create .env
   # PORT=5001
   # MONGO_URI=your_mongo_uri
   npm run seed  # Populate database
   npm run dev
   ```

3. **Setup Client**
   ```bash
   cd client
   npm install
   # Create .env
   # VITE_API_BASE=http://localhost:5001/api
   # VITE_SOCKET_SERVER=http://localhost:5001
   npm run dev
   ```

---

## API Endpoints

### Menu Items
- `GET /api/menu` - Fetch all menu items
- `PATCH /api/menu/:id/toggle` - Toggle item availability

---


