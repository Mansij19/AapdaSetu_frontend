import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  Megaphone, 
  Send, 
  Radio, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Search, 
  Smartphone,
  Volume2
} from 'lucide-react';

export default function AlertsNotificationsPage() {
  const { onOpenBroadcast } = useOutletContext() || {};
  const [sirenActive, setSirenActive] = useState(false);

  const broadcastHistory = [
    {
      id: "BC-IND-104",
      title: "Flash Flooding Warning: Khan River Basin",
      level: "Orange Alert",
      badgeColor: "bg-amber/15 text-amber",
      target: "Ward 64 (Bhanwarkua), Ward 45 (Palasia)",
      reach: "14,200 Citizens",
      channels: "SMS Broadcast, Acoustic Siren, App",
      timestamp: "Today, 14:15 IST",
      status: "Delivered (98.4%)"
    },
    {
      id: "BC-IND-103",
      title: "Bhanwarkua Subway Waterlogging Closure",
      level: "High Advisory",
      badgeColor: "bg-blue-50 text-navy",
      target: "Commuters / Ward 64",
      reach: "9,800 Citizens",
      channels: "Traffic SMS, VMS Digital Billboards",
      timestamp: "Today, 11:30 IST",
      status: "Delivered (99.1%)"
    },
    {
      id: "BC-IND-102",
      title: "Monsoon Surge Precautionary Advisory",
      level: "Yellow Alert",
      badgeColor: "bg-slate-100 text-slate-700",
      target: "Indore District Municipal Area",
      reach: "48,500 Citizens",
      channels: "All Channels",
      timestamp: "Yesterday, 18:00 IST",
      status: "Delivered (97.8%)"
    }
  ];

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy">
            Emergency Alerts &amp; Public Notifications
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Common Alerting Protocol (CAP) multi-channel broadcast engine across cell towers, sirens, and civic SMS.
          </p>
        </div>
        <button
          onClick={onOpenBroadcast}
          className="px-4 py-2.5 rounded-xl bg-emergency-red hover:bg-emergency-red-dark text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Megaphone className="w-4 h-4" />
          <span>New Emergency Broadcast</span>
        </button>
      </div>

      {/* Acoustic Siren Grid Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              sirenActive ? 'bg-emergency-red text-white animate-bounce' : 'bg-slate-100 text-slate-700'
            }`}>
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-navy">
                Indore Municipal Acoustic Siren &amp; Public Address Grid
              </h3>
              <p className="text-xs text-slate-500">12 High-decibel warning sirens located across river channels</p>
            </div>
          </div>

          <button
            onClick={() => {
              setSirenActive(!sirenActive);
              alert(sirenActive ? 'Siren Test Halted.' : 'Acoustic Siren Grid Activated in Simulation Mode.');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              sirenActive
                ? 'bg-emergency-red text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-navy border border-slate-300'
            }`}
          >
            {sirenActive ? 'Deactivate Siren Test' : 'Test Acoustic Sirens'}
          </button>
        </div>
      </div>

      {/* Broadcast History Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden p-5 space-y-4">
        <h3 className="font-display font-bold text-base text-navy">
          Transmission Log &amp; Public Warning History
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-y border-slate-200/80">
              <tr>
                <th className="py-3 px-4">Alert Reference</th>
                <th className="py-3 px-4">Threat Level</th>
                <th className="py-3 px-4">Target Sector / Wards</th>
                <th className="py-3 px-4">Audience Reach</th>
                <th className="py-3 px-4">Transmission Channels</th>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4 text-right">Delivery Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {broadcastHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-navy">{item.title}</div>
                    <span className="font-mono text-[11px] text-slate-400">{item.id}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${item.badgeColor}`}>
                      {item.level}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{item.target}</td>
                  <td className="py-3 px-4 font-bold text-navy">{item.reach}</td>
                  <td className="py-3 px-4 text-slate-600">{item.channels}</td>
                  <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">{item.timestamp}</td>
                  <td className="py-3 px-4 text-right">
                    <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
