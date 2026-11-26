import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CitizenNavbar from '../../components/citizen/CitizenNavbar';
import CitizenFooter from '../../components/citizen/CitizenFooter';
import { INITIAL_USER_PROFILE } from '../../services/mockData';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Shield, 
  Heart, 
  Bell, 
  CheckCircle,
  Plus,
  Trash2
} from 'lucide-react';

export default function CitizenProfile() {
  const [profile, setProfile] = useState(INITIAL_USER_PROFILE);
  const [savedNotification, setSavedNotification] = useState(false);
  const [newContactName, setNewContactName] = useState('');
  const [newContactRel, setNewContactRel] = useState('Parent');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [showAddContact, setShowAddContact] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 3000);
  };

  const addContact = () => {
    if (!newContactName || !newContactPhone) return;
    setProfile({
      ...profile,
      emergencyContacts: [
        ...profile.emergencyContacts,
        { name: newContactName, relationship: newContactRel, phone: newContactPhone }
      ]
    });
    setNewContactName('');
    setNewContactPhone('');
    setShowAddContact(false);
  };

  const removeContact = (idx) => {
    setProfile({
      ...profile,
      emergencyContacts: profile.emergencyContacts.filter((_, i) => i !== idx)
    });
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <CitizenNavbar />

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Header Breadcrumb */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/citizen" className="hover:text-navy">Home</Link>
            <span>/</span>
            <span className="text-navy">Citizen Profile &amp; Emergency Settings</span>
          </div>
          <div>
            <h1 className="font-display font-extrabold text-3xl text-navy">
              Citizen Profile &amp; Emergency Settings <span className="text-xs font-semibold text-slate-500 font-sans block sm:inline sm:ml-2">(नागरिक प्रोफ़ाइल)</span>
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Personal emergency identity, verified residential ward in Indore, medical triage details, and SMS alert preferences.
            </p>
          </div>
        </div>

        {savedNotification && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-green/30 text-green font-bold text-xs flex items-center gap-2 animate-in fade-in duration-200">
            <CheckCircle className="w-4 h-4 text-green" />
            <span>Profile and emergency preferences updated successfully!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Personal Information (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Identity Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <div className="w-16 h-16 rounded-2xl bg-navy text-white flex items-center justify-center font-display font-extrabold text-2xl shadow-xs">
                  {profile.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-navy leading-tight">
                    {profile.name}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Indore Resident ID • Aadhaar Ending ****{profile.aadhaarLast4}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-green">
                    <Shield className="w-3 h-3" />
                    Verified Citizen Record
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Full Legal Name
                  </label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Mobile Number (SMS Alert Target)
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Blood Group (for Triage)
                  </label>
                  <select
                    value={profile.bloodGroup}
                    onChange={(e) => setProfile({ ...profile, bloodGroup: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-navy/20"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Residential Address (Indore)
                </label>
                <input
                  type="text"
                  value={profile.address}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Critical Medical Notes (Allergies, Mobility, Daily Inhalers)
                </label>
                <textarea
                  rows={2}
                  value={profile.medicalNotes}
                  onChange={(e) => setProfile({ ...profile, medicalNotes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
                />
              </div>
            </div>

            {/* Emergency Contacts Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-base text-navy flex items-center gap-2">
                    <Heart className="w-4 h-4 text-emergency-red" />
                    Emergency Contacts (Emergency SOS Dial Roster)
                  </h3>
                  <p className="text-xs text-slate-500">Notified automatically when you trigger SOS</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddContact(!showAddContact)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Contact</span>
                </button>
              </div>

              {showAddContact && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="Contact Name"
                      value={newContactName}
                      onChange={(e) => setNewContactName(e.target.value)}
                      className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <select
                      value={newContactRel}
                      onChange={(e) => setNewContactRel(e.target.value)}
                      className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    >
                      <option value="Parent">Parent</option>
                      <option value="Spouse">Spouse</option>
                      <option value="Sibling">Sibling</option>
                      <option value="Child">Child</option>
                      <option value="Neighbor">Neighbor</option>
                    </select>
                    <input
                      type="tel"
                      placeholder="Phone (+91)"
                      value={newContactPhone}
                      onChange={(e) => setNewContactPhone(e.target.value)}
                      className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddContact(false)}
                      className="px-3 py-1 text-xs text-slate-500 hover:text-navy"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={addContact}
                      className="px-4 py-1.5 bg-navy text-white text-xs font-bold rounded-lg"
                    >
                      Save Contact
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {profile.emergencyContacts.map((c, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                    <div>
                      <span className="font-bold text-navy">{c.name}</span>
                      <span className="text-slate-400 ml-2">({c.relationship})</span>
                      <div className="text-slate-600 font-mono mt-0.5">{c.phone}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeContact(idx)}
                      className="p-1 text-slate-400 hover:text-emergency-red transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Preferences & Save (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <h3 className="font-display font-bold text-base text-navy flex items-center gap-2">
                <Bell className="w-4 h-4 text-navy" />
                Emergency Notification Channels
              </h3>

              <div className="space-y-3 text-xs">
                <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.smsAlerts}
                    onChange={(e) => setProfile({ ...profile, smsAlerts: e.target.checked })}
                    className="w-4 h-4 rounded text-navy focus:ring-navy mt-0.5"
                  />
                  <div>
                    <div className="font-bold text-navy">Priority SMS Broadcasts</div>
                    <div className="text-slate-500">Immediate CAP emergency texts from Collectorate Indore.</div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.whatsappAlerts}
                    onChange={(e) => setProfile({ ...profile, whatsappAlerts: e.target.checked })}
                    className="w-4 h-4 rounded text-navy focus:ring-navy mt-0.5"
                  />
                  <div>
                    <div className="font-bold text-navy">WhatsApp Safety Updates</div>
                    <div className="text-slate-500">Official evacuation corridor maps and subway advisories.</div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.sirenAlerts}
                    onChange={(e) => setProfile({ ...profile, sirenAlerts: e.target.checked })}
                    className="w-4 h-4 rounded text-navy focus:ring-navy mt-0.5"
                  />
                  <div>
                    <div className="font-bold text-navy">Indore Municipal Acoustic Siren Alerts</div>
                    <div className="text-slate-500">Audible warning when Kahn or Saraswati river reaches flood line.</div>
                  </div>
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs transition-colors shadow-sm cursor-pointer"
                >
                  Save Profile Preferences
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>

      <CitizenFooter />
    </div>
  );
}
