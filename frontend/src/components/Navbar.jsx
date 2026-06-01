import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sprout, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  // Active Link Styling
  const activeStyle = ({ isActive }) => 
    `${isActive ? 'text-leaf border-b-2 border-leaf' : 'text-slate-600 hover:text-slate-900'} font-semibold pb-1 transition-all duration-200`;
  const inactiveStyle = "text-slate-500 hover:text-slate-800 transition-colors duration-200";

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-100/80 shadow-md shadow-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Brand with subtle neon back-glow */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-mint-100/50 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Sprout className="h-7 w-7 text-leaf relative z-10 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-800 font-sans relative z-10">
              {t('navbar.brand')}
            </span>
          </Link>

          {/* Desktop Menu - High-Tech styling */}
          <div className="hidden md:flex space-x-8 text-sm items-center">
            <NavLink to="/" className={activeStyle}>{t('navbar.home')}</NavLink>
            <NavLink to="/predict" className={activeStyle}>{t('navbar.predict')}</NavLink>
            <NavLink to="/history" className={activeStyle}>{t('navbar.history')}</NavLink>
            <NavLink to="/about" className={activeStyle}>{t('navbar.about')}</NavLink>
            <NavLink to="/contact" className={activeStyle}>{t('navbar.contact')}</NavLink>
            <LanguageSwitcher />
          </div>

          {/* Action Button - Neon Glow */}
          <div className="hidden md:block">
            <Link 
              to="/predict" 
              className="bg-leaf hover:bg-green-700 text-white font-bold px-6 py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 btn-glow-emerald"
            >
              Analyze Leaf
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 shadow-lg">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 text-center flex flex-col items-center">
            <NavLink 
              to="/" 
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `block px-3 py-2 text-base font-medium w-full rounded-lg ${isActive ? 'text-leaf bg-mint-50/50' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              {t('navbar.home')}
            </NavLink>
            <NavLink 
              to="/predict" 
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `block px-3 py-2 text-base font-medium w-full rounded-lg ${isActive ? 'text-leaf bg-mint-50/50' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              {t('navbar.predict')}
            </NavLink>
            <NavLink 
              to="/history" 
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `block px-3 py-2 text-base font-medium w-full rounded-lg ${isActive ? 'text-leaf bg-mint-50/50' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              {t('navbar.history')}
            </NavLink>
            <NavLink 
              to="/about" 
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `block px-3 py-2 text-base font-medium w-full rounded-lg ${isActive ? 'text-leaf bg-mint-50/50' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              {t('navbar.about')}
            </NavLink>
            <NavLink 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `block px-3 py-2 text-base font-medium w-full rounded-lg ${isActive ? 'text-leaf bg-mint-50/50' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              {t('navbar.contact')}
            </NavLink>
            <div className="mt-4 w-full flex justify-center">
               <LanguageSwitcher />
            </div>
            <Link 
              to="/predict" 
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-block bg-leaf hover:bg-green-700 text-white font-bold px-6 py-2.5 rounded-full w-4/5 text-center shadow-md shadow-green-600/10"
            >
              Analyze Leaf
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
