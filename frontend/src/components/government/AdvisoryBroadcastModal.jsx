import React, { useState } from 'react';
import { X, Megaphone, Send, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function AdvisoryBroadcastModal({ isOpen, onClose }) {
  const [level, setLevel] = useState('Orange Alert (Surge Vigilance)');
  const [headline, setHeadline] = useState('Heavy Rainfall Surge & Flood Sluice Release');
  const [targetZones, setTargetZones] = useState(['Ward 64 (Bhanwarkua)', 'Ward 45 (Palasia)', 'Ward 22 (Rajwada)']);
  const [channels, setChannels] = useState(['SMS Cell Broadcast', 'App Push Notification', 'Municipal Acoustic Siren']);
  const [message, setMessage] = useState('Severe waterlogging reported near Khan & Saraswati River basins. Avoid underpasses in Bhanwarkua and Palasia. Shelters at Holkar Science College and Nehru Stadium are open.');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleBroadcast = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 1800);
  };

  const toggleZone = (z) => {
    if (targetZones.includes(z)) {
      if (targetZones.length > 1) setTargetZones(targetZones.filter(item => item !== z));
    } else {
      setTargetZones([...targetZones, z]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-emergency-red text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base leading-tight">
                Broadcast Emergency CAP Advisory
              </h3>
              <p className="text-[11px] text-white/80">
                Official Indore District Collectorate &amp; DDMA Transmitter
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {sent ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-green mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display font-bold text-lg text-navy">
              Emergency Advisory Transmitted!
            </h4>
            <p className="text-xs text-slate-500">
              Pushed to telecom SMS towers (14,200 recipients) and municipal acoustic siren system.
            </p>
          </div>
        ) : (
          <form onSubmit={handleBroadcast} className="p-6 space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Alert Threat Level
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 font-bold text-slate-800"
              >
                <option value="Red Alert (Evacuation Immediate)">Red Alert (Severe Danger / Immediate Evacuation)</option>
                <option value="Orange Alert (Surge Vigilance)">Orange Alert (Surge Vigilance / Subway Closures)</option>
                <option value="Yellow Alert (Weather Watch)">Yellow Alert (Weather Watch / Flood Advisory)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Advisory Headline
              </label>
              <input
                type="text"
                required
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-slate-800"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Target Sectors / Wards
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['Ward 64 (Bhanwarkua)', 'Ward 45 (Palasia)', 'Ward 22 (Rajwada)', 'Ward 31 (Vijay Nagar)', 'All Indore Sectors'].map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => toggleZone(z)}
                    className={`px-2.5 py-1 rounded-lg font-semibold border ${
                      targetZones.includes(z)
                        ? 'bg-navy text-white border-navy'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {z}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Broadcast Broadcast Copy (Max 240 chars for SMS)
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-slate-800"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 font-semibold text-slate-600 hover:text-navy"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-emergency-red hover:bg-emergency-red-dark text-white font-bold shadow-md transition-colors flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Transmit Broadcast Alert</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
