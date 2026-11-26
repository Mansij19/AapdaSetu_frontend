import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map, 
  AlertOctagon, 
  Truck, 
  Users, 
  Building2, 
  BrainCircuit, 
  BarChart3, 
  Megaphone, 
  Settings, 
  LogOut, 
  ShieldCheck,
  User,
  ExternalLink
} from 'lucide-react';

export default function GovernmentSidebar({ mobileOpen, onCloseMobile }) {
  const menuItems = [
    { name: 'Overview', path: '/government', exact: true, icon: 'dashboard' },
    { name: 'Live Incident Map', path: '/government/map', icon: 'map' },
    { name: 'Incident Management', path: '/government/incidents', icon: 'emergency' },
    { name: 'Resource Management', path: '/government/resources', icon: 'local_shipping' },
    { name: 'Volunteer Management', path: '/government/volunteers', icon: 'group' },
    { name: 'Shelters & Hospitals', path: '/government/shelters', icon: 'domain' },
    { name: 'AI Insights', path: '/government/ai-insights', icon: 'psychology' },
    { name: 'Analytics & Reports', path: '/government/analytics', icon: 'bar_chart' },
    { name: 'Alerts & Notifications', path: '/government/alerts', icon: 'campaign' },
    { name: 'Settings', path: '/government/settings', icon: 'settings' },
  ];

  const content = (
    <div className="h-full flex flex-col justify-between bg-surface-container-lowest border-r border-slate-200 shadow-xs">
      {/* Brand Header */}
      <div className="flex flex-col min-h-0">
        <div className="h-[68px] px-4 flex items-center gap-3 border-b border-slate-200/80 bg-surface-container-lowest">
          <div className="w-9 h-9 rounded-xl bg-navy flex items-center justify-center text-white shadow-xs shrink-0">
            <span className="material-symbols-outlined text-[20px]">shield_with_house</span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display font-extrabold text-base text-navy tracking-tight truncate leading-tight">
              AapdaSetu
            </span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider truncate">
              Command Center (DEOC)
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-3 overflow-y-auto space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.exact}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-navy text-white shadow-xs font-bold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-navy'
                }`
              }
            >
              <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
              <span className="truncate">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Officer Footer & Switcher */}
      <div className="p-3 border-t border-slate-200/80 bg-surface-container-lowest space-y-2">
        <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-200/70">
          <div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-bold text-xs shrink-0">
            RV
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-navy truncate leading-tight">
              Dr. Rajesh Verma
            </span>
            <span className="text-[10px] font-medium text-slate-500 truncate">
              DEOC Incident Commander
            </span>
          </div>
        </div>

        <Link
          to="/citizen"
          className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-navy hover:bg-slate-100 transition-colors text-xs font-bold border border-slate-200"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View Citizen Portal</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Aside */}
      <aside className="hidden lg:block fixed left-0 top-0 bottom-0 w-[240px] z-50">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative w-[260px] max-w-full h-full bg-white z-10 shadow-xl animate-in slide-in-from-left duration-200">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
