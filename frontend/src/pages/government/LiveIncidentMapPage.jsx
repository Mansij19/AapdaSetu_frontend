import React, { useState } from 'react';
import { INCIDENTS, SHELTERS, DISTRICT_INFO } from '../../services/mockData';
import DispatchModal from '../../components/government/DispatchModal';
import { 
  Layers, 
  MapPin, 
  Search, 
  Filter, 
  ShieldAlert, 
  Navigation, 
  Phone, 
  Clock, 
  Send,
  Eye,
  Sliders,
  CheckCircle2,
  Compass
} from 'lucide-react';

export default function LiveIncidentMapPage() {
  const [activeLayers, setActiveLayers] = useState({
    heatmap: true,
    qrtUnits: true,
    shelters: true,
    weirs: true,
  });
  const [selectedIncident, setSelectedIncident] = useState(INCIDENTS[0]);
  const [dispatchModalOpen, setDispatchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleLayer = (layer) => {
    setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  const filteredIncidents = INCIDENTS.filter(i => 
    i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full flex flex-col h-[calc(100vh-68px)] relative overflow-hidden bg-slate-900">
      {/* Top Floating Controls Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* Search & Location Bar */}
        <div className="flex items-center gap-2 pointer-events-auto bg-white/95 backdrop-blur-md p-1.5 rounded-2xl shadow-lg border border-slate-200">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search map hotspots, units, wards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 border border-slate-200 w-48 sm:w-64 focus:outline-none focus:bg-white text-slate-800"
            />
          </div>

          <div className="h-5 w-px bg-slate-200 hidden sm:block"></div>

          <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-navy px-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Indore GIS Core</span>
          </div>
        </div>

        {/* Layer Toggle Pills */}
        <div className="flex items-center gap-1.5 pointer-events-auto bg-slate-900/90 backdrop-blur-md p-1.5 rounded-2xl shadow-lg border border-slate-700 text-xs text-white">
          <button
            onClick={() => toggleLayer('heatmap')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              activeLayers.heatmap ? 'bg-emergency-red text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Flood Inundation
          </button>
          <button
            onClick={() => toggleLayer('qrtUnits')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              activeLayers.qrtUnits ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Active QRTs (18)
          </button>
          <button
            onClick={() => toggleLayer('shelters')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              activeLayers.shelters ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Shelters (32)
          </button>
        </div>
      </div>

      {/* Main Full GIS Canvas */}
      <div className="w-full h-full relative">
        <svg className="w-full h-full" viewBox="0 0 1200 700" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background Grid */}
          <rect width="1200" height="700" fill="#0f172a" />
          <path d="M0 70 H1200 M0 140 H1200 M0 210 H1200 M0 280 H1200 M0 350 H1200 M0 420 H1200 M0 490 H1200 M0 560 H1200 M0 630 H1200" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="4 4" />
          <path d="M100 0 V700 M200 0 V700 M300 0 V700 M400 0 V700 M500 0 V700 M600 0 V700 M700 0 V700 M800 0 V700 M900 0 V700 M1000 0 V700 M1100 0 V700" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="4 4" />

          {/* Lakes / Water Basins */}
          <ellipse cx="240" cy="560" rx="110" ry="60" fill="#0369a1" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="190" y="565" fill="#bae6fd" fontSize="11" fontWeight="bold">Bilawali Lake Weir</text>

          <ellipse cx="900" cy="520" rx="90" ry="45" fill="#0369a1" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="1" />
          <text x="850" y="525" fill="#bae6fd" fontSize="11" fontWeight="bold">Pipliyapala Regional Lake</text>

          {/* Major River Kahn trace with gradient */}
          <path d="M80 660 Q320 540 400 420 T680 300 T950 150 T1140 50" stroke="#0284c7" strokeWidth="18" opacity="0.65" fill="none" />
          <path d="M80 660 Q320 540 400 420 T680 300 T950 150 T1140 50" stroke="#38bdf8" strokeWidth="4" opacity="0.9" fill="none" />
          <text x="700" y="280" fill="#7dd3fc" fontSize="12" fontWeight="bold" opacity="0.8">Khan River Channel (Water Level: 92% Alert)</text>

          {/* Major Highway Arteries */}
          <path d="M460 30 L560 670" stroke="#475569" strokeWidth="7" opacity="0.75" />
          <text x="475" y="60" fill="#94a3b8" fontSize="10" fontWeight="bold">A.B. Road Corridor</text>

          <path d="M180 360 L1100 430" stroke="#475569" strokeWidth="6" opacity="0.75" />
          <text x="1000" y="425" fill="#94a3b8" fontSize="10" fontWeight="bold">Eastern Ring Road</text>

          {/* Inundation Heatmaps */}
          {activeLayers.heatmap && (
            <g>
              {/* Bhanwarkua */}
              <circle cx="410" cy="440" r="95" fill="#f43f5e" fillOpacity="0.3" />
              <circle cx="410" cy="440" r="45" fill="#f43f5e" fillOpacity="0.5" />
              {/* Palasia */}
              <circle cx="670" cy="310" r="70" fill="#f59e0b" fillOpacity="0.25" />
              {/* Rajwada */}
              <circle cx="530" cy="220" r="60" fill="#f59e0b" fillOpacity="0.2" />
            </g>
          )}

          {/* Boat Route Telemetry */}
          {activeLayers.qrtUnits && (
            <g>
              <path d="M780 380 Q600 400 410 440" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 4" fill="none" opacity="0.85" />
              <circle cx="590" cy="405" r="8" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
              <text x="605" y="410" fill="#bae6fd" fontSize="11" fontWeight="bold">SDRF Rescue Boat-03 (ETA 4m)</text>
            </g>
          )}
        </svg>

        {/* Hotspots / Interactive Incident Markers */}
        {filteredIncidents.map((inc, idx) => {
          // Pre-mapped visual offsets
          const positions = [
            { top: '62%', left: '34%' },
            { top: '44%', left: '56%' },
            { top: '60%', left: '38%' },
            { top: '31%', left: '44%' },
            { top: '74%', left: '75%' },
            { top: '22%', left: '68%' },
          ];
          const pos = positions[idx % positions.length];
          const isSelected = selectedIncident?.id === inc.id;

          return (
            <div
              key={inc.id}
              style={{ top: pos.top, left: pos.left }}
              onClick={() => setSelectedIncident(inc)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 group"
            >
              <div className="relative flex items-center justify-center">
                {inc.severity === 'Critical' && (
                  <span className="animate-ping absolute inline-flex h-9 w-9 rounded-full bg-red-400 opacity-75"></span>
                )}
                <div className={`w-9 h-9 rounded-full shadow-xl flex items-center justify-center border-2 border-white transition-transform ${
                  isSelected ? 'scale-125 ring-4 ring-white/50' : 'group-hover:scale-110'
                } ${
                  inc.severity === 'Critical' ? 'bg-emergency-red text-white' :
                  inc.severity === 'High' ? 'bg-amber text-white' : 'bg-navy text-white'
                }`}>
                  <span className="material-symbols-outlined text-[18px]">
                    {inc.category === 'flood' ? 'flood' : inc.category === 'fire' ? 'bolt' : 'warning'}
                  </span>
                </div>
              </div>
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-navy/95 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow whitespace-nowrap pointer-events-none">
                {inc.id} • {inc.type}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Right Floating Incident Inspection Drawer */}
      {selectedIncident && (
        <div className="absolute bottom-4 right-4 z-20 max-w-sm w-full bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200 p-5 space-y-4 animate-in slide-in-from-bottom duration-200">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs font-bold text-slate-500">{selectedIncident.id}</span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                  selectedIncident.severity === 'Critical' ? 'bg-red-100 text-emergency-red' : 'bg-amber/15 text-amber'
                }`}>
                  {selectedIncident.severity}
                </span>
              </div>
              <h3 className="font-display font-bold text-base text-navy mt-1 leading-snug">
                {selectedIncident.title}
              </h3>
            </div>
            <button
              onClick={() => setSelectedIncident(null)}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1.5">
            <div className="text-slate-700">Location: <strong>{selectedIncident.location}</strong></div>
            <div className="text-slate-500 font-mono text-[11px]">{selectedIncident.coordinates}</div>
            <div className="text-slate-600 line-clamp-2">{selectedIncident.description}</div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
            <div>
              <span className="text-slate-500 text-[11px] block">Unit Assigned:</span>
              <span className="font-bold text-navy">{selectedIncident.assignedUnit}</span>
            </div>
            <button
              onClick={() => setDispatchModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs shadow-xs transition-colors"
            >
              Reassign QRT →
            </button>
          </div>
        </div>
      )}

      {/* Floating Legend */}
      <div className="absolute bottom-4 left-4 z-20 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-700 text-xs text-slate-300 space-y-1.5 hidden sm:block">
        <div className="font-bold text-white text-[11px] uppercase tracking-wider">Tactical Legend</div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emergency-red"></span>
          <span>Critical L-1 Incident</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber"></span>
          <span>High Hazard (Transformer/Wall)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
          <span>Active SDRF Boat Squadron</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>Designated Safe Shelter</span>
        </div>
      </div>

      {/* Dispatch Modal */}
      <DispatchModal
        isOpen={dispatchModalOpen}
        incident={selectedIncident}
        onClose={() => setDispatchModalOpen(false)}
      />
    </div>
  );
}
