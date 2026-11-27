import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import DataState from '../../components/ui/DataState';
import Icon from '../../components/ui/Icon';
import PrescriptionCard from '../../components/prescriptions/PrescriptionCard';
import PrescriptionForm from '../../components/prescriptions/PrescriptionForm';
import useFetch from '../../hooks/useFetch';
import { prescriptionsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';

export default function PrescriptionsPage() {
  const { user } = useAuth();
  const [creating, setCreating] = useState(false);
  const { data, loading, error, reload } = useFetch(() => prescriptionsApi.list());
  const list = data?.prescriptions || [];

  return (
    <>
      <PageHeader
        title="Prescriptions"
        subtitle={user.role === 'patient' ? 'View and download your prescriptions.' : 'Prescription records.'}
        actions={user.role === 'doctor' && <Button onClick={() => setCreating(true)}><Icon name="plus" size={16} /> New prescription</Button>}
      />
      <DataState
        loading={loading}
        error={error}
        onRetry={reload}
        empty={list.length === 0}
        emptyTitle="No prescriptions yet"
        emptyText={user.role === 'doctor' ? 'Write the first prescription for a patient.' : 'Prescriptions will appear here.'}
      >
        <div className="rx-list">
          {list.map((rx) => <PrescriptionCard key={rx._id} prescription={rx} role={user.role} />)}
        </div>
      </DataState>

      <Modal open={creating} title="New prescription" size="lg" onClose={() => setCreating(false)}>
        <PrescriptionForm onCancel={() => setCreating(false)} onSaved={() => { setCreating(false); reload(); }} />
      </Modal>
    </>
  );
}
