import React from 'react';
import { AI_PREDICTIONS } from '../../services/mockData';
import { 
  BrainCircuit, 
  TrendingUp, 
  CloudRain, 
  AlertTriangle, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  Droplets,
  Layers
} from 'lucide-react';

export default function AiInsightsPage() {
  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>AI Early Warning &amp; Predictive Inundation Engine</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-navy">
            AI Insights &amp; Flood Scenario Projections
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Hydrological ML models combining Doppler radar precipitation data, Khan &amp; Saraswati drainage basins, and DEM elevation maps.
          </p>
        </div>
      </div>

      {/* Top 3 AI Actionable Recommendations */}
      <div className="space-y-3">
        <h2 className="font-display font-bold text-base text-navy flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-indigo-600" />
          <span>Real-Time AI Tactical Recommendations</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {AI_PREDICTIONS.aiRecommendations.map((rec) => (
            <div
              key={rec.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider ${
                    rec.priority === 'CRITICAL' ? 'bg-red-100 text-emergency-red' :
                    rec.priority === 'HIGH' ? 'bg-amber/15 text-amber' : 'bg-slate-100 text-navy'
                  }`}>
                    {rec.priority} Priority
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">{rec.id}</span>
                </div>
                <h3 className="font-display font-bold text-sm text-navy mt-2 leading-snug">
                  {rec.action}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {rec.rationale}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Model Confidence: 94.2%
                </span>
                <button
                  onClick={() => alert(`Executed AI Directive: ${rec.action}`)}
                  className="px-3 py-1 rounded-lg bg-navy hover:bg-navy-dark text-white font-bold text-[11px] transition-colors"
                >
                  Execute Directive
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Inundation Risk Matrix & Rainfall Forecast Curve */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inundation Risk Matrix (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h3 className="font-display font-bold text-base text-navy">
                Vulnerable Ward Inundation Projections
              </h3>
              <p className="text-xs text-slate-500">Predicted peak water height within next 2-6 hours</p>
            </div>
            <span className="text-xs font-mono font-bold text-navy bg-slate-100 px-2 py-0.5 rounded">
              Hydrology Model v3.2
            </span>
          </div>

          <div className="space-y-3">
            {AI_PREDICTIONS.inundationRisk.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-navy">{item.zone}</span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                    item.riskLevel === 'Critical' ? 'bg-red-100 text-emergency-red' :
                    item.riskLevel === 'High' ? 'bg-amber/15 text-amber' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {item.riskScore}% Risk ({item.riskLevel})
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.riskScore > 80 ? 'bg-emergency-red' : item.riskScore > 70 ? 'bg-amber' : 'bg-navy'
                    }`}
                    style={{ width: `${item.riskScore}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-600 pt-1">
                  <div>Peak In: <strong>{item.timeToPeak}</strong></div>
                  <div>Predicted Depth: <strong className="text-emergency-red">{item.predictedDepth}</strong></div>
                  <div>Est. Evacuees: <strong>{item.evacueesEst} citizens</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6-Hour Rainfall Forecast (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CloudRain className="w-5 h-5 text-sky-600" />
                <h3 className="font-display font-bold text-base text-navy">
                  Doppler Radar Rainfall Curve
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Next 6 Hours</span>
            </div>

            <div className="space-y-3 pt-3">
              {AI_PREDICTIONS.rainfallForecast.map((rf, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="font-mono font-bold text-navy w-14">{rf.hour} IST</div>
                  <div className="flex-1 px-3">
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-sky-600 rounded-full"
                        style={{ width: `${(rf.mm / 50) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="font-bold text-slate-800 w-16 text-right">{rf.mm} mm/hr</div>
                  <div className="text-[10px] text-slate-500 w-24 text-right">{rf.intensity}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-indigo-50/80 border border-indigo-200/60 text-xs text-indigo-900 space-y-1">
            <span className="font-bold block">Model Advisory Note:</span>
            <p className="text-[11px] leading-relaxed">
              Peak storm cell will traverse Indore South-West to North-East corridor between 16:30 and 17:30 IST. Sluice gate outflow will peak at 18:00 IST.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
