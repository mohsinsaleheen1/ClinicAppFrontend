import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import DataState from '../../components/ui/DataState';
import Pagination from '../../components/ui/Pagination';
import Icon from '../../components/ui/Icon';
import PatientForm from '../../components/patients/PatientForm';
import PatientTable from '../../components/patients/PatientTable';
import useFetch from '../../hooks/useFetch';
import useDebounce from '../../hooks/useDebounce';
import { patientsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const LIMIT = 10;

export default function PatientsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const canEdit = ['admin', 'receptionist'].includes(user.role);
  const canDelete = user.role === 'admin';

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null); // null | 'new' | patient
  const [deleting, setDeleting] = useState(null);
  const debounced = useDebounce(search);

  const { data, loading, error, reload } = useFetch(
    () => patientsApi.list({ search: debounced || undefined, page, limit: LIMIT }),
    [debounced, page]
  );

  const onSearch = (e) => { setSearch(e.target.value); setPage(1); };
  const patients = data?.patients || [];

  return (
    <>
      <PageHeader
        title="Patients"
        subtitle="Search, register and manage patient records."
        actions={canEdit && <Button onClick={() => setEditing('new')}><Icon name="plus" size={16} /> Register patient</Button>}
      />
      <Card flush>
        <div className="toolbar">
          <div className="field grow">
            <label className="label" htmlFor="patient-search">Search</label>
            <input
              id="patient-search"
              className="input"
              placeholder="Search by name or phone number"
              value={search}
              onChange={onSearch}
            />
          </div>
        </div>
        <DataState
          loading={loading}
          error={error}
          onRetry={reload}
          empty={patients.length === 0}
          emptyTitle={debounced ? 'No matching patients' : 'No patients yet'}
          emptyText={debounced ? 'Try a different name or number.' : 'Registered patients will appear here.'}
        >
          <PatientTable
            patients={patients}
            canEdit={canEdit}
            canDelete={canDelete}
            onEdit={setEditing}
            onDelete={setDeleting}
          />
          <Pagination page={data?.page || page} total={data?.total || 0} limit={LIMIT} onChange={setPage} />
        </DataState>
      </Card>

      <Modal
        open={Boolean(editing)}
        title={editing === 'new' ? 'Register patient' : 'Edit patient'}
        onClose={() => setEditing(null)}
      >
        {editing && (
          <PatientForm
            patient={editing === 'new' ? null : editing}
            onCancel={() => setEditing(null)}
            onSaved={() => { setEditing(null); reload(); }}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        danger
        title="Delete patient"
        message={`Delete ${deleting?.name}? This cannot be undone.`}
        confirmLabel="Delete"
        onClose={() => setDeleting(null)}
        onConfirm={async () => {
          await patientsApi.remove(deleting._id);
          toast.success('Patient deleted');
          reload();
        }}
      />
    </>
  );
}
