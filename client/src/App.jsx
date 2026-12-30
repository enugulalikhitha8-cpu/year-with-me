import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProtectedRoute } from './components/common/ProtectedRoute.jsx';
import { LandingPage } from './components/landing/LandingPage.jsx';
import { RegisterPage } from './components/auth/RegisterPage.jsx';
import { LoginPage } from './components/auth/LoginPage.jsx';
import { YearDashboard } from './components/dashboard/YearDashboard.jsx';
import { MonthDetailPage } from './components/month/MonthDetailPage.jsx';

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <YearDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/month/:year/:month"
            element={
              <ProtectedRoute>
                <MonthDetailPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
