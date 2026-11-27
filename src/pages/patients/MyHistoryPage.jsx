import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import DataState from '../../components/ui/DataState';
import Timeline from '../../components/timeline/Timeline';
import useFetch from '../../hooks/useFetch';
import { patientsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';

export default function MyHistoryPage() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useFetch(() => patientsApi.timeline(user.patientProfile), [user.patientProfile]);

  return (
    <>
      <PageHeader title="My medical history" subtitle="Appointments, diagnoses and prescriptions, newest first." />
      <Card>
        <DataState
          loading={loading}
          error={error}
          onRetry={reload}
          empty={data?.timeline?.length === 0}
          emptyTitle="No history yet"
          emptyText="Your visits and prescriptions will appear here."
        >
          {data && <Timeline items={data.timeline} />}
        </DataState>
      </Card>
    </>
  );
}
