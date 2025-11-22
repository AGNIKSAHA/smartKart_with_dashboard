const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  image: { type: String },
  category: { type: String },
  inStock: { type: Boolean, default: true }
});
module.exports = mongoose.model('Product', productSchema);
