import Textarea from '../ui/Textarea';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import useForm from '../../hooks/useForm';
import { appointmentsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { required, minLength, maxLength } from '../../utils/validators';

/** Doctors must record a diagnosis when completing; other staff just confirm. */
export default function CompleteAppointmentForm({ appointment, onSaved, onCancel }) {
  const { user } = useAuth();
  const toast = useToast();
  const isDoctor = user.role === 'doctor';

  const form = useForm(
    { diagnosis: appointment.diagnosis || '' },
    isDoctor ? { diagnosis: [required('Diagnosis'), minLength(3, 'Diagnosis'), maxLength(500, 'Diagnosis')] } : {}
  );

  const submit = form.handleSubmit(async (v) => {
    const res = await appointmentsApi.updateStatus(appointment._id, {
      status: 'completed',
      ...(isDoctor ? { diagnosis: v.diagnosis.trim() } : {}),
    });
    toast.success('Appointment marked as completed');
    onSaved(res.appointment);
  });

  return (
    <form onSubmit={submit} noValidate>
      <Alert type="error">{form.formError}</Alert>
      <p className="muted" style={{ marginBottom: 14 }}>
        Patient: <strong>{appointment.patientId?.name}</strong>
      </p>
      {isDoctor ? (
        <Textarea label="Diagnosis" required rows={4} placeholder="Enter your diagnosis" {...form.field('diagnosis')} />
      ) : (
        <p>Mark this appointment as completed?</p>
      )}
      <div className="modal-actions">
        <Button variant="outline" onClick={onCancel} disabled={form.submitting}>Cancel</Button>
        <Button type="submit" loading={form.submitting}>Mark completed</Button>
      </div>
    </form>
  );
}
