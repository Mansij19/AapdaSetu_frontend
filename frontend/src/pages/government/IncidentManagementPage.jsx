import React, { useState } from 'react';
import { INCIDENTS } from '../../services/mockData';
import DispatchModal from '../../components/government/DispatchModal';
import { 
  AlertTriangle, 
  Search, 
  Filter, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  ChevronRight,
  Send,
  Eye,
  SlidersHorizontal,
  Download
} from 'lucide-react';

export default function IncidentManagementPage() {
  const [incidents, setIncidents] = useState(INCIDENTS);
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedIncident, setSelectedIncident] = useState(INCIDENTS[0]);
  const [dispatchModalOpen, setDispatchModalOpen] = useState(false);

  const filtered = incidents.filter((i) => {
    const matchesSearch = i.title.toLowerCase().includes(search.toLowerCase()) ||
                          i.location.toLowerCase().includes(search.toLowerCase()) ||
                          i.id.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = severityFilter === 'All' ? true : i.severity === severityFilter;
    const matchesStatus = statusFilter === 'All' ? true : i.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const handleDispatched = (id, unit) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === id) {
        return { ...inc, status: 'Dispatched', assignedUnit: unit };
      }
      return inc;
    }));
    if (selectedIncident?.id === id) {
      setSelectedIncident(prev => ({ ...prev, status: 'Dispatched', assignedUnit: unit }));
    }
  };

  const updateStatus = (newStatus) => {
    if (!selectedIncident) return;
    setIncidents(prev => prev.map(inc => {
      if (inc.id === selectedIncident.id) {
        return { ...inc, status: newStatus };
      }
      return inc;
    }));
    setSelectedIncident(prev => ({ ...prev, status: newStatus }));
  };

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy">
            Incident Management &amp; Dispatch Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Real-time citizen distress intake, multi-tier triage, and automated unit dispatch tracking across Indore District.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => alert('Exporting Indore Incident SitRep to CSV...')}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs border border-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ticket ID, ward, caller, or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-navy"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none"
            >
              <option value="All">All Severity Tiers</option>
              <option value="Critical">Critical (L-1)</option>
              <option value="High">High (L-2)</option>
              <option value="Moderate">Moderate (L-3)</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none"
            >
              <option value="All">All Operational Statuses</option>
              <option value="Dispatched">Dispatched</option>
              <option value="On-Scene">On-Scene</option>
              <option value="In Progress">In Progress</option>
              <option value="Pending Triage">Pending Triage</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Split Cockpit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Table / List (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <span className="font-display font-bold text-sm text-navy">
              Active Incident Tickets ({filtered.length})
            </span>
            <span className="text-[11px] text-slate-400 font-mono">Sorted by Priority Rank</span>
          </div>

          <div className="divide-y divide-slate-100 overflow-y-auto max-h-[620px]">
            {filtered.map((inc) => {
              const isSelected = selectedIncident?.id === inc.id;
              return (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className={`p-4 cursor-pointer transition-all space-y-2 ${
                    isSelected ? 'bg-slate-50 border-l-4 border-l-navy shadow-2xs' : 'hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-navy">{inc.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        inc.severity === 'Critical' ? 'bg-red-100 text-emergency-red' :
                        inc.severity === 'High' ? 'bg-amber/15 text-amber' : 'bg-slate-100 text-navy'
                      }`}>
                        {inc.severity}
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {inc.status}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {inc.timeAgo}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-sm text-navy leading-snug">
                    {inc.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1 truncate max-w-[280px]">
                      <MapPin className="w-3.5 h-3.5 text-emergency-red shrink-0" />
                      {inc.location}
                    </span>
                    <span className="font-semibold text-slate-700">
                      Unit: {inc.assignedUnit}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Detail Inspection Drawer (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-5">
          {selectedIncident ? (
            <>
              <div className="space-y-2 pb-4 border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-slate-400">
                    Incident Dossier #{selectedIncident.id}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded ${
                    selectedIncident.severity === 'Critical' ? 'bg-red-100 text-emergency-red' : 'bg-amber/15 text-amber'
                  }`}>
                    Priority {selectedIncident.severity}
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg text-navy leading-snug">
                  {selectedIncident.title}
                </h2>
                <div className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emergency-red" />
                  <span>{selectedIncident.location}</span>
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  Coordinates: {selectedIncident.coordinates}
                </div>
              </div>

              {/* Caller & Impact telemetry */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Reported By</span>
                  <div className="font-bold text-navy mt-0.5">{selectedIncident.reportedBy}</div>
                  <div className="text-slate-500 text-[11px]">{selectedIncident.phone}</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Citizens Affected</span>
                  <div className="font-bold text-navy mt-0.5">{selectedIncident.peopleAffected} Persons</div>
                  <div className="text-slate-500 text-[11px]">Logged {selectedIncident.timestamp}</div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Field Description
                </span>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                  {selectedIncident.description}
                </p>
              </div>

              {/* Assigned Tactical Unit Box */}
              <div className="p-4 rounded-xl bg-slate-100 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-500 uppercase">Assigned QRT Unit:</span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Active</span>
                </div>
                <div className="font-bold text-sm text-navy">{selectedIncident.assignedUnit}</div>
              </div>

              {/* Status Update Quick Buttons */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Update Operational Status
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {['Dispatched', 'On-Scene', 'Resolved'].map((st) => (
                    <button
                      key={st}
                      onClick={() => updateStatus(st)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold transition-all ${
                        selectedIncident.status === st
                          ? 'bg-navy text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reassign / Dispatch Modal CTA */}
              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={() => setDispatchModalOpen(true)}
                  className="w-full py-3 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Dispatch Additional Unit / SDRF Boat</span>
                </button>
              </div>
            </>
          ) : (
            <div className="py-20 text-center text-slate-400 text-xs">
              Select an incident from the queue to view full dossier.
            </div>
          )}
        </div>
      </div>

      {/* Dispatch Modal */}
      <DispatchModal
        isOpen={dispatchModalOpen}
        incident={selectedIncident}
        onClose={() => setDispatchModalOpen(false)}
        onDispatched={handleDispatched}
      />
    </div>
  );
}
