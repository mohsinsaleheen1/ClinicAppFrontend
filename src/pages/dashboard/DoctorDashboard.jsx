import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import DataState from '../../components/ui/DataState';
import StatCard from '../../components/dashboard/StatCard';
import AppointmentTable from '../../components/appointments/AppointmentTable';
import useFetch from '../../hooks/useFetch';
import { appointmentsApi, statsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const stats = useFetch(() => statsApi.doctor());
  const today = useFetch(() => appointmentsApi.schedule());
  const s = stats.data?.stats;

  return (
    <>
      <PageHeader title={`Good day, Dr. ${user.name}`} subtitle="Your schedule and activity." />
      <DataState loading={stats.loading} error={stats.error} onRetry={stats.reload}>
        {s && (
          <div className="stat-grid">
            <StatCard label="Today's appointments" value={s.dailyAppointments} icon="calendar" />
            <StatCard label="This month" value={s.monthlyAppointments} icon="clock" tone="blue" />
            <StatCard label="Completed this month" value={s.monthlyCompleted} icon="check" tone="purple" />
            <StatCard label="Prescriptions written" value={s.prescriptionCount} icon="pill" tone="amber" />
          </div>
        )}
      </DataState>

      <div className="section-gap">
        <Card
          title="Today's schedule"
          flush
          action={<Link to="/appointments" className="btn btn-outline btn-sm">All appointments</Link>}
        >
          <DataState
            loading={today.loading}
            error={today.error}
            onRetry={today.reload}
            empty={today.data?.appointments?.length === 0}
            emptyTitle="No appointments today"
            emptyText="Enjoy the quiet. New bookings will show up here."
          >
            {today.data && (
              <AppointmentTable appointments={today.data.appointments} role="doctor" compact />
            )}
          </DataState>
        </Card>
      </div>
    </>
  );
}
