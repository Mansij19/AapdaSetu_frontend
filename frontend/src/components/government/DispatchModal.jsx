import React, { useState } from 'react';
import { X, Send, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { TACTICAL_RESOURCES } from '../../services/mockData';

export default function DispatchModal({ isOpen, onClose, incident, onDispatched }) {
  const [selectedUnit, setSelectedUnit] = useState('SDRF Rescue Boat-03');
  const [urgency, setUrgency] = useState('Immediate (Code Red)');
  const [notes, setNotes] = useState('Proceed via Eastern Ring Road diversion. Contact caller on arrival.');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen || !incident) return null;

  const units = [
    { name: 'SDRF Rescue Boat-03', eta: '8 mins', base: 'Nehru Stadium Depo', available: true },
    { name: 'IMC High-Capacity Dewatering Pump Team 2', eta: '12 mins', base: 'Annapurna Workshop', available: true },
    { name: 'MPPKVVCL Emergency Electric Squad 4', eta: '15 mins', base: 'Palasia Substation', available: true },
    { name: '108 Advanced Cardiac Ambulance (ALS-09)', eta: '6 mins', base: 'MY Hospital ER', available: true },
    { name: 'Indore Civil Defense QRT Unit 6', eta: '14 mins', base: 'Collectorate Reserve', available: true },
  ];

  const handleDispatch = (e) => {
    e.preventDefault();
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      onDispatched?.(incident.id, selectedUnit);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-navy text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px] text-white">near_me</span>
            </div>
            <div>
              <h3 className="font-display font-bold text-base leading-tight">
                Authorize Unit Dispatch (QRT)
              </h3>
              <p className="text-[11px] text-slate-300">
                Incident Reference: {incident.id}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {confirmed ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-green mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display font-bold text-lg text-navy">
              Dispatch Order Transmitted!
            </h4>
            <p className="text-xs text-slate-500">
              {selectedUnit} has been alerted and telemetry route pushed to field mobile unit.
            </p>
          </div>
        ) : (
          <form onSubmit={handleDispatch} className="p-6 space-y-5">
            {/* Incident Summary Box */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between font-bold text-navy">
                <span>{incident.title}</span>
                <span className="text-emergency-red">{incident.severity}</span>
              </div>
              <div className="text-slate-600">Location: {incident.location}</div>
              <div className="text-slate-500 text-[11px] font-mono">{incident.coordinates}</div>
            </div>

            {/* Select Responding Unit */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Select Responding Tactical Unit
              </label>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {units.map((u) => (
                  <label
                    key={u.name}
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                      selectedUnit === u.name
                        ? 'border-navy bg-slate-50 ring-2 ring-navy/15'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="unit"
                        checked={selectedUnit === u.name}
                        onChange={() => setSelectedUnit(u.name)}
                        className="text-navy focus:ring-navy"
                      />
                      <div>
                        <div className="font-bold text-navy">{u.name}</div>
                        <div className="text-[11px] text-slate-500">{u.base}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                      ETA {u.eta}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Dispatch Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Tactical Field Dispatch Directive
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-navy"
              />
            </div>

            {/* Footer Buttons */}
            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-navy"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Confirm &amp; Transmit Dispatch</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
