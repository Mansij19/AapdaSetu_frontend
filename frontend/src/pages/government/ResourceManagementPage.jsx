import React, { useState } from 'react';
import { TACTICAL_RESOURCES } from '../../services/mockData';
import { 
  Truck, 
  Search, 
  Filter, 
  Plus, 
  CheckCircle, 
  AlertTriangle, 
  Layers, 
  ArrowRight,
  Package,
  BatteryCharging
} from 'lucide-react';

export default function ResourceManagementPage() {
  const [resources, setResources] = useState(TACTICAL_RESOURCES);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [allocationModal, setAllocationModal] = useState(null);
  const [allocationQty, setAllocationQty] = useState(2);
  const [targetSector, setTargetSector] = useState('Bhanwarkua Ward 64');
  const [successMsg, setSuccessMsg] = useState('');

  const filtered = resources.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
                          r.location.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'all' ? true : r.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleAllocate = (e) => {
    e.preventDefault();
    if (!allocationModal) return;

    setResources(prev => prev.map(res => {
      if (res.id === allocationModal.id) {
        const newDeploy = Math.min(res.total, res.deployed + allocationQty);
        return {
          ...res,
          deployed: newDeploy,
          available: res.total - newDeploy
        };
      }
      return res;
    }));

    setSuccessMsg(`Allocated ${allocationQty} ${allocationModal.unit} to ${targetSector}`);
    setAllocationModal(null);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy">
            Tactical Resource Logistics &amp; Depots
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Real-time inventory levels, depot warehouses, and rapid mobilization of rescue boats, pumps, and water tankers.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-green/30 text-green font-bold text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* KPI Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Rescue Boats</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">18 / 24 Active</div>
          <span className="text-[11px] text-emerald-600 font-bold">6 Ready in Reserve</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Dewatering Pumps</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">32 / 40 Deployed</div>
          <span className="text-[11px] text-amber font-bold">8 Available for Subways</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Water Tankers (5kL)</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">42 / 55 Active</div>
          <span className="text-[11px] text-emerald-600 font-bold">13 Standby at Depots</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Dry Food Packets</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">3,300 In Stock</div>
          <span className="text-[11px] text-slate-500 font-bold">Civil Supplies Mandi</span>
        </div>
      </div>

      {/* Filter and Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden space-y-4 p-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search resources, equipment, depots..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs font-semibold">
            {['all', 'water_rescue', 'pumps', 'water', 'medical', 'food'].map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-3 py-1.5 rounded-xl capitalize transition-all ${
                  selectedCategory === c
                    ? 'bg-navy text-white font-bold'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {c.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-y border-slate-200/80">
              <tr>
                <th className="py-3 px-4">Resource Identifier</th>
                <th className="py-3 px-4">Depot Warehouse Base</th>
                <th className="py-3 px-4 text-center">Total Stock</th>
                <th className="py-3 px-4 text-center">Deployed</th>
                <th className="py-3 px-4 text-center">Available</th>
                <th className="py-3 px-4">Readiness Level</th>
                <th className="py-3 px-4 text-right">Quick Allocation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => {
                const percent = Math.round((item.deployed / item.total) * 100);
                return (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-bold text-navy">
                      <div className="text-sm font-semibold">{item.name}</div>
                      <span className="font-mono text-[11px] text-slate-400">{item.id}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{item.location}</td>
                    <td className="py-3 px-4 text-center font-bold text-navy">{item.total} {item.unit}</td>
                    <td className="py-3 px-4 text-center font-bold text-emergency-red">{item.deployed}</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-600">{item.available}</td>
                    <td className="py-3 px-4">
                      <div className="w-32 space-y-1">
                        <div className="flex justify-between text-[10px] font-bold text-slate-500">
                          <span>{percent}% Used</span>
                          <span>{item.readiness}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${percent > 80 ? 'bg-amber' : 'bg-navy'}`}
                            style={{ width: `${percent}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => {
                          setAllocationModal(item);
                          setAllocationQty(1);
                        }}
                        disabled={item.available <= 0}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-colors ${
                          item.available > 0
                            ? 'bg-navy text-white hover:bg-navy-dark shadow-2xs'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        Allocate Unit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Allocation Modal */}
      {allocationModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4">
            <h3 className="font-display font-bold text-lg text-navy">
              Allocate {allocationModal.name}
            </h3>
            <form onSubmit={handleAllocate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Target Sector / Ward
                </label>
                <select
                  value={targetSector}
                  onChange={(e) => setTargetSector(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-slate-800"
                >
                  <option value="Bhanwarkua Ward 64">Ward 64 (Bhanwarkua - Sapna Sangeeta)</option>
                  <option value="Palasia Ward 45">Ward 45 (Palasia Confluence)</option>
                  <option value="Rajwada Ward 22">Ward 22 (Rajwada Sarafa)</option>
                  <option value="Vijay Nagar Ward 31">Ward 31 (Vijay Nagar)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Quantity to Mobilize (Available: {allocationModal.available})
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAllocationQty(Math.max(1, allocationQty - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 font-bold"
                  >
                    -
                  </button>
                  <span className="font-bold text-base text-navy">{allocationQty}</span>
                  <button
                    type="button"
                    onClick={() => setAllocationQty(Math.min(allocationModal.available, allocationQty + 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 font-bold"
                  >
                    +
                  </button>
                  <span className="text-slate-500">{allocationModal.unit}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAllocationModal(null)}
                  className="px-4 py-2 text-slate-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-navy text-white font-bold"
                >
                  Confirm Allocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
