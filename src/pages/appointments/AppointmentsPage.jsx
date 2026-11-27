import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import DataState from '../../components/ui/DataState';
import Icon from '../../components/ui/Icon';
import AppointmentForm from '../../components/appointments/AppointmentForm';
import AppointmentTable from '../../components/appointments/AppointmentTable';
import CompleteAppointmentForm from '../../components/appointments/CompleteAppointmentForm';
import useFetch from '../../hooks/useFetch';
import { appointmentsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { dayParam } from '../../utils/format';
import { getErrorMessage } from '../../utils/errors';

const STATUS_OPTIONS = ['pending', 'confirmed', 'completed', 'cancelled'];

export default function AppointmentsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const canBook = ['admin', 'receptionist', 'patient'].includes(user.role);

  const [status, setStatus] = useState('');
  const [date, setDate] = useState('');
  const [booking, setBooking] = useState(false);
  const [completing, setCompleting] = useState(null);
  const [cancelling, setCancelling] = useState(null);

  const { data, loading, error, reload } = useFetch(
    () => appointmentsApi.list({ status: status || undefined, date: dayParam(date) }),
    [status, date]
  );
  const list = data?.appointments || [];

  const onAction = async (type, appt) => {
    if (type === 'cancel') return setCancelling(appt);
    if (type === 'complete') return setCompleting(appt);
    try {
      await appointmentsApi.updateStatus(appt._id, { status: 'confirmed' });
      toast.success('Appointment confirmed');
      reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    return undefined;
  };

  return (
    <>
      <PageHeader
        title="Appointments"
        subtitle={
          user.role === 'doctor' ? 'Your upcoming and past appointments.'
            : user.role === 'patient' ? 'Book and manage your visits.'
            : 'Manage the clinic schedule.'
        }
        actions={canBook && <Button onClick={() => setBooking(true)}><Icon name="plus" size={16} /> Book appointment</Button>}
      />
      <Card flush>
        <div className="toolbar">
          <div className="field">
            <label className="label" htmlFor="f-status">Status</label>
            <select id="f-status" className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
          <div className="field">
            <label className="label" htmlFor="f-date">Date</label>
            <input id="f-date" type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          {(status || date) && (
            <Button variant="ghost" onClick={() => { setStatus(''); setDate(''); }}>Clear filters</Button>
          )}
        </div>
        <DataState
          loading={loading}
          error={error}
          onRetry={reload}
          empty={list.length === 0}
          emptyTitle="No appointments found"
          emptyText={status || date ? 'Try changing or clearing the filters.' : 'Appointments will appear here once booked.'}
        >
          <AppointmentTable appointments={list} role={user.role} onAction={onAction} />
        </DataState>
      </Card>

      <Modal open={booking} title="Book an appointment" onClose={() => setBooking(false)}>
        <AppointmentForm onCancel={() => setBooking(false)} onSaved={() => { setBooking(false); reload(); }} />
      </Modal>

      <Modal open={Boolean(completing)} title="Complete appointment" onClose={() => setCompleting(null)}>
        {completing && (
          <CompleteAppointmentForm
            appointment={completing}
            onCancel={() => setCompleting(null)}
            onSaved={() => { setCompleting(null); reload(); }}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(cancelling)}
        danger
        title="Cancel appointment"
        message="Are you sure you want to cancel this appointment?"
        confirmLabel="Yes, cancel it"
        onClose={() => setCancelling(null)}
        onConfirm={async () => {
          await appointmentsApi.cancel(cancelling._id);
          toast.success('Appointment cancelled');
          reload();
        }}
      />
    </>
  );
}
