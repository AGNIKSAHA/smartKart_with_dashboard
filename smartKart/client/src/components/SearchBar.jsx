import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar(){
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    navigate(`/?search=${encodeURIComponent(q)}`);
  }

  return (
    <form onSubmit={onSearch} className="w-full">
      <div className="flex">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products..." className="w-full px-3 py-2 border rounded-l" />
        <button className="px-4 bg-indigo-600 text-white rounded-r">Search</button>
      </div>
    </form>
  );
}
