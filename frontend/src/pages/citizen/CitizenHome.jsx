import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CitizenNavbar from '../../components/citizen/CitizenNavbar';
import CitizenFooter from '../../components/citizen/CitizenFooter';
import AdvisoryModal from '../../components/citizen/AdvisoryModal';
import { VERIFIED_UPDATES, SAFETY_GUIDES, SHELTERS } from '../../services/mockData';

export default function CitizenHome() {
  const [advisoryOpen, setAdvisoryOpen] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [hoveredFacility, setHoveredFacility] = useState(null);

  // Take first 3 nearby facilities matching design
  const nearbyFacilities = SHELTERS.slice(0, 3);

  return (
    <div className="min-h-screen bg-surface flex flex-col antialiased">
      <CitizenNavbar />

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12 sm:space-y-14">
        {/* 2. Spacious Two-Column Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-2">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-navy text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-green animate-pulse"></span>
              Indore District • Civic Relief Network
            </div>
            
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-navy tracking-tight leading-[1.1]">
              Your Safety, <span className="text-emergency-red">Our Priority.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Report emergencies in seconds, locate nearby relief shelters, and stay informed with verified Indore district alerts.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/citizen/report"
                className="inline-flex items-center justify-center gap-2 bg-emergency-red hover:bg-emergency-red-dark text-white font-bold px-6 py-3 rounded-lg shadow-sm transition-colors text-sm"
              >
                <span className="material-symbols-outlined text-[20px]">emergency</span>
                <span>Report Emergency</span>
              </Link>

              <Link
                to="/citizen/find-help"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-navy border border-slate-300 font-bold px-6 py-3 rounded-lg transition-colors text-sm shadow-2xs"
              >
                <span className="material-symbols-outlined text-[20px]">explore</span>
                <span>Find Nearby Help</span>
              </Link>
            </div>

            <div className="pt-2 flex items-center gap-6 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>DEOC Control Active</span>
              </div>
              <div>•</div>
              <div>Toll-free Hotline: <strong className="text-navy font-bold">1077</strong></div>
              <div>•</div>
              <div>SOS Police: <strong className="text-navy font-bold">112</strong></div>
            </div>
          </div>

          {/* Right Column: Geographic Map / Preparedness Visual */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4">
              <div className="relative rounded-xl overflow-hidden h-[260px] sm:h-[300px] bg-slate-900">
                {/* Visual Vector Grid representing Indore GIS */}
                <svg className="w-full h-full object-cover" viewBox="0 0 600 350" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="600" height="350" fill="#0f172a" />
                  {/* Grid Lines */}
                  <path d="M0 50 H600 M0 100 H600 M0 150 H600 M0 200 H600 M0 250 H600 M0 300 H600" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
                  <path d="M50 0 V350 M100 0 V350 M150 0 V350 M200 0 V350 M250 0 V350 M300 0 V350 M350 0 V350 M400 0 V350 M450 0 V350 M500 0 V350 M550 0 V350" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
                  
                  {/* River Kahn trace */}
                  <path d="M40 320 Q120 280 180 210 T320 170 T440 90 T560 30" fill="none" stroke="#0284c7" strokeWidth="6" opacity="0.75" />
                  <path d="M40 320 Q120 280 180 210 T320 170 T440 90 T560 30" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.9" />
                  
                  {/* Arterial Roads */}
                  <path d="M220 20 L280 340" stroke="#e2e8f0" strokeWidth="3" opacity="0.4" />
                  <path d="M80 160 L520 220" stroke="#e2e8f0" strokeWidth="2.5" opacity="0.3" />
                  <circle cx="280" cy="180" r="140" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />

                  {/* High Inundation Zones */}
                  <circle cx="200" cy="220" r="45" fill="#f43f5e" fillOpacity="0.2" />
                  <circle cx="200" cy="220" r="15" fill="#f43f5e" fillOpacity="0.4" />
                  
                  {/* Hotspots */}
                  <circle cx="200" cy="220" r="6" fill="#ef4444" />
                  <text x="212" y="224" fill="#ffffff" fontSize="11" fontWeight="bold">Bhanwarkua (L-1)</text>

                  <circle cx="340" cy="165" r="5" fill="#eab308" />
                  <text x="352" y="169" fill="#ffffff" fontSize="11" fontWeight="bold">Palasia Square</text>

                  <circle cx="250" cy="120" r="5" fill="#10b981" />
                  <text x="262" y="124" fill="#ffffff" fontSize="11" fontWeight="bold">Rajwada Fort</text>

                  <circle cx="420" cy="190" r="5" fill="#3b82f6" />
                  <text x="432" y="194" fill="#ffffff" fontSize="11" fontWeight="bold">Nehru Stadium Hall</text>
                </svg>

                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent pointer-events-none"></div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-lg shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold text-navy">
                    <span className="w-2 h-2 rounded-full bg-green animate-pulse"></span>
                    <span>Indore Sector GIS • Live Telemetry</span>
                  </div>
                  <span className="text-xs text-slate-500 font-semibold">32 Active Relief Points</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. One Compact Official Emergency Alert Banner */}
        <section id="alert-banner">
          <div className="bg-white rounded-xl border border-amber/40 shadow-sm px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-l-amber">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber/15 text-amber font-extrabold text-xs uppercase tracking-wider shrink-0 w-fit">
                <span className="material-symbols-outlined text-[15px]">warning</span>
                Orange Alert
              </span>
              <p className="text-sm text-slate-700">
                <strong className="text-navy">Flash Flooding & Heavy Rainfall Warning (Khan River Basin):</strong>{' '}
                Avoid waterlogged underpasses in Palasia, Bhanwarkua & Rajwada.
              </p>
            </div>
            <button
              onClick={() => setAdvisoryOpen(true)}
              className="inline-flex items-center gap-1 text-sm font-bold text-navy hover:text-emergency-red shrink-0 transition-colors cursor-pointer"
            >
              <span>View Alert</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </section>

        {/* 4. Four Quick Assistance Cards */}
        <section className="space-y-6" id="assistance">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display font-bold text-2xl text-navy tracking-tight">Quick Assistance</h2>
              <p className="text-sm text-slate-500 mt-1">Immediate access to verified district relief services.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Hospitals */}
            <Link
              to="/citizen/find-help?category=hospitals"
              className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-red-50 text-emergency-red flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[22px]">local_hospital</span>
                </div>
                <h3 className="font-display font-bold text-base text-navy mb-1">Hospitals</h3>
                <p className="text-sm text-slate-500">24/7 trauma centers & emergency beds.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-navy group-hover:text-emergency-red">
                <span>Find Hospitals</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </div>
            </Link>

            {/* Shelters */}
            <Link
              to="/citizen/find-help?category=shelters"
              className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-navy flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[22px]">holiday_village</span>
                </div>
                <h3 className="font-display font-bold text-base text-navy mb-1">Shelters</h3>
                <p className="text-sm text-slate-500">Safe municipal halls with dry rations.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-navy group-hover:text-emergency-red">
                <span>View Shelters</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </div>
            </Link>

            {/* Food & Water */}
            <Link
              to="/citizen/request-resources"
              className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-green flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[22px]">water_drop</span>
                </div>
                <h3 className="font-display font-bold text-base text-navy mb-1">Food & Water</h3>
                <p className="text-sm text-slate-500">IMC water tankers & community kitchens.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-navy group-hover:text-emergency-red">
                <span>Request Supplies</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </div>
            </Link>

            {/* Emergency Contacts */}
            <a
              href="tel:1077"
              className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-amber/15 text-amber flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[22px]">call</span>
                </div>
                <h3 className="font-display font-bold text-base text-navy mb-1">Emergency Contacts</h3>
                <p className="text-sm text-slate-500">Direct lines to SDRF, Fire & 1077.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-navy group-hover:text-emergency-red">
                <span>Call 1077 / 112</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </div>
            </a>
          </div>
        </section>

        {/* 5. Large Nearby Assistance Map with Only Three Facility Previews */}
        <section className="space-y-6" id="find-help">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-2xl text-navy tracking-tight">Nearby Assistance Map</h2>
              <p className="text-sm text-slate-500 mt-1">Live locations of open shelters and trauma centers in Indore.</p>
            </div>
            <Link to="/citizen/find-help" className="text-xs font-bold text-navy hover:text-emergency-red transition-colors flex items-center gap-1">
              <span>View All 32 Indore Facilities</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Interactive Vector Map View (8 Cols) */}
            <div className="lg:col-span-8 relative min-h-[380px] bg-slate-900 overflow-hidden">
              <svg className="w-full h-full min-h-[380px]" viewBox="0 0 700 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background Grid */}
                <rect width="700" height="400" fill="#0f172a" />
                <path d="M0 80 H700 M0 160 H700 M0 240 H700 M0 320 H700" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M100 0 V400 M200 0 V400 M300 0 V400 M400 0 V400 M500 0 V400 M600 0 V400" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

                {/* River Kahn trace */}
                <path d="M50 380 Q180 300 240 220 T400 170 T540 80 T680 20" stroke="#0284c7" strokeWidth="10" opacity="0.6" fill="none" />
                <path d="M50 380 Q180 300 240 220 T400 170 T540 80 T680 20" stroke="#38bdf8" strokeWidth="3" opacity="0.8" fill="none" />

                {/* Highways */}
                <path d="M260 20 L320 380" stroke="#475569" strokeWidth="5" opacity="0.7" />
                <path d="M100 200 L620 260" stroke="#475569" strokeWidth="4" opacity="0.7" />
                <circle cx="340" cy="220" r="160" stroke="#334155" strokeWidth="2" strokeDasharray="6 6" />

                {/* Water Basin / Bilawali Lake */}
                <ellipse cx="140" cy="330" rx="60" ry="35" fill="#0369a1" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="100" y="335" fill="#bae6fd" fontSize="10" fontWeight="bold">Bilawali Lake</text>
              </svg>

              {/* Marker 1: Holkar Science College */}
              <div 
                className="absolute top-[32%] left-[34%] group cursor-pointer"
                onMouseEnter={() => setHoveredFacility('Holkar Science College')}
                onMouseLeave={() => setHoveredFacility(null)}
              >
                <div className="w-9 h-9 rounded-full bg-white border-2 border-emergency-red shadow-lg flex items-center justify-center text-emergency-red group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[19px]">night_shelter</span>
                </div>
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-navy text-white text-[11px] font-bold px-2.5 py-1 rounded-md whitespace-nowrap shadow-md pointer-events-none">
                  Holkar Science College Shelter
                </div>
              </div>

              {/* Marker 2: MY Hospital */}
              <div 
                className="absolute top-[48%] left-[58%] group cursor-pointer"
                onMouseEnter={() => setHoveredFacility('MY Hospital')}
                onMouseLeave={() => setHoveredFacility(null)}
              >
                <div className="w-9 h-9 rounded-full bg-navy border-2 border-white shadow-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[19px]">local_hospital</span>
                </div>
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-navy text-white text-[11px] font-bold px-2.5 py-1 rounded-md whitespace-nowrap shadow-md pointer-events-none">
                  MY Hospital (Trauma Center)
                </div>
              </div>

              {/* Marker 3: Nehru Stadium */}
              <div 
                className="absolute top-[36%] right-[22%] group cursor-pointer"
                onMouseEnter={() => setHoveredFacility('Nehru Stadium')}
                onMouseLeave={() => setHoveredFacility(null)}
              >
                <div className="w-9 h-9 rounded-full bg-amber border-2 border-white shadow-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[19px]">holiday_village</span>
                </div>
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-navy text-white text-[11px] font-bold px-2.5 py-1 rounded-md whitespace-nowrap shadow-md pointer-events-none">
                  Nehru Stadium Relief Hall
                </div>
              </div>

              {/* Clean Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-lg shadow-sm flex items-center gap-4 text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emergency-red"></span> Shelter
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-navy"></span> Hospital
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber"></span> Relief Camp
                </span>
              </div>
            </div>

            {/* Right: Compact List of Exactly 3 Nearby Facilities (4 Cols) */}
            <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between bg-white border-t lg:border-t-0 lg:border-l border-slate-200/80">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                  <h3 className="font-display font-bold text-base text-navy">Nearby Facilities</h3>
                  <span className="text-[11px] font-bold text-slate-400 uppercase">3 Closest</span>
                </div>

                {/* Facility 1 */}
                <div className={`p-3.5 rounded-xl border transition-all ${
                  hoveredFacility === 'Holkar Science College'
                    ? 'border-navy bg-slate-50 shadow-xs'
                    : 'bg-surface border-slate-200/70 hover:border-slate-300'
                }`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-sm text-navy">Holkar Science College Shelter</h4>
                      <p className="text-xs text-slate-500">A.B. Road, Bhanwarkua • 0.8 km</p>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-green shrink-0">
                      Open
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 mt-1 border-t border-slate-100">
                    <span className="text-slate-600 font-semibold">180 / 250 Beds Vacant</span>
                    <a 
                      href="https://maps.google.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="font-bold text-navy hover:text-emergency-red transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>Navigate</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>

                {/* Facility 2 */}
                <div className={`p-3.5 rounded-xl border transition-all ${
                  hoveredFacility === 'MY Hospital'
                    ? 'border-navy bg-slate-50 shadow-xs'
                    : 'bg-surface border-slate-200/70 hover:border-slate-300'
                }`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-sm text-navy">MY Hospital</h4>
                      <p className="text-xs text-slate-500">Sanyogita Ganj • 1.2 km</p>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-red-50 text-emergency-red shrink-0">
                      24/7 ER
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 mt-1 border-t border-slate-100">
                    <span className="text-slate-600 font-semibold">Level-1 Trauma Active</span>
                    <a 
                      href="tel:07312527301" 
                      className="font-bold text-navy hover:text-emergency-red transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>Call ER</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>

                {/* Facility 3 */}
                <div className={`p-3.5 rounded-xl border transition-all ${
                  hoveredFacility === 'Nehru Stadium'
                    ? 'border-navy bg-slate-50 shadow-xs'
                    : 'bg-surface border-slate-200/70 hover:border-slate-300'
                }`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-sm text-navy">Nehru Stadium Relief Hall</h4>
                      <p className="text-xs text-slate-500">Residency Area • 2.4 km</p>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber/15 text-amber shrink-0">
                      Limited
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 mt-1 border-t border-slate-100">
                    <span className="text-slate-600 font-semibold">92% Capacity (32 Left)</span>
                    <a 
                      href="https://maps.google.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="font-bold text-navy hover:text-emergency-red transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>Navigate</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Link
                  to="/citizen/find-help"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">map</span>
                  <span>Explore Interactive Relief Map</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Three Recent Updates */}
        <section className="space-y-6" id="updates">
          <div>
            <h2 className="font-display font-bold text-2xl text-navy tracking-tight">Recent Verified Updates</h2>
            <p className="text-sm text-slate-500 mt-1">Official status reports from Indore Municipal Corporation (IMC).</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VERIFIED_UPDATES.slice(0, 3).map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${item.badge}`}>
                    {item.status}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{item.timeAgo}</span>
                </div>
                <h3 className="font-display font-bold text-base text-navy leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Three Compact Safety Guide Cards */}
        <section className="space-y-6" id="safety-guides">
          <div>
            <h2 className="font-display font-bold text-2xl text-navy tracking-tight">Safety &amp; Preparedness Guides</h2>
            <p className="text-sm text-slate-500 mt-1">Essential survival protocols endorsed by NDMA and MP-SDRF.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SAFETY_GUIDES.map((guide) => (
              <div 
                key={guide.id} 
                className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    guide.title.includes('Flood') 
                      ? 'bg-slate-100 text-navy' 
                      : guide.title.includes('Earthquake') 
                      ? 'bg-amber/15 text-amber' 
                      : 'bg-red-50 text-emergency-red'
                  }`}>
                    <span className="material-symbols-outlined text-[22px]">{guide.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-navy">{guide.title}</h3>
                    <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">{guide.summary}</p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedGuide(guide)}
                  className="text-xs font-bold text-navy hover:text-emergency-red inline-flex items-center gap-1 transition-colors text-left self-start cursor-pointer"
                >
                  <span>Read Safety Protocol</span>
                  <span className="material-symbols-outlined text-[15px]">chevron_right</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <CitizenFooter />

      {/* Advisory Modal */}
      <AdvisoryModal isOpen={advisoryOpen} onClose={() => setAdvisoryOpen(false)} />

      {/* Safety Guide Details Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-navy text-[24px]">{selectedGuide.icon}</span>
                <h3 className="font-display font-bold text-lg text-navy">{selectedGuide.title} Protocol</h3>
              </div>
              <button
                onClick={() => setSelectedGuide(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="text-sm text-slate-600 font-medium">{selectedGuide.summary}</p>
            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-bold text-navy uppercase tracking-wider">Key Safety Guidelines:</h4>
              <ul className="space-y-2">
                {selectedGuide.tips.map((tip, idx) => (
                  <li key={idx} className="text-xs text-slate-600 flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200/60">
                    <span className="font-bold text-navy shrink-0">{idx + 1}.</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedGuide(null)}
                className="px-4 py-2 rounded-lg bg-navy text-white text-xs font-bold hover:bg-navy-dark transition-colors"
              >
                Close Protocol
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
