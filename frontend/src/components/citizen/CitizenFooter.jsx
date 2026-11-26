import React from 'react';
import { Link } from 'react-router-dom';

export default function CitizenFooter() {
  return (
    <footer className="bg-white border-t border-slate-200/80 mt-16">
      <div className="max-w-[1240px] mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-navy flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-[16px]">shield_with_heart</span>
          </div>
          <span className="font-display font-bold text-navy">AapdaSetu</span>
          <span className="text-slate-300">|</span>
          <span className="text-xs">Indore District Administration &amp; MP-SDRF</span>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-navy">
          <span>Emergency Helplines:</span>
          <a className="hover:text-emergency-red transition-colors" href="tel:1077">
            District 1077
          </a>
          <a className="hover:text-emergency-red transition-colors" href="tel:112">
            SOS 112
          </a>
          <a className="hover:text-emergency-red transition-colors" href="tel:108">
            Ambulance 108
          </a>
          <Link to="/government" className="text-slate-500 hover:text-navy hover:underline">
            Government Portal
          </Link>
        </div>

        <div className="text-xs text-slate-400">
          Demo Civic Data Mode • © {new Date().getFullYear()} Indore District
        </div>
      </div>
    </footer>
  );
}
