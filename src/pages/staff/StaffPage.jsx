import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import DataState from '../../components/ui/DataState';
import Icon from '../../components/ui/Icon';
import StaffForm from '../../components/staff/StaffForm';
import StaffTable from '../../components/staff/StaffTable';
import useFetch from '../../hooks/useFetch';
import { usersApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../utils/errors';

const ROLE_FILTERS = [
  { value: '', label: 'All users' },
  { value: 'doctor', label: 'Doctors' },
  { value: 'receptionist', label: 'Receptionists' },
  { value: 'patient', label: 'Patients' },
  { value: 'admin', label: 'Admins' },
];

export default function StaffPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [role, setRole] = useState('');
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const { data, loading, error, reload } = useFetch(() => usersApi.list({ role: role || undefined }), [role]);
  const users = data?.users || [];

  const update = async (u, body, okMsg) => {
    try {
      await usersApi.update(u._id, body);
      toast.success(okMsg);
      reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader
        title="Users & staff"
        subtitle="Manage doctors, receptionists and subscription plans (simulated)."
        actions={<Button onClick={() => setCreating(true)}><Icon name="plus" size={16} /> Add staff</Button>}
      />
      <Card flush>
        <div className="toolbar">
          <div className="field">
            <label className="label" htmlFor="role-filter">Show</label>
            <select id="role-filter" className="input" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLE_FILTERS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          </div>
        </div>
        <DataState
          loading={loading}
          error={error}
          onRetry={reload}
          empty={users.length === 0}
          emptyTitle="No users found"
          emptyText="Try a different filter or add a staff member."
        >
          <StaffTable
            users={users}
            currentUserId={user.id}
            onToggle={(u) => update(u, { isActive: !u.isActive }, u.isActive ? 'Account deactivated' : 'Account activated')}
            onPlan={(u, plan) => update(u, { subscriptionPlan: plan }, `Plan changed to ${plan}`)}
            onDelete={setDeleting}
          />
        </DataState>
      </Card>

      <Modal open={creating} title="Add staff member" onClose={() => setCreating(false)}>
        <StaffForm onCancel={() => setCreating(false)} onSaved={() => { setCreating(false); reload(); }} />
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        danger
        title="Delete user"
        message={`Delete ${deleting?.name}'s account? This cannot be undone.`}
        confirmLabel="Delete"
        onClose={() => setDeleting(null)}
        onConfirm={async () => {
          await usersApi.remove(deleting._id);
          toast.success('User deleted');
          reload();
        }}
      />
    </>
  );
}
