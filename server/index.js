require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const MenuItem = require('./models/MenuItem');
const menuRouter = require('./routes/menu');

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dishdb';

async function start() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB');

  const app = express();
  app.use(cors());
  app.use(express.json());

  // Routes
  app.use('/api/menu', menuRouter);

  // Create HTTP server and attach socket.io
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: '*' }
  });
  app.set('io', io);

  // Socket logging
  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id);
    socket.on('disconnect', () => console.log('Socket disconnected:', socket.id));
  });

  // Change stream for Realtime updates
  try {
    const db = mongoose.connection;
    if (db && db.watch) {
      const cs = db.watch([{ $match: { 'ns.coll': 'menuitems' } }], { fullDocument: 'updateLookup' });
      cs.on('change', (change) => {
        if (change.operationType === 'update' || change.operationType === 'replace') {
          const doc = change.fullDocument;
          if (doc) {
            io.emit('menuUpdated', {
              itemId: doc.itemId,
              title: doc.title,
              isAvailable: doc.isAvailable
            });
          }
        }
      });
      console.log('Change stream configured.');
    }
  } catch (err) {
    console.warn('Change stream not available; polling fallback disabled for simplicity.');
  }

  server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

start().catch(err => {
  console.error('Startup error:', err);
  process.exit(1);
});
