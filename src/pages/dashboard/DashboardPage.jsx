import { useAuth } from '../../context/AuthContext';
import AdminDashboard from './AdminDashboard';
import DoctorDashboard from './DoctorDashboard';
import ReceptionistDashboard from './ReceptionistDashboard';
import PatientDashboard from './PatientDashboard';

const BY_ROLE = {
  admin: AdminDashboard,
  doctor: DoctorDashboard,
  receptionist: ReceptionistDashboard,
  patient: PatientDashboard,
};

export default function DashboardPage() {
  const { user } = useAuth();
  const View = BY_ROLE[user.role];
  return <View />;
}
