import React from 'react';

export default function ProductCard({ product, onAdd }){
  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <div className="h-40 bg-gray-100 flex items-center justify-center mb-4 rounded">
        {product.image ? <img src={product.image} alt="" className="h-full"/> : <div className="text-gray-400">No image</div>}
      </div>
      <h3 className="font-semibold">{product.title}</h3>
      <p className="text-sm text-gray-500 flex-1">{product.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="font-bold">₹{product.price}</div>
        <button onClick={() => onAdd(product._id)} className="px-3 py-1 bg-indigo-600 text-white rounded">Add</button>
      </div>
    </div>
  );
}
