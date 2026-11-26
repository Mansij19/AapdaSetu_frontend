import React, { useState } from 'react';
import { SHELTERS } from '../../services/mockData';
import { 
  Building2, 
  Search, 
  Filter, 
  Bed, 
  Phone, 
  MapPin, 
  Plus, 
  CheckCircle,
  ExternalLink,
  Users
} from 'lucide-react';

export default function SheltersHospitalsPage() {
  const [sheltersList, setSheltersList] = useState(SHELTERS);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [editingCapacity, setEditingCapacity] = useState(null);
  const [newVacantBeds, setNewVacantBeds] = useState(0);

  const filtered = sheltersList.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                          s.address.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'All' ? true : s.type === filterType;
    return matchesSearch && matchesType;
  });

  const saveCapacity = (id) => {
    setSheltersList(prev => prev.map(s => {
      if (s.id === id) {
        const occ = Math.round(((s.totalBeds - newVacantBeds) / s.totalBeds) * 100);
        return {
          ...s,
          vacantBeds: newVacantBeds,
          occupancyPercent: occ,
          status: occ > 90 ? 'Limited Capacity' : 'Open'
        };
      }
      return s;
    }));
    setEditingCapacity(null);
  };

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy">
            Relief Shelters &amp; Hospital Trauma Wards
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Indore municipal shelter network, bed vacancies, emergency rations, and designated level-1 trauma wards.
          </p>
        </div>
      </div>

      {/* KPI Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Total Capacity</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">1,820 Beds</div>
          <span className="text-[11px] text-slate-500 font-medium">Across 32 Indore centers</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Vacant Beds</span>
          <div className="font-display font-extrabold text-2xl text-emerald-600 mt-1">580 Available</div>
          <span className="text-[11px] text-slate-500 font-medium">32% Reserve Buffer</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Occupancy Rate</span>
          <div className="font-display font-extrabold text-2xl text-amber mt-1">68% Active</div>
          <span className="text-[11px] text-slate-500 font-medium">1,240 Citizens Hosted</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Emergency Hospitals</span>
          <div className="font-display font-extrabold text-2xl text-emergency-red mt-1">8 Active ERs</div>
          <span className="text-[11px] text-slate-500 font-medium">Level-1 Trauma Alert</span>
        </div>
      </div>

      {/* Filter and Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search shelters, hospitals, addresses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            {['All', 'Shelter', 'Hospital'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  filterType === type
                    ? 'bg-navy text-white shadow-2xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {type === 'All' ? 'All Centers' : type === 'Shelter' ? 'Relief Shelters' : 'Hospitals'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s) => (
            <div
              key={s.id}
              className="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emergency-red" />
                    {s.area}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    s.status === 'Open' ? 'bg-emerald-50 text-green' :
                    s.status.includes('ER') ? 'bg-red-50 text-emergency-red' : 'bg-amber/15 text-amber'
                  }`}>
                    {s.status}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-navy leading-snug">
                  {s.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{s.address}</p>

                {/* Capacity Progress Bar */}
                <div className="mt-3.5 p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-600">Bed Vacancy</span>
                    <span className="text-navy">{s.vacantBeds} / {s.totalBeds} Vacant</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${s.occupancyPercent > 80 ? 'bg-amber' : 'bg-emerald-500'}`}
                      style={{ width: `${s.occupancyPercent}%` }}
                    ></div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium">
                    Occupancy: {s.occupancyPercent}%
                  </div>
                </div>

                {/* Facilities List */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {s.facilities.slice(0, 3).map((f, i) => (
                    <span key={i} className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold">Doctor In-Charge:</span>
                  <span className="font-bold text-navy truncate block max-w-[150px]">{s.medicalOfficer}</span>
                </div>
                <button
                  onClick={() => {
                    setEditingCapacity(s);
                    setNewVacantBeds(s.vacantBeds);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-navy hover:text-white text-navy font-bold text-xs transition-colors"
                >
                  Edit Capacity
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Capacity Modal */}
      {editingCapacity && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-sm w-full rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-navy">
              Update Vacant Beds: {editingCapacity.name}
            </h3>
            <div className="space-y-2 text-xs">
              <label className="block font-bold text-slate-700 uppercase">
                Vacant Beds Available (Total: {editingCapacity.totalBeds})
              </label>
              <input
                type="number"
                min="0"
                max={editingCapacity.totalBeds}
                value={newVacantBeds}
                onChange={(e) => setNewVacantBeds(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 font-bold text-sm text-navy"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingCapacity(null)}
                className="px-3 py-1.5 text-xs text-slate-500 font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => saveCapacity(editingCapacity.id)}
                className="px-4 py-1.5 rounded-lg bg-navy text-white text-xs font-bold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
