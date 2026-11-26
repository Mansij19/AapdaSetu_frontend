import React, { useState } from 'react';
import { DISTRICT_INFO } from '../../services/mockData';
import { 
  Settings, 
  Shield, 
  User, 
  Key, 
  CheckCircle, 
  Phone, 
  Bell, 
  Database,
  Radio
} from 'lucide-react';

export default function SettingsAdminPage() {
  const [district, setDistrict] = useState(DISTRICT_INFO.name);
  const [deocCode, setDeocCode] = useState(DISTRICT_INFO.deocCode);
  const [helpline, setHelpline] = useState(DISTRICT_INFO.helpline);
  const [nodalOfficer, setNodalOfficer] = useState(DISTRICT_INFO.nodalOfficer);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy">
          Settings &amp; Administration <span className="text-xs font-semibold text-slate-500 font-sans block sm:inline sm:ml-2">(प्रशासन एवं प्रणाली सेटिंग्स)</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          DEOC system nodes, GIS telemetry API gateways, emergency hotlines, and Role-Based Access Control (RBAC).
        </p>
      </div>

      {saved && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-green/30 text-green font-bold text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green" />
          <span>System configuration updated successfully.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: DEOC Core Settings (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-5">
          <h2 className="font-display font-bold text-base text-navy pb-3 border-b border-slate-100 flex items-center gap-2">
            <Shield className="w-4 h-4 text-navy" />
            <span>District EOC Identity &amp; Command Parameters</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Pilot District Name
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 font-bold text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                DEOC Station Node Code
              </label>
              <input
                type="text"
                value={deocCode}
                onChange={(e) => setDeocCode(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 font-mono text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                District Toll-Free Emergency Hotline
              </label>
              <input
                type="text"
                value={helpline}
                onChange={(e) => setHelpline(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 font-bold text-emergency-red"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Incident Commander / Nodal Officer
              </label>
              <input
                type="text"
                value={nodalOfficer}
                onChange={(e) => setNodalOfficer(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 font-bold text-navy"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs shadow-xs transition-colors"
            >
              Save Command Parameters
            </button>
          </div>
        </div>

        {/* Right Column: Gateway Telemetry & RBAC (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-navy flex items-center gap-2">
              <Database className="w-4 h-4 text-navy" />
              <span>External GIS &amp; Weather Gateways</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-navy">IMD Doppler Weather Radar</div>
                  <div className="text-[11px] text-slate-500">Latency: 120ms • Live Feed</div>
                </div>
                <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Connected</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-navy">Irrigation Dept Lake Sluice Sensors</div>
                  <div className="text-[11px] text-slate-500">Bilawali &amp; Pipliyapala Weirs</div>
                </div>
                <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Active</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-navy">Telecom Cell Broadcast Gateway</div>
                  <div className="text-[11px] text-slate-500">BSNL / Airtel / Jio Emergency SMS</div>
                </div>
                <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Active</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
