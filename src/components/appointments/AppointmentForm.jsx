import { useMemo } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import Spinner from '../ui/Spinner';
import useForm from '../../hooks/useForm';
import useFetch from '../../hooks/useFetch';
import { appointmentsApi, patientsApi, usersApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { required, futureDate, maxLength } from '../../utils/validators';
import { nowLocalInput } from '../../utils/format';

export default function AppointmentForm({ defaultPatientId = '', onSaved, onCancel }) {
  const { user } = useAuth();
  const toast = useToast();
  const isPatient = user.role === 'patient';

  const doctors = useFetch(() => usersApi.doctors());
  const patients = useFetch(() => patientsApi.list({ limit: 100 }), [], { enabled: !isPatient });

  const schema = useMemo(
    () => ({
      ...(isPatient ? {} : { patientId: [required('Patient')] }),
      doctorId: [required('Doctor')],
      date: [required('Date and time'), futureDate('Appointment time')],
      reason: [maxLength(200, 'Reason')],
    }),
    [isPatient]
  );

  const form = useForm({ patientId: defaultPatientId, doctorId: '', date: '', reason: '' }, schema);

  const submit = form.handleSubmit(async (v) => {
    const payload = {
      doctorId: v.doctorId,
      date: new Date(v.date).toISOString(),
      reason: v.reason.trim() || undefined,
      ...(isPatient ? {} : { patientId: v.patientId }),
    };
    const res = await appointmentsApi.book(payload);
    toast.success(isPatient ? 'Appointment requested. Awaiting confirmation.' : 'Appointment booked');
    onSaved(res.appointment);
  });

  if (doctors.loading || patients.loading) return <div className="center-pad"><Spinner size={26} /></div>;
  const loadError = doctors.error || patients.error;
  if (loadError) return <Alert type="error">{loadError}</Alert>;

  const doctorOptions = (doctors.data?.doctors || []).map((d) => ({
    value: d._id,
    label: `Dr. ${d.name}${d.specialization ? ` (${d.specialization})` : ''}`,
  }));
  const patientOptions = (patients.data?.patients || []).map((p) => ({ value: p._id, label: `${p.name} (${p.contact})` }));

  return (
    <form onSubmit={submit} noValidate>
      <Alert type="error">{form.formError}</Alert>
      {!isPatient && (
        <Select
          label="Patient"
          required
          placeholder="Select patient"
          options={patientOptions}
          disabled={Boolean(defaultPatientId)}
          {...form.field('patientId')}
        />
      )}
      <Select label="Doctor" required placeholder="Select doctor" options={doctorOptions} {...form.field('doctorId')} />
      <Input label="Date & time" type="datetime-local" min={nowLocalInput()} required {...form.field('date')} />
      <Textarea label="Reason for visit" rows={3} placeholder="e.g. Fever and cough for 2 days" {...form.field('reason')} />
      <div className="modal-actions">
        <Button variant="outline" onClick={onCancel} disabled={form.submitting}>Cancel</Button>
        <Button type="submit" loading={form.submitting}>Book appointment</Button>
      </div>
    </form>
  );
}
