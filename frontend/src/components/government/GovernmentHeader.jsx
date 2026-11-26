import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Clock, 
  Bell, 
  Menu, 
  ExternalLink, 
  ShieldCheck, 
  User,
  Radio
} from 'lucide-react';
import { DISTRICT_INFO } from '../../services/mockData';

export default function GovernmentHeader({ onToggleMobile, onBroadcastClick }) {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST';
      setCurrentTime(`${dateStr} | ${timeStr}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 right-0 z-40 h-[68px] bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Toggle & Location Pill */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onToggleMobile}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Location Dropdown Pill */}
        <div className="relative shrink-0">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-navy text-xs font-bold hover:bg-slate-200 transition-colors"
          >
            <span className="material-symbols-outlined text-emergency-red text-[16px]">location_on</span>
            <span>Indore, MP</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative flex-1 hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search disaster sectors, units, alerts (Ctrl+K)..."
            className="w-full pl-9 pr-12 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-navy focus:bg-white"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-bold bg-slate-200 border border-slate-300 rounded text-slate-500">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Telemetry & Actions */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Operational Status Pill */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/80">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs text-navy font-bold">Operational</span>
          <span className="text-slate-300 text-xs">•</span>
          <span className="text-xs text-slate-500 font-semibold">{DISTRICT_INFO.deocCode}</span>
        </div>

        {/* Live Clock */}
        <div className="hidden md:flex items-center gap-1.5 text-slate-500 text-xs font-semibold border-x border-slate-200 px-3">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>{currentTime || '14 Oct 2025 | 15:42 IST'}</span>
        </div>

        {/* Broadcast Alert Quick Trigger */}
        <button
          onClick={onBroadcastClick}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emergency-red hover:bg-emergency-red-dark text-white text-xs font-bold shadow-xs transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">campaign</span>
          <span>Broadcast Advisory</span>
        </button>

        {/* Notifications Icon with Badge */}
        <div className="relative">
          <button className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
          <span className="absolute top-1 right-1 w-4 h-4 bg-emergency-red text-white rounded-full text-[10px] flex items-center justify-center font-bold">
            4
          </span>
        </div>

        {/* Officer Avatar & Portal Link */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold">
            RV
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs text-navy font-bold leading-tight">
              Dr. Rajesh Verma
            </span>
            <span className="text-[10px] text-slate-500 font-medium">
              District Nodal Officer
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
