require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/smartkart';
const sample = [
  { title: 'Wireless Headphones', description: 'Noise-cancelling', price: 2999, image: '', category: 'electronics' },
  { title: 'Smart Watch', description: 'Fitness tracking', price: 1999, image: '', category: 'electronics' },
  { title: 'Running Shoes', description: 'Comfortable', price: 1499, image: '', category: 'fashion' },
  { title: 'Coffee Mug', description: 'Ceramic mug', price: 199, image: '', category: 'home' }
];
const seed = async () => {
  await connectDB(MONGODB_URI);
  await Product.deleteMany({});
  await Product.insertMany(sample);
  console.log('Seeded products');
  process.exit(0);
};
seed().catch(err => console.error(err));
