import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CitizenNavbar from '../../components/citizen/CitizenNavbar';
import CitizenFooter from '../../components/citizen/CitizenFooter';
import { 
  AlertTriangle, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  UploadCloud, 
  ShieldAlert, 
  Navigation, 
  Users, 
  HeartHandshake, 
  Info,
  Clock
} from 'lucide-react';

export default function ReportEmergency() {
  const [incidentType, setIncidentType] = useState('Flood');
  const [severity, setSeverity] = useState('Critical');
  const [ward, setWard] = useState('Ward 64 (Bhanwarkua)');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [affectedCount, setAffectedCount] = useState(3);
  const [injuredCount, setInjuredCount] = useState(0);
  const [callerName, setCallerName] = useState('Rahul Sharma');
  const [callerPhone, setCallerPhone] = useState('+91 98261 54321');
  const [gpsDetected, setGpsDetected] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const incidentTypes = [
    { id: 'Flood', label: 'Flash Flood / Waterlogging', icon: 'flood', color: 'text-sky-600' },
    { id: 'Collapse', label: 'Building / Wall Collapse', icon: 'domain_disabled', color: 'text-amber-600' },
    { id: 'Medical', label: 'Medical Emergency', icon: 'medical_services', color: 'text-emerald-600' },
    { id: 'Electrical', label: 'Transformer / Power Arc', icon: 'bolt', color: 'text-yellow-600' },
    { id: 'Stranded', label: 'Stranded Citizens', icon: 'person_alert', color: 'text-rose-600' },
    { id: 'Fire', label: 'Fire / Industrial Hazmat', icon: 'local_fire_department', color: 'text-red-600' },
  ];

  const severityLevels = [
    { id: 'Critical', label: 'Critical (L-1)', desc: 'Life-threatening, water > 3ft, trapped', badge: 'bg-red-50 text-emergency-red border-emergency-red/40' },
    { id: 'High', label: 'High (L-2)', desc: 'Rapidly rising water, access blocked', badge: 'bg-amber/15 text-amber border-amber/40' },
    { id: 'Moderate', label: 'Moderate (L-3)', desc: 'Subway waterlogged, property risk', badge: 'bg-blue-50 text-navy border-navy/30' },
  ];

  const handleDetectGPS = () => {
    setGpsDetected(true);
    setAddress('22.7001° N, 75.8710° E — Near Navlakha Chauraha, A.B. Road, Indore');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ticketId = `IND-EMG-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedTicket({
      id: ticketId,
      type: incidentType,
      severity,
      ward,
      address: address || 'Bhanwarkua Ward 64, Indore',
      affectedCount,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' IST'
    });
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <CitizenNavbar />

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Header Breadcrumb */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/citizen" className="hover:text-navy">Home</Link>
            <span>/</span>
            <span className="text-navy">Report Emergency</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="font-display font-extrabold text-3xl text-navy">
                Report an Emergency <span className="text-xs font-semibold text-slate-500 font-sans block sm:inline sm:ml-2">(आपातकालीन सूचना दर्ज करें)</span>
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Immediate dispatch to Indore District Emergency Operation Center (DEOC) &amp; SDRF Units.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-emergency-red/30 text-emergency-red font-bold text-xs uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emergency-red animate-ping"></span>
                Emergency Hotline: 1077
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Form (8 Cols) */}
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
              {/* Step 1: Incident Type */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h2 className="font-display font-bold text-lg text-navy flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-navy text-white text-xs flex items-center justify-center font-bold">1</span>
                    Incident Type &amp; Priority Triage
                  </h2>
                  <span className="text-xs font-bold text-emergency-red uppercase tracking-wider">* Mandatory</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {incidentTypes.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setIncidentType(t.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between h-24 ${
                        incidentType === t.id
                          ? 'border-navy bg-slate-50 ring-2 ring-navy/10 shadow-xs'
                          : 'border-slate-200/80 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-[24px] ${t.color}`}>
                        {t.icon}
                      </span>
                      <span className="font-bold text-xs text-navy leading-tight">{t.label}</span>
                    </button>
                  ))}
                </div>

                {/* Severity Tier */}
                <div className="pt-2 space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Severity Level
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {severityLevels.map((lvl) => (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setSeverity(lvl.id)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          severity === lvl.id
                            ? `${lvl.badge} ring-2 ring-current/20`
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <div className="font-bold text-xs leading-tight">{lvl.label}</div>
                        <div className="text-[11px] text-slate-500 mt-1">{lvl.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 2: Location */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h2 className="font-display font-bold text-lg text-navy flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-navy text-white text-xs flex items-center justify-center font-bold">2</span>
                    Incident Location (Indore District)
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Ward / Administrative Zone
                    </label>
                    <select
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-navy font-semibold focus:outline-none focus:ring-2 focus:ring-navy/20"
                    >
                      <option value="Ward 64 (Bhanwarkua)">Ward 64 (Bhanwarkua - Navlakha - Sapna Sangeeta)</option>
                      <option value="Ward 45 (Palasia)">Ward 45 (Old Palasia - Greater Kailash)</option>
                      <option value="Ward 22 (Rajwada)">Ward 22 (Rajwada - Sarafa - Malhar Ganj)</option>
                      <option value="Ward 31 (Vijay Nagar)">Ward 31 (Vijay Nagar - Bapat - Scheme 54)</option>
                      <option value="Ward 55 (Annapurna)">Ward 55 (Annapurna - Usha Nagar - Dravid Nagar)</option>
                      <option value="Ward 12 (Sanwer Road)">Ward 12 (Sanwer Road Industrial Sector)</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        GPS Coordinates
                      </label>
                      <button
                        type="button"
                        onClick={handleDetectGPS}
                        className="text-[11px] font-bold text-navy hover:text-emergency-red flex items-center gap-1 cursor-pointer"
                      >
                        <Navigation className="w-3 h-3 text-emergency-red" />
                        {gpsDetected ? 'GPS Pinned ✓' : 'Auto-detect GPS'}
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. 22.7001° N, 75.8710° E"
                      value={gpsDetected ? '22.7001° N, 75.8710° E (Accuracy: 4m)' : ''}
                      readOnly
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-mono text-slate-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Landmark / Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Near Sapna Sangeeta Cinema, Lane 3, House 42"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                </div>
              </div>

              {/* Step 3: Impact & Description */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h2 className="font-display font-bold text-lg text-navy flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-navy text-white text-xs flex items-center justify-center font-bold">3</span>
                    Impact Details &amp; People Affected
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      People Needing Rescue / Stranded
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAffectedCount(Math.max(1, affectedCount - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="font-display font-extrabold text-lg text-navy w-8 text-center">
                        {affectedCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAffectedCount(affectedCount + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Injured / Requiring Medical Aid
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setInjuredCount(Math.max(0, injuredCount - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="font-display font-extrabold text-lg text-navy w-8 text-center">
                        {injuredCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setInjuredCount(injuredCount + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Situation Description &amp; Specific Hazards
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe water depth, presence of infants/elderly, electrical wires, collapsed passages..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                </div>

                {/* Upload simulation */}
                <div className="p-4 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/50 hover:bg-slate-50 transition-colors flex flex-col items-center justify-center text-center">
                  <UploadCloud className="w-7 h-7 text-slate-400 mb-1" />
                  <span className="text-xs font-bold text-navy">Attach Photos or Short Video (Optional)</span>
                  <span className="text-[11px] text-slate-500">Helps QRT gauge water level &amp; boat accessibility</span>
                </div>
              </div>

              {/* Step 4: Contact */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h2 className="font-display font-bold text-lg text-navy flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-navy text-white text-xs flex items-center justify-center font-bold">4</span>
                    Caller Contact Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={callerName}
                      onChange={(e) => setCallerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Mobile Number (Keep Reachable) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={callerPhone}
                      onChange={(e) => setCallerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
                <div className="text-xs text-slate-500 font-medium">
                  By dispatching, you confirm this information is urgent and accurate under DDMA disaster protocols.
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emergency-red hover:bg-emergency-red-dark text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[20px]">e911_emergency</span>
                  <span>Transmit Emergency Dispatch</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Sidebar: Guidelines & Helplines (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Helplines Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
              <h3 className="font-display font-bold text-base text-navy flex items-center gap-2">
                <Phone className="w-4 h-4 text-emergency-red" />
                Emergency Helplines
              </h3>
              <div className="space-y-2.5 text-xs">
                <a 
                  href="tel:1077" 
                  className="flex items-center justify-between p-3 rounded-xl bg-red-50/70 border border-emergency-red/20 text-emergency-red font-bold hover:bg-red-50 transition-colors"
                >
                  <div>
                    <div>District Flood Control Room</div>
                    <div className="text-[11px] font-normal text-slate-600">Collectorate Indore 24/7</div>
                  </div>
                  <span className="text-sm font-extrabold">1077</span>
                </a>

                <a 
                  href="tel:112" 
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-navy font-bold hover:bg-slate-100 transition-colors"
                >
                  <div>
                    <div>Emergency SOS &amp; Police</div>
                    <div className="text-[11px] font-normal text-slate-500">Pan-India Unified Hotline</div>
                  </div>
                  <span className="text-sm font-extrabold">112</span>
                </a>

                <a 
                  href="tel:108" 
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-navy font-bold hover:bg-slate-100 transition-colors"
                >
                  <div>
                    <div>Free Ambulance Service</div>
                    <div className="text-[11px] font-normal text-slate-500">ALS / BLS Emergency Fleet</div>
                  </div>
                  <span className="text-sm font-extrabold">108</span>
                </a>
              </div>
            </div>

            {/* Reporting Guidelines Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-3">
              <h3 className="font-display font-bold text-base text-navy flex items-center gap-2">
                <Info className="w-4 h-4 text-navy" />
                Reporting Guidelines
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-navy mt-1.5 shrink-0"></span>
                  <span><strong>Stay On The Line:</strong> Keep your mobile phone free after transmitting so the field responder can confirm your exact house/landmark.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-navy mt-1.5 shrink-0"></span>
                  <span><strong>Move Upwards:</strong> If water level is rising, move to the first floor or rooftop with drinking water and warm clothing.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-navy mt-1.5 shrink-0"></span>
                  <span><strong>Turn Off Breakers:</strong> Disconnect main electrical switches to prevent electrocution before evacuating.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <CitizenFooter />

      {/* Confirmation Modal */}
      {submittedTicket && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-in zoom-in-95 duration-150">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-green mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-navy">
                Emergency Dispatch Activated
              </h3>
              <p className="text-xs text-slate-500">
                Ticket transmitted to Indore District Emergency Operations Center (DEOC).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Tracking Reference:</span>
                <span className="font-mono font-bold text-navy">{submittedTicket.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Incident Category:</span>
                <span className="font-semibold text-slate-800">{submittedTicket.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Severity:</span>
                <span className="font-bold text-emergency-red">{submittedTicket.severity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <span className="font-semibold text-slate-800 truncate max-w-[200px]">{submittedTicket.ward}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="font-bold text-emerald-600">Dispatched (QRT Alerted)</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                to="/citizen/my-reports"
                className="w-full py-2.5 px-4 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs text-center transition-colors shadow-xs"
              >
                Track Status in My Reports →
              </Link>
              <button
                onClick={() => setSubmittedTicket(null)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-navy"
              >
                Close Notification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
