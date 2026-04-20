import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import CerberusAppsPage from './pages/CerberusAppsPage';
import MHSSearchPage from './pages/MHSSearchPage';
import MHSSearchResultsPage from './pages/MHSSearchResultsPage';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState('');

  const handleLogin = (user: string) => {
    setAuthenticated(true);
    setUsername(user);
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setUsername('');
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/login"
          element={
            <LoginPage authenticated={authenticated} onLogin={handleLogin} />
          }
        />
        <Route
          path="/cerberus-apps"
          element={
            <ProtectedRoute authenticated={authenticated}>
              <CerberusAppsPage username={username} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProtectedRoute authenticated={authenticated}>
              <MHSSearchPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mhs-searchresults"
          element={
            <ProtectedRoute authenticated={authenticated}>
              <MHSSearchResultsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
