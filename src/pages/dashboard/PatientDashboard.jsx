import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import DataState from '../../components/ui/DataState';
import StatCard from '../../components/dashboard/StatCard';
import AppointmentTable from '../../components/appointments/AppointmentTable';
import AppointmentForm from '../../components/appointments/AppointmentForm';
import useFetch from '../../hooks/useFetch';
import { appointmentsApi, prescriptionsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { formatDate } from '../../utils/format';

export default function PatientDashboard() {
  const { user } = useAuth();
  const [booking, setBooking] = useState(false);
  const appts = useFetch(() => appointmentsApi.list());
  const rx = useFetch(() => prescriptionsApi.list());

  const upcoming = (appts.data?.appointments || []).filter(
    (a) => new Date(a.date) >= new Date() && ['pending', 'confirmed'].includes(a.status)
  );
  const prescriptions = rx.data?.prescriptions || [];

  return (
    <>
      <PageHeader
        title={`Welcome, ${user.name}`}
        subtitle="Your appointments and prescriptions."
        actions={<Button onClick={() => setBooking(true)}>Book appointment</Button>}
      />
      <div className="stat-grid">
        <StatCard label="Upcoming appointments" value={appts.loading ? '-' : upcoming.length} icon="calendar" />
        <StatCard label="Total visits" value={appts.loading ? '-' : appts.data?.count} icon="clock" tone="blue" />
        <StatCard label="Prescriptions" value={rx.loading ? '-' : prescriptions.length} icon="pill" tone="purple" />
      </div>

      <div className="two-col section-gap">
        <Card title="Upcoming appointments" flush action={<Link to="/appointments">View all</Link>}>
          <DataState
            loading={appts.loading}
            error={appts.error}
            onRetry={appts.reload}
            empty={upcoming.length === 0}
            emptyTitle="No upcoming appointments"
            emptyText="Book a visit with one of our doctors."
          >
            <AppointmentTable appointments={upcoming.slice(0, 5)} role="patient" compact />
          </DataState>
        </Card>

        <Card title="Latest prescriptions" flush action={<Link to="/prescriptions">View all</Link>}>
          <DataState
            loading={rx.loading}
            error={rx.error}
            onRetry={rx.reload}
            empty={prescriptions.length === 0}
            emptyTitle="No prescriptions yet"
            emptyText="Prescriptions from your doctor will appear here."
          >
            <table className="table">
              <tbody>
                {prescriptions.slice(0, 5).map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="cell-title">{p.diagnosis || 'Prescription'}</div>
                      <div className="cell-sub">Dr. {p.doctorId?.name} &middot; {formatDate(p.createdAt)}</div>
                    </td>
                    <td className="text-right">{p.medicines.length} medicine{p.medicines.length > 1 ? 's' : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DataState>
        </Card>
      </div>

      <Modal open={booking} title="Book an appointment" onClose={() => setBooking(false)}>
        <AppointmentForm
          onCancel={() => setBooking(false)}
          onSaved={() => { setBooking(false); appts.reload(); }}
        />
      </Modal>
    </>
  );
}
