import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Download, 
  FileText, 
  CheckCircle2,
  PieChart,
  Activity
} from 'lucide-react';

export default function AnalyticsReportsPage() {
  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy">
            Disaster Analytics &amp; Statutory SitRep Reporting
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Historical incident metrics, ward-by-ward response velocity, and automated DDMA Situation Report (SitRep) generator.
          </p>
        </div>
        <button
          onClick={() => alert('Official Situation Report (SitRep-IND-1410) compiled and ready to download.')}
          className="px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <FileText className="w-4 h-4" />
          <span>Generate Official SitRep PDF</span>
        </button>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Avg Response Time</span>
          <div className="font-display font-extrabold text-2xl text-emerald-600 mt-1">11.4 mins</div>
          <span className="text-[11px] text-slate-500 font-medium">-4.2 mins from target</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Total Evacuated</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">1,420 Citizens</div>
          <span className="text-[11px] text-slate-500 font-medium">Zero fatalities recorded</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Incident Resolution</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">87.5%</div>
          <span className="text-[11px] text-emerald-600 font-bold">29 Resolved Today</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Rations Dispatched</span>
          <div className="font-display font-extrabold text-2xl text-navy mt-1">5,200 Kits</div>
          <span className="text-[11px] text-slate-500 font-medium">94% Target Coverage</span>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Ward-wise Response Velocity (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4">
          <h3 className="font-display font-bold text-base text-navy">
            Response Velocity by Priority Tier (Minutes to On-Scene)
          </h3>
          <div className="space-y-4 pt-2">
            {[
              { tier: 'Critical L-1 (Water > 3.5ft / Stranded)', time: '7.8 mins', benchmark: '10 mins target', percent: 78, color: 'bg-emergency-red' },
              { tier: 'High L-2 (Transformer / Electrical Arcs)', time: '12.4 mins', benchmark: '15 mins target', percent: 68, color: 'bg-amber' },
              { tier: 'Moderate L-3 (Road Waterlogging / Dewatering)', time: '18.2 mins', benchmark: '25 mins target', percent: 55, color: 'bg-navy' },
              { tier: 'Resource Delivery (Drinking Water & Rations)', time: '28.0 mins', benchmark: '40 mins target', percent: 45, color: 'bg-emerald-600' },
            ].map((row, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{row.tier}</span>
                  <span className="text-navy font-extrabold">{row.time}</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.percent}%` }}></div>
                </div>
                <div className="text-[10px] text-slate-400 text-right">{row.benchmark}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SitRep Summary Preview Box (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-display font-bold text-base text-navy">
                Statutory SitRep Preview
              </h3>
              <span className="font-mono text-xs text-slate-400">SitRep #14-10</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-2 text-slate-700">
              <div><strong>District:</strong> Indore (DEOC-01)</div>
              <div><strong>Alert Level:</strong> Level-2 Monsoon Vigilance</div>
              <div><strong>Mobilized SDRF:</strong> 3rd Battalion, 24 Inflatable Boats</div>
              <div><strong>Total Distress Calls:</strong> 42 Handled</div>
              <div><strong>Shelters Operating:</strong> 32 Centres Active</div>
              <div><strong>Nodal Officer:</strong> Dr. Rajesh Verma</div>
            </div>
          </div>

          <button
            onClick={() => alert('Downloading official SitRep-IND.pdf...')}
            className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Formatted PDF SitRep</span>
          </button>
        </div>
      </div>
    </div>
  );
}
