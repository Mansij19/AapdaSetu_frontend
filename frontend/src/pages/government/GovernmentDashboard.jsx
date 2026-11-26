import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { 
  CORE_KPIS, 
  INCIDENTS, 
  TACTICAL_RESOURCES, 
  DISTRICT_INFO 
} from '../../services/mockData';
import DispatchModal from '../../components/government/DispatchModal';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Send, 
  Download, 
  Filter, 
  Search, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Layers, 
  Eye, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function GovernmentDashboard() {
  const { onOpenBroadcast } = useOutletContext() || {};
  const [selectedIncidentForDispatch, setSelectedIncidentForDispatch] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedHotspot, setSelectedHotspot] = useState('Bhanwarkua');
  const [activeLayers, setActiveLayers] = useState({
    heatmap: true,
    units: true,
    shelters: true,
    radar: false
  });
  const [incidentsList, setIncidentsList] = useState(INCIDENTS);
  const [searchFilter, setSearchFilter] = useState('');

  const toggleLayer = (layer) => {
    setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  const handleDispatched = (incidentId, unitName) => {
    setIncidentsList(prev => prev.map(inc => {
      if (inc.id === incidentId) {
        return { ...inc, status: 'Dispatched', assignedUnit: unitName };
      }
      return inc;
    }));
  };

  const filteredIncidents = incidentsList.filter(inc => {
    const matchesFilter = activeFilter === 'All' ? true :
      activeFilter === 'Critical' ? inc.severity === 'Critical' :
      activeFilter === 'Flood' ? inc.category === 'flood' :
      activeFilter === 'Fire' ? inc.category === 'fire' : true;
    
    const matchesSearch = inc.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      inc.location.toLowerCase().includes(searchFilter.toLowerCase()) ||
      inc.id.toLowerCase().includes(searchFilter.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="w-full flex flex-col pb-12">
      {/* 1. Command Header & Telemetry Bar */}
      <section className="px-4 sm:px-6 lg:px-8 pt-5 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Title & Mission Context */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-navy text-white text-[11px] font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[14px]">assured_workload</span>
                DDMA • DEOC INDORE
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-100 text-emergency-red-dark text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emergency-red animate-pulse"></span>
                Demo Civic Data Mode • Simulation
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700 text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[13px]">cloud_sync</span>
                Node {DISTRICT_INFO.deocCode} • Synced Live
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-2 pt-0.5">
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy tracking-tight">
                Disaster Response Command Center
              </h1>
              <span className="text-sm font-semibold text-slate-400 hidden md:inline">
                (आपदा प्रतिसाद नियंत्रण केंद्र)
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              Authorized real-time monitoring, unit triage, and cross-departmental coordination across Indore Municipal Corporation (IMC) and district blocks.
            </p>
          </div>

          {/* Tactical Command Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={onOpenBroadcast}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emergency-red text-white text-xs font-bold shadow-md hover:bg-emergency-red-dark transition-all"
            >
              <span className="material-symbols-outlined text-[16px]">campaign</span>
              <span>Broadcast Advisory</span>
            </button>
            <button
              onClick={() => setSelectedIncidentForDispatch(INCIDENTS[0])}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy text-white text-xs font-bold shadow-xs hover:bg-navy-dark transition-all"
            >
              <span className="material-symbols-outlined text-[16px]">near_me</span>
              <span>Dispatch QRT</span>
            </button>
            <button
              onClick={() => alert('SitRep Export generated: SitRep-IND-2025-1014.pdf ready for download.')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-navy text-xs font-bold hover:bg-slate-200 transition-all border border-slate-200"
            >
              <span className="material-symbols-outlined text-[16px]">description</span>
              <span>Export SitRep</span>
            </button>
          </div>
        </div>

        {/* Quick Status Banner Pill */}
        <div className="mt-4 p-3 rounded-xl bg-slate-100/90 border border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shadow-xs"></span>
              <span className="font-bold text-navy">STATE: {DISTRICT_INFO.currentThreatLevel}</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">{DISTRICT_INFO.activeSDRFBattalion}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">{DISTRICT_INFO.riverStatus}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <span className="material-symbols-outlined text-[16px] text-navy">verified_user</span>
            <span>Control Authority: Collectorate Indore | Officer-in-Charge: DEOC Desk 01</span>
          </div>
        </div>
      </section>

      {/* 2. 6 Operational KPI Cards */}
      <section className="px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {CORE_KPIS.map((kpi) => (
            <div
              key={kpi.id}
              className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  {kpi.label}
                </span>
                <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                  kpi.type === 'critical' ? 'bg-red-100 text-emergency-red' :
                  kpi.type === 'warning' ? 'bg-amber/15 text-amber' :
                  kpi.type === 'success' ? 'bg-emerald-100 text-green' : 'bg-slate-100 text-navy'
                }`}>
                  <span className="material-symbols-outlined text-[15px]">
                    {kpi.type === 'critical' ? 'warning' : kpi.type === 'warning' ? 'holiday_village' : 'analytics'}
                  </span>
                </span>
              </div>
              <div className="mt-2">
                <div className={`font-display font-extrabold text-2xl tracking-tight leading-none ${
                  kpi.type === 'critical' ? 'text-emergency-red' : 'text-navy'
                }`}>
                  {kpi.value}
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 mt-1.5">
                  {kpi.type === 'critical' ? (
                    <span className="text-emergency-red font-extrabold">{kpi.change}</span>
                  ) : (
                    <span>{kpi.change}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Main Operational Workspace: Two-Column Command Cockpit */}
      <section className="px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT COLUMN: Incident Triage Stream (~40% = 5 cols on lg) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emergency-red animate-pulse"></span>
                  <h2 className="font-display font-bold text-base text-navy">
                    Live Incident Queue ({filteredIncidents.length})
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-slate-400">Auto-refresh 5s</span>
              </div>

              {/* Search & Filter Chips */}
              <div className="space-y-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Filter incidents by ward, tag, id..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-navy"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-semibold">
                  {['All', 'Critical', 'Flood', 'Fire'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveFilter(tab)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                        activeFilter === tab
                          ? 'bg-navy text-white shadow-2xs'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Incidents Stream Cards */}
            <div className="p-3 overflow-y-auto max-h-[580px] space-y-3 divide-y divide-slate-100">
              {filteredIncidents.map((inc) => (
                <div
                  key={inc.id}
                  className={`pt-3 first:pt-0 p-3 rounded-xl transition-all space-y-2.5 border ${
                    selectedHotspot === inc.location.split(',')[0]
                      ? 'border-navy bg-slate-50/70 shadow-xs'
                      : 'border-slate-100 hover:border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-bold text-slate-500">{inc.id}</span>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                        inc.severity === 'Critical' ? 'bg-red-100 text-emergency-red' :
                        inc.severity === 'High' ? 'bg-amber/15 text-amber' : 'bg-slate-100 text-navy'
                      }`}>
                        {inc.severity}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {inc.timeAgo}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-sm text-navy leading-snug">
                      {inc.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {inc.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                    <MapPin className="w-3 h-3 text-emergency-red shrink-0" />
                    <span className="truncate">{inc.location}</span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <div className="text-[11px] font-semibold text-slate-600 truncate">
                      Assigned: <strong className="text-navy">{inc.assignedUnit}</strong>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => setSelectedIncidentForDispatch(inc)}
                        className="px-2.5 py-1 rounded-lg bg-navy hover:bg-navy-dark text-white text-[11px] font-bold transition-colors shadow-2xs"
                      >
                        Dispatch QRT
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-slate-100 bg-slate-50 text-center">
              <Link
                to="/government/incidents"
                className="text-xs font-bold text-navy hover:text-emergency-red transition-colors inline-flex items-center gap-1"
              >
                <span>View Full Incident Management Console</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: GIS Tactical Interactive Map (~60% = 7 cols on lg) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col overflow-hidden">
            {/* Map Command Bar */}
            <div className="p-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-navy">layers</span>
                <span className="font-display font-bold text-sm text-navy">
                  Indore District GIS Tactical View
                </span>
              </div>

              {/* Layer Toggles */}
              <div className="flex flex-wrap items-center gap-1 text-xs">
                <button
                  onClick={() => toggleLayer('heatmap')}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors ${
                    activeLayers.heatmap ? 'bg-red-100 text-emergency-red' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  Inundation Heatmap
                </button>
                <button
                  onClick={() => toggleLayer('units')}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors ${
                    activeLayers.units ? 'bg-navy text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  QRT Units
                </button>
                <button
                  onClick={() => toggleLayer('shelters')}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors ${
                    activeLayers.shelters ? 'bg-emerald-100 text-green' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  Shelters
                </button>
              </div>
            </div>

            {/* Simulated GIS Vector Map with Cartographic Vector Layers */}
            <div className="relative flex-1 bg-slate-900 min-h-[460px] overflow-hidden select-none">
              <svg className="w-full h-full min-h-[460px]" viewBox="0 0 900 550" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background Grid */}
                <rect width="900" height="550" fill="#0f172a" />
                <path d="M0 60 H900 M0 120 H900 M0 180 H900 M0 240 H900 M0 300 H900 M0 360 H900 M0 420 H900 M0 480 H900" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="3 3" />
                <path d="M80 0 V550 M160 0 V550 M240 0 V550 M320 0 V550 M400 0 V550 M480 0 V550 M560 0 V550 M640 0 V550 M720 0 V550 M800 0 V550" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="3 3" />

                {/* Lakes */}
                <ellipse cx="180" cy="450" rx="80" ry="45" fill="#0369a1" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="140" y="455" fill="#bae6fd" fontSize="10" fontWeight="bold">Bilawali Lake</text>

                <ellipse cx="650" cy="420" rx="70" ry="35" fill="#0369a1" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="1" />
                <text x="610" y="425" fill="#bae6fd" fontSize="10" fontWeight="bold">Pipliyapala Lake</text>

                {/* River Kahn trace */}
                <path d="M60 520 Q240 420 310 320 T520 240 T720 120 T860 40" stroke="#0284c7" strokeWidth="14" opacity="0.65" fill="none" />
                <path d="M60 520 Q240 420 310 320 T520 240 T720 120 T860 40" stroke="#38bdf8" strokeWidth="3" opacity="0.85" fill="none" />
                <text x="540" y="225" fill="#7dd3fc" fontSize="11" fontWeight="bold">Kahn River Basin</text>

                {/* Highways (A.B. Road, Eastern Ring Road, Bypass) */}
                <path d="M340 20 L420 530" stroke="#475569" strokeWidth="6" opacity="0.75" />
                <text x="350" y="40" fill="#94a3b8" fontSize="9" fontWeight="bold">A.B. Road</text>

                <path d="M140 280 L840 340" stroke="#475569" strokeWidth="5" opacity="0.7" />
                <text x="760" y="335" fill="#94a3b8" fontSize="9" fontWeight="bold">Eastern Ring Road</text>

                {/* Inundation Heatmap Radial Zones */}
                {activeLayers.heatmap && (
                  <g>
                    <circle cx="300" cy="340" r="75" fill="#f43f5e" fillOpacity="0.25" />
                    <circle cx="300" cy="340" r="35" fill="#f43f5e" fillOpacity="0.45" />
                    <circle cx="510" cy="240" r="50" fill="#f59e0b" fillOpacity="0.25" />
                    <circle cx="410" cy="170" r="45" fill="#f59e0b" fillOpacity="0.2" />
                  </g>
                )}

                {/* Moving Unit Dispatch Route Path (SDRF to Bhanwarkua) */}
                {activeLayers.units && (
                  <g>
                    <path d="M580 290 Q440 310 300 340" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 4" fill="none" opacity="0.9" />
                    {/* SDRF Boat Pin */}
                    <circle cx="440" cy="315" r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
                    <text x="452" y="320" fill="#e0f2fe" fontSize="10" fontWeight="bold">SDRF Boat-03 (En Route)</text>
                  </g>
                )}
              </svg>

              {/* Hotspot 1: Bhanwarkua (Critical L-1) */}
              <div 
                className="absolute top-[58%] left-[32%] cursor-pointer group"
                onClick={() => setSelectedHotspot('Bhanwarkua')}
              >
                <div className="relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-red-400 opacity-75"></span>
                  <div className="w-8 h-8 rounded-full bg-emergency-red text-white flex items-center justify-center shadow-lg border-2 border-white">
                    <span className="material-symbols-outlined text-[16px]">warning</span>
                  </div>
                </div>

                {/* Pinned Tactical Popover */}
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 bg-navy/95 backdrop-blur-md text-white p-2.5 rounded-xl shadow-xl border border-slate-700 w-56 space-y-1 z-20 pointer-events-none">
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-red-400 uppercase">Critical (L-1) • Bhanwarkua</span>
                    <span className="font-mono">INC-IND-4091</span>
                  </div>
                  <div className="text-xs font-bold leading-tight">Navlakha Bus Station Waterlogging</div>
                  <div className="text-[10px] text-slate-300">Water Depth: 4.5ft • 5 Stranded</div>
                </div>
              </div>

              {/* Hotspot 2: Palasia Arc Flash */}
              <div 
                className="absolute top-[42%] left-[55%] cursor-pointer group"
                onClick={() => setSelectedHotspot('Palasia')}
              >
                <div className="w-7 h-7 rounded-full bg-amber text-white flex items-center justify-center shadow-md border-2 border-white group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[15px]">bolt</span>
                </div>
                <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-navy text-white text-[10px] font-bold px-2 py-0.5 rounded whitespace-nowrap shadow-md z-20">
                  Palasia Transformer
                </div>
              </div>

              {/* Relief Shelter 1: Holkar Science College */}
              {activeLayers.shelters && (
                <div className="absolute top-[52%] left-[44%] cursor-pointer group">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md border-2 border-white group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[15px]">holiday_village</span>
                  </div>
                  <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-navy text-white text-[10px] font-bold px-2 py-0.5 rounded whitespace-nowrap shadow-md z-20">
                    Holkar Science College Shelter (180 Vacant)
                  </div>
                </div>
              )}

              {/* Hospital 1: MY Hospital */}
              {activeLayers.shelters && (
                <div className="absolute top-[46%] left-[63%] cursor-pointer group">
                  <div className="w-7 h-7 rounded-full bg-navy text-white flex items-center justify-center shadow-md border-2 border-white group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[15px]">local_hospital</span>
                  </div>
                  <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-navy text-white text-[10px] font-bold px-2 py-0.5 rounded whitespace-nowrap shadow-md z-20">
                    MY Hospital Trauma Center
                  </div>
                </div>
              )}

              {/* Floating Map Legend Overlay */}
              <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-3 text-[11px] font-semibold text-slate-300">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emergency-red"></span> L-1 Critical</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber"></span> High Hazard</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Shelter</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-400"></span> QRT Unit</span>
              </div>
            </div>

            {/* Bottom Telemetry Ribbon under Map */}
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-4">
                <div>Active Heatmap Sectors: <strong className="text-navy">3 High-Risk</strong></div>
                <div>•</div>
                <div>Avg QRT Mobilization Time: <strong className="text-emerald-700">7.4 mins</strong></div>
              </div>
              <Link
                to="/government/map"
                className="text-navy font-bold hover:text-emergency-red transition-colors flex items-center gap-1"
              >
                <span>Full Screen GIS Console</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Lower Tactical Analytics: 3 Structured Grid Columns */}
      <section className="px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Panel A: 24-Hour Incident Volume Graph */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-navy text-[18px]">stacked_bar_chart</span>
                <h3 className="font-display font-bold text-sm text-navy">24-Hour Incident Surge Curve</h3>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">Today IST</span>
            </div>

            {/* Simulated SVG Bar Chart */}
            <div className="h-40 w-full pt-3">
              <svg className="w-full h-full" viewBox="0 0 300 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="100" x2="300" y2="100" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="0" y1="60" x2="300" y2="60" stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="2 2" />
                
                {/* Bars */}
                <rect x="15" y="80" width="18" height="20" rx="3" fill="#cbd5e1" />
                <text x="17" y="115" fontSize="8" fill="#64748b">00:00</text>

                <rect x="50" y="85" width="18" height="15" rx="3" fill="#cbd5e1" />
                <text x="52" y="115" fontSize="8" fill="#64748b">04:00</text>

                <rect x="85" y="65" width="18" height="35" rx="3" fill="#cbd5e1" />
                <text x="87" y="115" fontSize="8" fill="#64748b">08:00</text>

                <rect x="120" y="45" width="18" height="55" rx="3" fill="#94a3b8" />
                <text x="122" y="115" fontSize="8" fill="#64748b">11:00</text>

                {/* Surge Peak Bars */}
                <rect x="155" y="20" width="18" height="80" rx="3" fill="#E15B45" />
                <text x="157" y="115" fontSize="8" fill="#E15B45" fontWeight="bold">14:00</text>

                <rect x="190" y="30" width="18" height="70" rx="3" fill="#173B64" />
                <text x="192" y="115" fontSize="8" fill="#173B64" fontWeight="bold">16:00*</text>

                {/* Projected */}
                <rect x="225" y="55" width="18" height="45" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeDasharray="2 2" />
                <text x="227" y="115" fontSize="8" fill="#64748b">18:00</text>

                <rect x="260" y="70" width="18" height="30" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeDasharray="2 2" />
                <text x="262" y="115" fontSize="8" fill="#64748b">20:00</text>
              </svg>
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              Peak surge observed at 14:00 IST (+18 calls/hr) due to Khan river weir overflow.
            </div>
          </div>

          {/* Panel B: Disaster Category Breakdown */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-navy text-[18px]">pie_chart</span>
                <h3 className="font-display font-bold text-sm text-navy">Hazard Category Triage</h3>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">42 Total</span>
            </div>

            <div className="flex items-center justify-center py-2">
              <svg className="w-32 h-32" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="35" fill="none" stroke="#e2e8f0" strokeWidth="16" />
                {/* Flooding: 45% */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="#173B64" strokeWidth="16" strokeDasharray="99 220" strokeDashoffset="0" />
                {/* Fire & Electric: 24% */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="#E15B45" strokeWidth="16" strokeDasharray="53 220" strokeDashoffset="-99" />
                {/* Structural: 17% */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="#D69E36" strokeWidth="16" strokeDasharray="37 220" strokeDashoffset="-152" />
                {/* Other: 14% */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="#24856B" strokeWidth="16" strokeDasharray="31 220" strokeDashoffset="-189" />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-navy"></span>
                <span className="text-slate-600">Waterlogging: <strong>45%</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emergency-red"></span>
                <span className="text-slate-600">Electrical: <strong>24%</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber"></span>
                <span className="text-slate-600">Structural: <strong>17%</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-green"></span>
                <span className="text-slate-600">Medical / SOS: <strong>14%</strong></span>
              </div>
            </div>
          </div>

          {/* Panel C: Tactical Resource Logistics */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-navy text-[18px]">local_shipping</span>
                <h3 className="font-display font-bold text-sm text-navy">Tactical Fleet Readiness</h3>
              </div>
              <Link to="/government/resources" className="text-[11px] font-bold text-navy hover:underline">
                Manage →
              </Link>
            </div>

            <div className="space-y-3 pt-1">
              {TACTICAL_RESOURCES.slice(0, 4).map((r) => (
                <div key={r.id} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{r.name.split('(')[0]}</span>
                    <span>{r.deployed} / {r.total} Active</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-navy rounded-full"
                      style={{ width: `${(r.deployed / r.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
              <span>Reserve Capacity: <strong>32% Available</strong></span>
              <span className="text-emerald-700 font-bold">Readiness: High</span>
            </div>
          </div>
        </div>
      </section>

      {/* Dispatch Modal */}
      <DispatchModal
        isOpen={!!selectedIncidentForDispatch}
        incident={selectedIncidentForDispatch}
        onClose={() => setSelectedIncidentForDispatch(null)}
        onDispatched={handleDispatched}
      />
    </div>
  );
}
