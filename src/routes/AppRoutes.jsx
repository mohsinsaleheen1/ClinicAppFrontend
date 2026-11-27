import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from './ProtectedRoute';
import DashboardLayout from '../components/layout/DashboardLayout';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import VerifyOtpPage from '../pages/auth/VerifyOtpPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import StaffPage from '../pages/staff/StaffPage';
import PatientsPage from '../pages/patients/PatientsPage';
import PatientDetailPage from '../pages/patients/PatientDetailPage';
import MyHistoryPage from '../pages/patients/MyHistoryPage';
import AppointmentsPage from '../pages/appointments/AppointmentsPage';
import PrescriptionsPage from '../pages/prescriptions/PrescriptionsPage';
import ProfilePage from '../pages/profile/ProfilePage';
import NotFoundPage from '../pages/errors/NotFoundPage';
import ForbiddenPage from '../pages/errors/ForbiddenPage';

const STAFF = ['admin', 'doctor', 'receptionist'];

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/verify-otp" element={<PublicRoute><VerifyOtpPage /></PublicRoute>} />

      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/forbidden" element={<ForbiddenPage />} />

        <Route path="/staff" element={<ProtectedRoute roles={['admin']}><StaffPage /></ProtectedRoute>} />
        <Route path="/patients" element={<ProtectedRoute roles={STAFF}><PatientsPage /></ProtectedRoute>} />
        <Route path="/patients/:id" element={<ProtectedRoute roles={STAFF}><PatientDetailPage /></ProtectedRoute>} />
        <Route
          path="/prescriptions"
          element={<ProtectedRoute roles={['admin', 'doctor', 'patient']}><PrescriptionsPage /></ProtectedRoute>}
        />
        <Route path="/my-history" element={<ProtectedRoute roles={['patient']}><MyHistoryPage /></ProtectedRoute>} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
