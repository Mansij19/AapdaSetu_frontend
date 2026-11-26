import React, { useState } from 'react';
import { VOLUNTEERS } from '../../services/mockData';
import { 
  Users, 
  Search, 
  Filter, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2,
  Award,
  Sparkles,
  Send
} from 'lucide-react';

export default function VolunteerManagementPage() {
  const [volunteers, setVolunteers] = useState(VOLUNTEERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedVolunteer, setSelectedVolunteer] = useState(null);
  const [mobilizeSector, setMobilizeSector] = useState('Bhanwarkua Ward 64');
  const [successToast, setSuccessToast] = useState('');

  const filtered = volunteers.filter((v) => {
    const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase()) ||
                          v.skill.toLowerCase().includes(search.toLowerCase()) ||
                          v.ward.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' ? true : v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleMobilize = (e) => {
    e.preventDefault();
    if (!selectedVolunteer) return;
    setVolunteers(prev => prev.map(vol => {
      if (vol.id === selectedVolunteer.id) {
        return {
          ...vol,
          status: 'Deployed',
          deploymentLocation: mobilizeSector
        };
      }
      return vol;
    }));
    setSuccessToast(`Mobilized ${selectedVolunteer.name} to ${mobilizeSector}`);
    setSelectedVolunteer(null);
    setTimeout(() => setSuccessToast(''), 3000);
  };

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy">
            Civil Defense &amp; Volunteer Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Indore Civil Defense Corps, first-aid paramedics, boat pilots, and ham radio operator mobilization roster.
          </p>
        </div>
      </div>

      {successToast && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-green/30 text-green font-bold text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-green" />
          <span>{successToast}</span>
        </div>
      )}

      {/* KPI Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Registered Roster</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">1,248 Active</div>
          <span className="text-[11px] text-emerald-600 font-bold">100% Police Verified</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Currently Deployed</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">842 in Field</div>
          <span className="text-[11px] text-slate-500 font-medium">Bhanwarkua &amp; Palasia</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Standby Reserves</span>
          <div className="font-display font-extrabold text-2xl text-amber mt-1">318 Ready</div>
          <span className="text-[11px] text-slate-500 font-medium">Available for Night Shift</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Specialist Skills</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">16 Ham Radios</div>
          <span className="text-[11px] text-slate-500 font-medium">42 Certified Swimmers</span>
        </div>
      </div>

      {/* Filter and Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden space-y-4 p-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search volunteers by name, skill, ward..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold">
            {['All', 'Available', 'Deployed', 'Standby'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  statusFilter === st
                    ? 'bg-navy text-white shadow-2xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-y border-slate-200/80">
              <tr>
                <th className="py-3 px-4">Volunteer Name</th>
                <th className="py-3 px-4">Certified Skill</th>
                <th className="py-3 px-4">Registered Ward</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Current Deployment</th>
                <th className="py-3 px-4">Service Hours</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((vol) => (
                <tr key={vol.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-navy flex items-center gap-1.5">
                      <span>{vol.name}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div className="font-mono text-[11px] text-slate-400">{vol.phone}</div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-700">{vol.skill}</td>
                  <td className="py-3 px-4 text-slate-600">{vol.ward}</td>
                  <td className="py-3 px-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      vol.status === 'Deployed' ? 'bg-blue-50 text-navy' :
                      vol.status === 'Available' ? 'bg-emerald-50 text-green' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {vol.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{vol.deploymentLocation}</td>
                  <td className="py-3 px-4 font-bold text-navy">{vol.hoursLogged} hrs</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedVolunteer(vol)}
                      className="px-3 py-1.5 rounded-lg bg-navy text-white font-bold text-xs hover:bg-navy-dark transition-colors"
                    >
                      Mobilize
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobilization Modal */}
      {selectedVolunteer && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-navy">
              Deploy Volunteer: {selectedVolunteer.name}
            </h3>
            <form onSubmit={handleMobilize} className="space-y-4 text-xs">
              <div>
                <span className="text-slate-500 block mb-1">Skill: <strong>{selectedVolunteer.skill}</strong></span>
                <span className="text-slate-500 block">Phone: <strong>{selectedVolunteer.phone}</strong></span>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Assign Deployment Sector
                </label>
                <select
                  value={mobilizeSector}
                  onChange={(e) => setMobilizeSector(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-slate-800"
                >
                  <option value="Bhanwarkua Ward 64 (Flood Relief Camp)">Bhanwarkua Ward 64 (Flood Relief Camp)</option>
                  <option value="Holkar Science College Shelter">Holkar Science College Shelter</option>
                  <option value="Palasia Nullah Confluence">Palasia Nullah Confluence</option>
                  <option value="Nehru Stadium Mega Depot">Nehru Stadium Mega Depot</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedVolunteer(null)}
                  className="px-3 py-1.5 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-navy text-white font-bold"
                >
                  Confirm Deployment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
