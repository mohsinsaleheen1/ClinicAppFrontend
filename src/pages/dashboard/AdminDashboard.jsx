import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import DataState from '../../components/ui/DataState';
import StatCard from '../../components/dashboard/StatCard';
import useFetch from '../../hooks/useFetch';
import { statsApi } from '../../api/services';

export default function AdminDashboard() {
  const { data, loading, error, reload } = useFetch(() => statsApi.admin());
  const s = data?.stats;

  return (
    <>
      <PageHeader title="Admin dashboard" subtitle="System usage and clinic performance at a glance." />
      <DataState loading={loading} error={error} onRetry={reload}>
        {s && (
          <>
            <div className="stat-grid">
              <StatCard label="Total patients" value={s.totalPatients} icon="heart" />
              <StatCard label="Doctors" value={s.totalDoctors} icon="stethoscope" tone="blue" />
              <StatCard label="Receptionists" value={s.totalReceptionists} icon="users" tone="amber" />
              <StatCard label="Appointments this month" value={s.monthlyAppointments} icon="calendar" tone="purple" />
              <StatCard label="Revenue (simulated)" value={`PKR ${s.simulatedRevenue.toLocaleString()}`} icon="file" />
            </div>
            <div className="section-gap">
              <Card title="Most common diagnoses">
                {s.mostCommonDiagnosis.length === 0 ? (
                  <p className="muted">No diagnosis data yet. It appears once doctors write prescriptions.</p>
                ) : (
                  <table className="table">
                    <tbody>
                      {s.mostCommonDiagnosis.map((d) => (
                        <tr key={d.diagnosis}>
                          <td className="cell-title" style={{ textTransform: 'capitalize' }}>{d.diagnosis}</td>
                          <td className="text-right">{d.count} {d.count === 1 ? 'case' : 'cases'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </Card>
            </div>
          </>
        )}
      </DataState>
    </>
  );
}
