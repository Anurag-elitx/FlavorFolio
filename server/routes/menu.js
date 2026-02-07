const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

// GET /api/menu - list all menu items
router.get('/', async (req, res) => {
    try {
        const items = await MenuItem.find().sort({ title: 1 }).lean();
        res.json(items);
    } catch (err) {
        console.error('GET /api/menu error:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

// PATCH /api/menu/:itemId/toggle - toggle isAvailable
router.patch('/:itemId/toggle', async (req, res) => {
    try {
        const item = await MenuItem.findOne({ itemId: req.params.itemId });
        if (!item) return res.status(404).json({ message: 'Menu item not found' });

        item.isAvailable = !item.isAvailable;
        await item.save();

        // Emit update via Socket.IO
        const io = req.app.get('io');
        if (io) {
            io.emit('menuUpdated', {
                itemId: item.itemId,
                title: item.title,
                isAvailable: item.isAvailable
            });
        }

        res.json({ itemId: item.itemId, isAvailable: item.isAvailable });
    } catch (err) {
        console.error('PATCH /api/menu/:itemId/toggle error:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
