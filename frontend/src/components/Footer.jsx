import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Github, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 text-slate-500 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          
          {/* Logo brand */}
          <div className="flex items-center space-x-2">
            <Sprout className="h-5 w-5 text-leaf" />
            <span className="font-bold text-slate-800 text-sm">
              Botanica <span className="text-leaf font-medium text-xs">AI System</span>
            </span>
          </div>

          {/* Quick links */}
          <div className="flex space-x-6 text-xs font-semibold">
            <Link to="/" className="hover:text-leaf transition">Home</Link>
            <Link to="/predict" className="hover:text-leaf transition">Predict</Link>
            <Link to="/about" className="hover:text-leaf transition">About</Link>
            <Link to="/contact" className="hover:text-leaf transition">Contact</Link>
          </div>

          {/* Copyright details */}
          <div className="flex flex-col items-center md:items-end text-xxs text-slate-400 space-y-1">
            <p>&copy; {currentYear} Botanica. All rights reserved.</p>
            <p className="flex items-center">
              Made with <Heart className="h-3 w-3 text-red-500 mx-1 fill-red-500" /> for plant care.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
