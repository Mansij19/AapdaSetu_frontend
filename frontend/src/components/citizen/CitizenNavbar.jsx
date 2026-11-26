import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldAlert, 
  PhoneCall, 
  Menu, 
  X, 
  ExternalLink, 
  AlertCircle,
  Home,
  LifeBuoy,
  ClipboardList,
  Package,
  User,
  Shield
} from 'lucide-react';

export default function CitizenNavbar({ onEmergencyClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/citizen' },
    { name: 'Report Emergency', path: '/citizen/report' },
    { name: 'Find Help', path: '/citizen/find-help' },
    { name: 'My Reports', path: '/citizen/my-reports' },
    { name: 'Resource Request', path: '/citizen/request-resources' },
    { name: 'Profile', path: '/citizen/profile' },
  ];

  const isActive = (path) => {
    if (path === '/citizen') return location.pathname === '/citizen';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand / Logo */}
        <Link to="/citizen" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-lg bg-navy flex items-center justify-center text-white shadow-xs group-hover:bg-navy-dark transition-colors">
            <span className="material-symbols-outlined text-[20px]">shield_with_heart</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg text-navy leading-none tracking-tight">
              AapdaSetu
            </span>
            <span className="text-[11px] font-semibold text-slate-500 leading-tight">
              Indore District Portal
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-600">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-1.5 rounded-lg transition-colors text-xs font-semibold ${
                  active
                    ? 'bg-slate-100 text-navy font-bold'
                    : 'hover:bg-slate-50 hover:text-navy text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Switch to Government Command Portal button */}
          <Link
            to="/government"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-navy text-slate-700 hover:text-navy text-xs font-semibold bg-slate-50 hover:bg-slate-100 transition-colors"
            title="Switch to Disaster Response Command Center"
          >
            <Shield className="w-3.5 h-3.5 text-navy" />
            <span>Gov Portal</span>
          </Link>

          {/* Quick Telephone Helpline */}
          <a
            href="tel:1077"
            className="hidden sm:flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-emergency-red bg-slate-50 border border-slate-200/80 px-2.5 py-1.5 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[15px] text-emergency-red">call</span>
            <span>1077 / 112</span>
          </a>

          {/* Prominent Red CTA */}
          <Link
            to="/citizen/report"
            className="inline-flex items-center gap-1.5 bg-emergency-red hover:bg-emergency-red-dark text-white text-xs sm:text-sm font-bold px-3.5 sm:px-4 py-2 rounded-lg shadow-sm transition-colors active:scale-98"
          >
            <span className="material-symbols-outlined text-[18px]">emergency</span>
            <span>Report Emergency</span>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-150">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs font-medium text-slate-500">
            <span>Navigation Menu</span>
            <Link
              to="/government"
              onClick={() => setMobileMenuOpen(false)}
              className="text-navy font-bold flex items-center gap-1 text-xs hover:underline"
            >
              <Shield className="w-3.5 h-3.5" />
              Switch to Gov Command Portal →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-semibold ${
                  isActive(link.path)
                    ? 'bg-navy text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                }`}
              >
                <span>{link.name}</span>
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Emergency Helplines:</span>
            <div className="flex items-center gap-2 font-bold text-emergency-red">
              <a href="tel:1077" className="underline">1077 (Flood)</a>
              <span>•</span>
              <a href="tel:112" className="underline">112 (SOS)</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
