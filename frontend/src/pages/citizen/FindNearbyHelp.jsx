import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import CitizenNavbar from '../../components/citizen/CitizenNavbar';
import CitizenFooter from '../../components/citizen/CitizenFooter';
import { SHELTERS } from '../../services/mockData';
import { 
  Search, 
  MapPin, 
  Phone, 
  Navigation, 
  Bed, 
  CheckCircle, 
  AlertCircle, 
  Filter,
  Grid,
  Map as MapIcon
} from 'lucide-react';

export default function FindNearbyHelp() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedWard, setSelectedWard] = useState('all');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'map'
  const [activeFacility, setActiveFacility] = useState(null);

  const categories = [
    { id: 'all', label: 'All Services', icon: 'apps' },
    { id: 'shelters', label: 'Relief Shelters', icon: 'holiday_village' },
    { id: 'hospitals', label: 'Hospitals & Trauma', icon: 'local_hospital' },
    { id: 'water', label: 'Food & Clean Water', icon: 'water_drop' },
  ];

  const filteredShelters = SHELTERS.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.area.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'all' ? true :
      selectedCategory === 'shelters' ? s.type === 'Shelter' :
      selectedCategory === 'hospitals' ? s.type === 'Hospital' :
      s.facilities.some(f => f.toLowerCase().includes('water') || f.toLowerCase().includes('food'));

    const matchesWard = selectedWard === 'all' ? true : s.area.toLowerCase().includes(selectedWard.toLowerCase());

    return matchesSearch && matchesCategory && matchesWard;
  });

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <CitizenNavbar />

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Header Breadcrumb */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/citizen" className="hover:text-navy">Home</Link>
            <span>/</span>
            <span className="text-navy">Find Help Near You</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display font-extrabold text-3xl text-navy">
                Find Help Near You <span className="text-xs font-semibold text-slate-500 font-sans block sm:inline sm:ml-2">(निकटतम सहायता केंद्र)</span>
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Live capacity and directory of verified municipal shelters, emergency hospital wards, and community relief kitchens in Indore.
              </p>
            </div>
            {/* View Switcher */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl self-start sm:self-auto border border-slate-200">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'list' ? 'bg-white text-navy shadow-xs' : 'text-slate-600 hover:text-navy'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>List View</span>
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'map' ? 'bg-white text-navy shadow-xs' : 'text-slate-600 hover:text-navy'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Map View</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by facility name, hospital, area (e.g. Bhanwarkua, Navlakha, Palasia)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-surface text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:bg-white"
              />
            </div>

            {/* Ward Selector */}
            <div className="md:col-span-4">
              <select
                value={selectedWard}
                onChange={(e) => setSelectedWard(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-surface text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-navy/20 focus:bg-white"
              >
                <option value="all">All Indore Wards &amp; Areas</option>
                <option value="bhanwarkua">Bhanwarkua (Ward 64)</option>
                <option value="palasia">Palasia (Ward 45)</option>
                <option value="rajwada">Rajwada (Ward 22)</option>
                <option value="vijay nagar">Vijay Nagar (Ward 31)</option>
                <option value="residency">Residency Area</option>
                <option value="annapurna">Annapurna (Ward 55)</option>
              </select>
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedCategory === c.id
                    ? 'bg-navy text-white shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{c.icon}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content View: Map or List */}
        {viewMode === 'map' ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
            {/* Left: Simulated GIS Map Canvas */}
            <div className="lg:col-span-8 relative bg-slate-900 min-h-[400px]">
              <svg className="w-full h-full min-h-[450px]" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="800" height="500" fill="#0f172a" />
                <path d="M0 100 H800 M0 200 H800 M0 300 H800 M0 400 H800" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M100 0 V500 M200 0 V500 M300 0 V500 M400 0 V500 M500 0 V500 M600 0 V500 M700 0 V500" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

                {/* River Kahn trace */}
                <path d="M60 480 Q220 380 280 280 T460 210 T640 100 T780 40" stroke="#0284c7" strokeWidth="12" opacity="0.6" fill="none" />
                <path d="M60 480 Q220 380 280 280 T460 210 T640 100 T780 40" stroke="#38bdf8" strokeWidth="3" opacity="0.8" fill="none" />
                
                {/* Arterial Highways */}
                <path d="M300 20 L380 480" stroke="#475569" strokeWidth="5" opacity="0.8" />
                <path d="M120 250 L750 320" stroke="#475569" strokeWidth="4" opacity="0.8" />
                <circle cx="400" cy="280" r="200" stroke="#334155" strokeWidth="2" strokeDasharray="6 6" />
              </svg>

              {/* Pins for each filtered shelter */}
              {filteredShelters.map((s, idx) => (
                <div
                  key={s.id}
                  style={{ top: `${s.mapY}%`, left: `${s.mapX}%` }}
                  onClick={() => setActiveFacility(s)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                >
                  <div className={`w-9 h-9 rounded-full shadow-lg flex items-center justify-center border-2 border-white transition-transform ${
                    s.type === 'Hospital' ? 'bg-navy text-white hover:scale-110' :
                    s.status === 'Open' ? 'bg-emerald-600 text-white hover:scale-110' : 'bg-amber text-white hover:scale-110'
                  }`}>
                    <span className="material-symbols-outlined text-[18px]">
                      {s.type === 'Hospital' ? 'local_hospital' : 'night_shelter'}
                    </span>
                  </div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-navy text-white text-[11px] font-bold px-2.5 py-0.5 rounded shadow whitespace-nowrap pointer-events-none">
                    {s.name}
                  </div>
                </div>
              ))}

              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl shadow-md flex items-center gap-4 text-xs font-semibold text-slate-800">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> Open Shelter</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-navy"></span> Hospital (24/7 ER)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber"></span> High Capacity</span>
              </div>
            </div>

            {/* Right: Selected or Clicked Facility Card */}
            <div className="lg:col-span-4 p-6 bg-white border-l border-slate-200 flex flex-col justify-between">
              {activeFacility ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Selected Facility
                      </span>
                      <h3 className="font-display font-bold text-lg text-navy leading-snug">
                        {activeFacility.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{activeFacility.address}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                      activeFacility.status === 'Open' ? 'bg-emerald-50 text-green' : 'bg-red-50 text-emergency-red'
                    }`}>
                      {activeFacility.status}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex justify-between text-xs font-bold text-navy">
                      <span>Bed Availability</span>
                      <span>{activeFacility.vacantBeds} / {activeFacility.totalBeds} Vacant</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          activeFacility.occupancyPercent > 80 ? 'bg-amber' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${activeFacility.occupancyPercent}%` }}
                      ></div>
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      Current Occupancy: {activeFacility.occupancyPercent}%
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-navy uppercase tracking-wider">Available Facilities:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeFacility.facilities.map((fac, i) => (
                        <span key={i} className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                          {fac}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-xs text-slate-600">
                    <div>In-Charge: <strong>{activeFacility.medicalOfficer}</strong></div>
                    <div>Phone: <a href={`tel:${activeFacility.contact}`} className="font-bold text-navy hover:underline">{activeFacility.contact}</a></div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-xl bg-navy text-white text-xs font-bold text-center hover:bg-navy-dark transition-colors"
                    >
                      Get Directions
                    </a>
                    <a
                      href={`tel:${activeFacility.contact}`}
                      className="py-2 px-3 rounded-xl bg-slate-100 text-navy text-xs font-bold hover:bg-slate-200 transition-colors"
                    >
                      Call
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center py-16 space-y-2 text-slate-400">
                  <MapPin className="w-8 h-8 mx-auto text-slate-300" />
                  <p className="text-xs font-semibold">Click on any marker on the map to view detailed vacancy, contacts, and route directions.</p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400">
                Verified with Indore DEOC Telemetry • Updated live
              </div>
            </div>
          </div>
        ) : (
          /* Grid / List Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredShelters.map((shelter) => (
              <div
                key={shelter.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between hover:shadow-md transition-all space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <MapPin className="w-3 h-3 text-emergency-red" />
                      {shelter.distance} • {shelter.area}
                    </span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${
                      shelter.badgeColor === 'green' ? 'bg-emerald-50 text-green' :
                      shelter.badgeColor === 'red' ? 'bg-red-50 text-emergency-red' : 'bg-amber/15 text-amber'
                    }`}>
                      {shelter.status}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-navy leading-snug">
                    {shelter.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {shelter.address}
                  </p>

                  {/* Bed Capacity Progress */}
                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Available Beds</span>
                      <span className="text-navy">{shelter.vacantBeds} / {shelter.totalBeds} Vacant</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          shelter.occupancyPercent > 85 ? 'bg-amber' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${shelter.occupancyPercent}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Amenities / Facilities */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {shelter.facilities.slice(0, 3).map((f, i) => (
                      <span key={i} className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        {f}
                      </span>
                    ))}
                    {shelter.facilities.length > 3 && (
                      <span className="text-[10px] font-semibold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                        +{shelter.facilities.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${shelter.contact}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-navy"
                  >
                    <Phone className="w-3.5 h-3.5 text-navy" />
                    <span>{shelter.contact}</span>
                  </a>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-navy hover:text-emergency-red transition-colors"
                  >
                    <span>Navigate</span>
                    <Navigation className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <CitizenFooter />
    </div>
  );
}
