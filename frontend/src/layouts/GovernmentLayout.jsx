import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import GovernmentSidebar from '../components/government/GovernmentSidebar';
import GovernmentHeader from '../components/government/GovernmentHeader';
import AdvisoryBroadcastModal from '../components/government/AdvisoryBroadcastModal';

export default function GovernmentLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [broadcastModalOpen, setBroadcastModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background antialiased flex flex-col">
      {/* Sidebar (Fixed on Desktop, Drawer on Mobile) */}
      <GovernmentSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area (Offset by 240px on lg screens) */}
      <div className="lg:pl-[240px] flex-1 flex flex-col">
        {/* Government Command Header */}
        <GovernmentHeader
          onToggleMobile={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          onBroadcastClick={() => setBroadcastModalOpen(true)}
        />

        {/* Page Content Outlet */}
        <main className="flex-1 w-full bg-background">
          <Outlet context={{ onOpenBroadcast: () => setBroadcastModalOpen(true) }} />
        </main>
      </div>

      {/* Broadcast Advisory Modal */}
      <AdvisoryBroadcastModal
        isOpen={broadcastModalOpen}
        onClose={() => setBroadcastModalOpen(false)}
      />
    </div>
  );
}
