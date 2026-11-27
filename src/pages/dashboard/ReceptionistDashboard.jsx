import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import DataState from '../../components/ui/DataState';
import StatCard from '../../components/dashboard/StatCard';
import AppointmentTable from '../../components/appointments/AppointmentTable';
import useFetch from '../../hooks/useFetch';
import { appointmentsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { dayParam, todayISO } from '../../utils/format';

export default function ReceptionistDashboard() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useFetch(() => appointmentsApi.list({ date: dayParam(todayISO()) }));
  const list = data?.appointments || [];
  const count = (status) => list.filter((a) => a.status === status).length;

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name}`}
        subtitle="Today's front-desk overview."
        actions={
          <>
            <Link to="/patients" className="btn btn-outline btn-md">Register patient</Link>
            <Link to="/appointments" className="btn btn-primary btn-md">Book appointment</Link>
          </>
        }
      />
      <div className="stat-grid">
        <StatCard label="Today's appointments" value={loading ? '-' : list.length} icon="calendar" />
        <StatCard label="Pending" value={loading ? '-' : count('pending')} icon="clock" tone="amber" />
        <StatCard label="Confirmed" value={loading ? '-' : count('confirmed')} icon="check" tone="blue" />
        <StatCard label="Completed" value={loading ? '-' : count('completed')} icon="stethoscope" tone="purple" />
      </div>

      <div className="section-gap">
        <Card title="Today's schedule" flush>
          <DataState
            loading={loading}
            error={error}
            onRetry={reload}
            empty={list.length === 0}
            emptyTitle="No appointments today"
            emptyText="Book one from the Appointments page."
          >
            <AppointmentTable appointments={list} role="receptionist" compact />
          </DataState>
        </Card>
      </div>
    </>
  );
}
