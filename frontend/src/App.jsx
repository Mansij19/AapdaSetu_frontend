import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Citizen Portal Pages
import CitizenHome from './pages/citizen/CitizenHome';
import ReportEmergency from './pages/citizen/ReportEmergency';
import FindNearbyHelp from './pages/citizen/FindNearbyHelp';
import RequestResources from './pages/citizen/RequestResources';
import MyReports from './pages/citizen/MyReports';
import CitizenProfile from './pages/citizen/CitizenProfile';

// Government Portal Pages & Layout
import GovernmentLayout from './layouts/GovernmentLayout';
import GovernmentDashboard from './pages/government/GovernmentDashboard';
import LiveIncidentMapPage from './pages/government/LiveIncidentMapPage';
import IncidentManagementPage from './pages/government/IncidentManagementPage';
import ResourceManagementPage from './pages/government/ResourceManagementPage';
import SheltersHospitalsPage from './pages/government/SheltersHospitalsPage';
import VolunteerManagementPage from './pages/government/VolunteerManagementPage';
import AiInsightsPage from './pages/government/AiInsightsPage';
import AlertsNotificationsPage from './pages/government/AlertsNotificationsPage';
import AnalyticsReportsPage from './pages/government/AnalyticsReportsPage';
import SettingsAdminPage from './pages/government/SettingsAdminPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect to Citizen Portal */}
        <Route path="/" element={<Navigate to="/citizen" replace />} />

        {/* Citizen Portal Routes */}
        <Route path="/citizen" element={<CitizenHome />} />
        <Route path="/citizen/report" element={<ReportEmergency />} />
        <Route path="/citizen/find-help" element={<FindNearbyHelp />} />
        <Route path="/citizen/request-resources" element={<RequestResources />} />
        <Route path="/citizen/my-reports" element={<MyReports />} />
        <Route path="/citizen/profile" element={<CitizenProfile />} />

        {/* Government Portal Subroutes */}
        <Route path="/government" element={<GovernmentLayout />}>
          <Route index element={<GovernmentDashboard />} />
          <Route path="map" element={<LiveIncidentMapPage />} />
          <Route path="incidents" element={<IncidentManagementPage />} />
          <Route path="resources" element={<ResourceManagementPage />} />
          <Route path="volunteers" element={<VolunteerManagementPage />} />
          <Route path="shelters" element={<SheltersHospitalsPage />} />
          <Route path="ai-insights" element={<AiInsightsPage />} />
          <Route path="analytics" element={<AnalyticsReportsPage />} />
          <Route path="alerts" element={<AlertsNotificationsPage />} />
          <Route path="settings" element={<SettingsAdminPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/citizen" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
