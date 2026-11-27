import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import DataState from '../../components/ui/DataState';
import PatientProfileCard from '../../components/patients/PatientProfileCard';
import useFetch from '../../hooks/useFetch';
import { patientsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();
  const isPatient = user.role === 'patient';
  const { data, loading, error, reload } = useFetch(() => patientsApi.me(), [], { enabled: isPatient });

  return (
    <>
      <PageHeader title="My profile" subtitle="Your account and personal details." />
      <div className="two-col">
        <Card title="Account">
          <dl className="kv">
            <dt>Name</dt><dd>{user.name}</dd>
            <dt>Email</dt><dd>{user.email}</dd>
            <dt>Role</dt><dd><Badge value={user.role} /></dd>
            <dt>Plan</dt><dd><Badge value={user.subscriptionPlan} /></dd>
          </dl>
        </Card>
        {isPatient && (
          <DataState loading={loading} error={error} onRetry={reload}>
            {data && <PatientProfileCard patient={data.patient} />}
          </DataState>
        )}
      </div>
    </>
  );
}
