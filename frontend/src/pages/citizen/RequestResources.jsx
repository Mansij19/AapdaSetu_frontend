import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CitizenNavbar from '../../components/citizen/CitizenNavbar';
import CitizenFooter from '../../components/citizen/CitizenFooter';
import { 
  Package, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  AlertCircle, 
  Users, 
  Info,
  Droplet,
  Utensils,
  Stethoscope,
  Baby,
  Tent,
  Ship,
  Sparkles
} from 'lucide-react';

export default function RequestResources() {
  const [selectedResources, setSelectedResources] = useState(['water', 'food']);
  const [quantityPersons, setQuantityPersons] = useState(4);
  const [hasInfants, setHasInfants] = useState(false);
  const [hasElderly, setHasElderly] = useState(true);
  const [hasInjured, setHasInjured] = useState(false);
  const [ward, setWard] = useState('Ward 64 (Bhanwarkua)');
  const [address, setAddress] = useState('Lane 4, Near Sapna Sangeeta Road, Anand Nagar');
  const [contactName, setContactName] = useState('Rahul Sharma');
  const [contactPhone, setContactPhone] = useState('+91 98261 54321');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const resourceOptions = [
    { id: 'water', label: 'Drinking Water Tanker / Cans', icon: 'water_drop', desc: 'Potable water containers (PHED verified)' },
    { id: 'food', label: 'Food & Dry Ration Packets', icon: 'lunch_dining', desc: 'Ready-to-eat dry meal kits (3 days)' },
    { id: 'medical', label: 'First Aid & Chronic Medicine', icon: 'medical_services', desc: 'Emergency bandages, ORS, inhalers' },
    { id: 'infant', label: 'Baby Food & Diapers', icon: 'child_care', desc: 'Infant milk formula, lactogen, supplies' },
    { id: 'tarpaulin', label: 'Tarpaulin & Emergency Tents', icon: 'roofing', desc: 'Waterproof protective cover for leaks' },
    { id: 'boat', label: 'Emergency Evacuation Boat', icon: 'sailing', desc: 'For streets submerged > 3.5 feet' },
  ];

  const toggleResource = (id) => {
    if (selectedResources.includes(id)) {
      if (selectedResources.length > 1) {
        setSelectedResources(selectedResources.filter(item => item !== id));
      }
    } else {
      setSelectedResources([...selectedResources, id]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const refId = `IND-RES-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedTicket({
      id: refId,
      resources: selectedResources,
      persons: quantityPersons,
      ward,
      address,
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
            <span className="text-navy">Request Emergency Resources</span>
          </div>
          <div>
            <h1 className="font-display font-extrabold text-3xl text-navy">
              Request Emergency Resources <span className="text-xs font-semibold text-slate-500 font-sans block sm:inline sm:ml-2">(राहत सामग्री मांग)</span>
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Requisition municipal food packets, potable drinking water, medical kits, and baby care for flood-affected families.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
              {/* Step 1: Select Resources */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h2 className="font-display font-bold text-lg text-navy flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-navy text-white text-xs flex items-center justify-center font-bold">1</span>
                    Select Essential Relief Supplies Needed
                  </h2>
                  <span className="text-xs font-bold text-navy">
                    {selectedResources.length} Selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {resourceOptions.map((res) => {
                    const isSelected = selectedResources.includes(res.id);
                    return (
                      <div
                        key={res.id}
                        onClick={() => toggleResource(res.id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'border-navy bg-slate-50 ring-2 ring-navy/15 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-navy text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          <span className="material-symbols-outlined text-[20px]">{res.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-navy">{res.label}</span>
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => {}}
                              className="w-4 h-4 rounded text-navy focus:ring-navy pointer-events-none"
                            />
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">{res.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Household & Special Care */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h2 className="font-display font-bold text-lg text-navy flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-navy text-white text-xs flex items-center justify-center font-bold">2</span>
                    Household Size &amp; Priority Needs
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Number of Individuals in Need
                    </label>
                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setQuantityPersons(Math.max(1, quantityPersons - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="font-display font-extrabold text-xl text-navy w-12 text-center">
                        {quantityPersons}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantityPersons(quantityPersons + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                      >
                        +
                      </button>
                      <span className="text-xs text-slate-500 font-medium ml-2">persons</span>
                    </div>
                  </div>

                  {/* Priority Checkboxes */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Special Vulnerabilities Present:
                    </span>
                    <div className="space-y-1.5 text-xs text-slate-700">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hasInfants}
                          onChange={(e) => setHasInfants(e.target.checked)}
                          className="rounded text-navy focus:ring-navy"
                        />
                        <span>Infants / Toddlers (under 3 years)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hasElderly}
                          onChange={(e) => setHasElderly(e.target.checked)}
                          className="rounded text-navy focus:ring-navy"
                        />
                        <span>Senior Citizens (65+ years)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hasInjured}
                          onChange={(e) => setHasInjured(e.target.checked)}
                          className="rounded text-navy focus:ring-navy"
                        />
                        <span>Injured / Bedridden Citizen</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Delivery Location & Contact */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h2 className="font-display font-bold text-lg text-navy flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-navy text-white text-xs flex items-center justify-center font-bold">3</span>
                    Delivery Location &amp; Contact Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Ward / Sector *
                    </label>
                    <select
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-navy font-semibold focus:outline-none focus:ring-2 focus:ring-navy/20"
                    >
                      <option value="Ward 64 (Bhanwarkua)">Ward 64 (Bhanwarkua - Navlakha)</option>
                      <option value="Ward 45 (Palasia)">Ward 45 (Palasia - Old Palasia)</option>
                      <option value="Ward 22 (Rajwada)">Ward 22 (Rajwada - Sarafa)</option>
                      <option value="Ward 31 (Vijay Nagar)">Ward 31 (Vijay Nagar)</option>
                      <option value="Ward 55 (Annapurna)">Ward 55 (Annapurna)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Delivery Address / Shelter / House *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. Lane 4, House 12, Anand Nagar"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Reachable Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Special Accessibility Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    placeholder="e.g. Ground floor flooded, access via rear lane or rooftop ladder..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-xs text-slate-500 font-medium">
                  Relief packets are distributed free of cost through Indore Municipal Corporation.
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Package className="w-4 h-4" />
                  <span>Submit Resource Request</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Information & Depots */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
              <h3 className="font-display font-bold text-base text-navy flex items-center gap-2">
                <Info className="w-4 h-4 text-navy" />
                How Request Tracking Works
              </h3>
              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-navy font-bold flex items-center justify-center shrink-0">1</span>
                  <span><strong>Verification:</strong> The Ward Nodal Officer verifies stock availability at the nearest distribution depot.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-navy font-bold flex items-center justify-center shrink-0">2</span>
                  <span><strong>Packaging:</strong> Food rations and water cans are loaded onto municipal mini-trucks or boat runners.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-100 text-navy font-bold flex items-center justify-center shrink-0">3</span>
                  <span><strong>Delivery:</strong> The responder calls the registered phone number upon arriving at the designated drop point.</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-3">
              <h3 className="font-display font-bold text-base text-navy">Primary Relief Depots</h3>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="font-bold text-navy">Nehru Stadium Mega Depot</div>
                  <div className="text-[11px] text-slate-500">Residency Area • Stock: 3,200 kits</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="font-bold text-navy">IMC Central Workshop Depo</div>
                  <div className="text-[11px] text-slate-500">Annapurna Road • Stock: 1,800 kits</div>
                </div>
              </div>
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
                Resource Request Submitted
              </h3>
              <p className="text-xs text-slate-500">
                Assigned to Nehru Stadium Relief Depot for verification and dispatch.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Ticket ID:</span>
                <span className="font-mono font-bold text-navy">{submittedTicket.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Beneficiaries:</span>
                <span className="font-semibold text-slate-800">{submittedTicket.persons} Persons</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Destination:</span>
                <span className="font-semibold text-slate-800 truncate max-w-[200px]">{submittedTicket.ward}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Initial Status:</span>
                <span className="font-bold text-navy">Under Triage</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                to="/citizen/my-reports"
                className="w-full py-2.5 px-4 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs text-center transition-colors shadow-xs"
              >
                Track in My Reports Console →
              </Link>
              <button
                onClick={() => setSubmittedTicket(null)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-navy"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
