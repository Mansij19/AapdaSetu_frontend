import React from 'react';
import { X, ShieldAlert, AlertTriangle, MapPin, ExternalLink } from 'lucide-react';
import { ACTIVE_ALERT } from '../../services/mockData';

export default function AdvisoryModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-navy to-navy-dark text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber/20 border border-amber/30 flex items-center justify-center text-amber">
              <AlertTriangle className="w-5 h-5 text-amber" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base leading-tight">
                Indore Urban Flood Evacuation SOP
              </h3>
              <p className="text-[11px] text-slate-300 font-medium">
                Official DDMA & DEOC Advisory • Active Alert
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close advisory"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-sm text-slate-600">
          <div className="p-3 rounded-xl bg-amber/10 border border-amber/20 text-amber-900 text-xs font-medium flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-amber shrink-0 mt-0.5" />
            <span>
              <strong>Orange Alert Status:</strong> Khan & Saraswati River channels are approaching high-tide alert markers.
            </span>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
              <h4 className="font-bold text-navy text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emergency-red" /> 1. Low-Lying Vulnerable Zones
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Residents within 200m of Khan or Saraswati river channels (Palasia, Bhanwarkua, Sanyogita Ganj) should keep essential documents in waterproof packs and prepare for voluntary relocation.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
              <h4 className="font-bold text-navy text-xs uppercase tracking-wider mb-1">
                2. Subway & Traffic Closures
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bhanwarkua Junction pedestrian subway is closed due to 3.5ft water accumulation. Use Eastern Ring Road Sector C diversion. Avoid low underpasses in Palasia.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
              <h4 className="font-bold text-navy text-xs uppercase tracking-wider mb-1">
                3. Open 24/7 Relief Shelters
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Holkar Science College Shelter (180 vacant beds) and Nehru Stadium Hall are operational with dry rations, clean RO water, and emergency medical staff.
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>District Control Room: <strong className="text-navy">1077</strong></span>
            <span>Emergency Services: <strong className="text-emergency-red">112</strong></span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-medium">Demo Civic Data Mode</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-navy hover:bg-navy-dark text-white text-xs font-bold transition-colors shadow-sm"
          >
            Understood & Acknowledged
          </button>
        </div>
      </div>
    </div>
  );
}
