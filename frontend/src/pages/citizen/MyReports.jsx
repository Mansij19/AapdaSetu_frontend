import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CitizenNavbar from '../../components/citizen/CitizenNavbar';
import CitizenFooter from '../../components/citizen/CitizenFooter';
import { SAMPLE_CITIZEN_REPORTS } from '../../services/mockData';
import { 
  ClipboardList, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  Shield,
  Activity,
  ArrowRight
} from 'lucide-react';

export default function MyReports() {
  const [activeTab, setActiveTab] = useState('incidents'); // 'incidents' | 'resources'
  const [selectedReport, setSelectedReport] = useState(SAMPLE_CITIZEN_REPORTS[0]);

  const incidentReports = SAMPLE_CITIZEN_REPORTS.filter(r => r.id.includes('EMG'));
  const resourceReports = SAMPLE_CITIZEN_REPORTS.filter(r => r.id.includes('RES'));

  const reportsList = activeTab === 'incidents' ? incidentReports : resourceReports;

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <CitizenNavbar />

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Header Breadcrumb */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/citizen" className="hover:text-navy">Home</Link>
            <span>/</span>
            <span className="text-navy">My Reports &amp; Requests</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display font-extrabold text-3xl text-navy">
                Citizen Tracking Console <span className="text-xs font-semibold text-slate-500 font-sans block sm:inline sm:ml-2">(मेरी रिपोर्ट एवं अनुरोध)</span>
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Track live status, unit dispatch, and field resolution timelines for your submitted emergencies.
              </p>
            </div>
            <Link
              to="/citizen/report"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emergency-red text-white text-xs font-bold hover:bg-emergency-red-dark transition-colors shadow-xs self-start sm:self-auto"
            >
              <span className="material-symbols-outlined text-[16px]">add_alert</span>
              <span>File New Report</span>
            </Link>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => {
              setActiveTab('incidents');
              if (incidentReports.length > 0) setSelectedReport(incidentReports[0]);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'incidents'
                ? 'bg-navy text-white shadow-xs'
                : 'text-slate-600 hover:text-navy hover:bg-slate-100'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">crisis_alert</span>
            <span>Emergency Incident Reports ({incidentReports.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('resources');
              if (resourceReports.length > 0) setSelectedReport(resourceReports[0]);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'resources'
                ? 'bg-navy text-white shadow-xs'
                : 'text-slate-600 hover:text-navy hover:bg-slate-100'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">medical_services</span>
            <span>Resource Requests ({resourceReports.length})</span>
          </button>
        </div>

        {/* Two-Column Tracking View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Tickets List (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            {reportsList.map((item) => {
              const isSelected = selectedReport?.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedReport(item)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'border-navy bg-white shadow-md ring-2 ring-navy/10'
                      : 'border-slate-200 bg-white hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-navy">
                      #{item.id}
                    </span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      item.status === 'Resolved' ? 'bg-emerald-50 text-green' :
                      item.status === 'In Progress' ? 'bg-blue-50 text-navy' : 'bg-amber/15 text-amber'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-sm text-navy leading-snug">
                    {item.type}
                  </h3>

                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-emergency-red shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.date}
                    </span>
                    <span className="font-semibold text-navy flex items-center gap-0.5">
                      View Details →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detailed Tracker Card (7 Cols) */}
          <div className="lg:col-span-7">
            {selectedReport ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-navy px-2 py-0.5 bg-slate-100 rounded">
                        #{selectedReport.id}
                      </span>
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        selectedReport.status === 'Resolved' ? 'bg-emerald-50 text-green' : 'bg-blue-50 text-navy'
                      }`}>
                        {selectedReport.status}
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-xl text-navy mt-1.5">
                      {selectedReport.type}
                    </h2>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-emergency-red" />
                      {selectedReport.location}
                    </p>
                  </div>

                  <div className="text-left sm:text-right text-xs text-slate-500 shrink-0">
                    <div>Logged: <strong>{selectedReport.date}</strong></div>
                    <div>District: <strong>Indore (DDMA)</strong></div>
                  </div>
                </div>

                {/* Assigned Tactical Responder Unit */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">near_me</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Assigned Responding Unit
                      </span>
                      <div className="font-bold text-sm text-navy">{selectedReport.assignedUnit}</div>
                      <div className="text-xs text-slate-500">{selectedReport.contactPerson}</div>
                    </div>
                  </div>
                  <a
                    href="tel:1077"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-navy text-xs font-bold hover:bg-slate-100 transition-colors shadow-2xs self-start sm:self-auto"
                  >
                    <Phone className="w-3.5 h-3.5 text-emergency-red" />
                    <span>Call Unit</span>
                  </a>
                </div>

                {/* Live Progress Stepper */}
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-sm text-navy uppercase tracking-wider">
                    Response Milestones
                  </h3>

                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    {['Received', 'Dispatched', 'On-Scene', 'Resolved'].map((step, idx) => {
                      const isComplete = selectedReport.statusStep >= idx + 1;
                      const isCurrent = selectedReport.statusStep === idx + 1;
                      return (
                        <div key={step} className="space-y-1.5">
                          <div className={`w-full h-1.5 rounded-full ${
                            isComplete ? 'bg-navy' : 'bg-slate-200'
                          }`}></div>
                          <span className={`block text-[11px] font-bold ${
                            isCurrent ? 'text-emergency-red font-extrabold' : isComplete ? 'text-navy' : 'text-slate-400'
                          }`}>
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Audit Timeline */}
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-sm text-navy uppercase tracking-wider">
                    Chronological Audit Log
                  </h3>
                  <div className="space-y-3 border-l-2 border-slate-200 pl-4 ml-2">
                    {selectedReport.timeline.map((item, idx) => (
                      <div key={idx} className="relative space-y-0.5">
                        <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-navy border-2 border-white"></div>
                        <div className="text-[11px] font-mono font-bold text-slate-500">{item.time}</div>
                        <div className="text-xs text-slate-700 font-semibold">{item.event}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emergency Escalation Pill */}
                <div className="p-3.5 rounded-xl bg-amber/10 border border-amber/30 text-xs text-slate-700 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-amber text-[20px]">shield_alert</span>
                    <span>Situation worsened or water level rose further?</span>
                  </div>
                  <a
                    href="tel:1077"
                    className="font-bold text-emergency-red hover:underline shrink-0"
                  >
                    Escalate via 1077 →
                  </a>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-slate-400">
                Select a report to view live timeline.
              </div>
            )}
          </div>
        </div>
      </main>

      <CitizenFooter />
    </div>
  );
}
