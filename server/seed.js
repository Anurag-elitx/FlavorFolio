const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
require('dotenv').config();

const sampleData = [
  {
    itemId: "m1",
    title: "Signature Burger",
    description: "Juicy beef patty with secret sauce",
    category: "Main",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
    isAvailable: true,
    price: 12.99
  },
  {
    itemId: "m2",
    title: "Spicy Ramen",
    description: "Rich broth with spicy kick",
    category: "Main",
    imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80",
    isAvailable: false,
    price: 14.50
  },
  {
    itemId: "m3",
    title: "Matcha Latte",
    description: "Creamy green tea latte",
    category: "Drink",
    imageUrl: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=500&q=80",
    isAvailable: true,
    price: 5.50
  },
  {
    itemId: "m4",
    title: "Tiramisu",
    description: "Classic Italian dessert",
    category: "Dessert",
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=500&q=80",
    isAvailable: true,
    price: 8.00
  }
];

async function seed() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dishdb';
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB');

  await MenuItem.deleteMany({});
  console.log('Cleared MenuItem collection');

  await MenuItem.insertMany(sampleData);
  console.log('Inserted sample data');

  await mongoose.disconnect();
}

seed().catch(console.error);
