const express = require('express');
const router = express.Router();
let carts = {};
router.post('/add', (req, res) => {
  const { sessionId = 'guest', productId, qty = 1 } = req.body;
  if (!productId) return res.status(400).json({ message: 'productId required' });
  const cart = carts[sessionId] || { items: [] };
  const existing = cart.items.find(i => i.productId === productId);
  if (existing) existing.qty += qty;
  else cart.items.push({ productId, qty });
  carts[sessionId] = cart;
  res.json(cart);
});
router.post('/', (req, res) => {
  const { sessionId = 'guest' } = req.body;
  res.json(carts[sessionId] || { items: [] });
});
router.post('/remove', (req, res) => {
  const { sessionId = 'guest', productId } = req.body;
  const cart = carts[sessionId] || { items: [] };
  cart.items = cart.items.filter(i => i.productId !== productId);
  carts[sessionId] = cart;
  res.json(cart);
});
module.exports = router;
