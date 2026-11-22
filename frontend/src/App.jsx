
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import CitizenHome from './pages/citizen/CitizenHome';
import GovernmentDashboard from './pages/government/GovernmentDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/citizen" replace />}
        />

        <Route
          path="/citizen"
          element={<CitizenHome />}
        />

        <Route
          path="/government"
          element={<GovernmentDashboard />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
