import React, { useEffect, useState } from 'react';
import { getCart, removeFromCart, getProduct } from '../api';

export default function Cart(){
  const [cart, setCart] = useState({ items: [] });
  const [detailed, setDetailed] = useState([]);

  const load = async () => {
    const c = await getCart({ sessionId: 'guest' });
    setCart(c);
    const details = await Promise.all(c.items.map(async i => {
      const p = await getProduct(i.productId);
      return { ...p, qty: i.qty };
    }));
    setDetailed(details);
  }

  useEffect(()=>{ load(); }, []);

  const handleRemove = async (productId) => {
    await removeFromCart({ sessionId: 'guest', productId });
    await load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {detailed.length === 0 ? <div>Your cart is empty</div> : (
        <div className="space-y-4">
          {detailed.map(item => (
            <div key={item._id} className="p-4 bg-white rounded shadow flex items-center justify-between">
              <div>
                <div className="font-semibold">{item.title}</div>
                <div className="text-sm text-gray-600">Qty: {item.qty}</div>
              </div>
              <div className="text-right">
                <div className="font-bold">₹{item.price * item.qty}</div>
                <button onClick={()=>handleRemove(item._id)} className="mt-2 text-sm text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
