import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';

export default function Navbar(){
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-xl font-bold">smartKart</Link>
        </div>
        <div className="flex-1 px-4">
          <SearchBar />
        </div>
        <div className="flex items-center gap-4">
          <Link to="/cart" className="px-3 py-2 rounded bg-indigo-600 text-white">Cart</Link>
        </div>
      </div>
    </nav>
  );
}
