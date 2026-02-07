const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  itemId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, default: 'Delicious menu item' },
  category: { type: String, default: 'Main' },
  imageUrl: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  price: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', MenuItemSchema);
