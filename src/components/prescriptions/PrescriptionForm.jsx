import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import Spinner from '../ui/Spinner';
import Icon from '../ui/Icon';
import useForm from '../../hooks/useForm';
import useFetch from '../../hooks/useFetch';
import { patientsApi, prescriptionsApi } from '../../api/services';
import { useToast } from '../../context/ToastContext';

const emptyMedicine = () => ({ name: '', dosage: '', frequency: '', duration: '', notes: '' });

// Nested validation: patient, at least one medicine, and name + dosage on every medicine row
const validateRx = (v) => {
  const errors = {};
  if (!v.patientId) errors.patientId = 'Patient is required';
  if (v.diagnosis && v.diagnosis.length > 500) errors.diagnosis = 'Diagnosis must be at most 500 characters';
  if (v.instructions && v.instructions.length > 1000) errors.instructions = 'Instructions must be at most 1000 characters';
  v.medicines.forEach((m, i) => {
    if (!m.name.trim()) errors[`medicines.${i}.name`] = 'Medicine name is required';
    if (!m.dosage.trim()) errors[`medicines.${i}.dosage`] = 'Dosage is required';
  });
  return errors;
};

const clean = (obj) => Object.fromEntries(Object.entries(obj).filter(([, val]) => String(val).trim() !== ''));

export default function PrescriptionForm({ patientId = '', appointmentId, onSaved, onCancel }) {
  const toast = useToast();
  const patients = useFetch(() => patientsApi.list({ limit: 100 }), [], { enabled: !patientId });
  const form = useForm(
    { patientId, diagnosis: '', medicines: [emptyMedicine()], instructions: '' },
    validateRx
  );

  const medicines = form.values.medicines;
  const addMedicine = () => form.setValue('medicines', [...medicines, emptyMedicine()]);
  const removeMedicine = (i) => form.setValue('medicines', medicines.filter((_, idx) => idx !== i));

  const submit = form.handleSubmit(async (v) => {
    const res = await prescriptionsApi.create({
      patientId: v.patientId,
      appointmentId,
      diagnosis: v.diagnosis.trim() || undefined,
      instructions: v.instructions.trim() || undefined,
      medicines: v.medicines.map((m) => clean({ ...m, name: m.name.trim(), dosage: m.dosage.trim() })),
    });
    toast.success('Prescription saved');
    onSaved(res.prescription);
  });

  if (patients.loading) return <div className="center-pad"><Spinner size={26} /></div>;
  if (patients.error) return <Alert type="error">{patients.error}</Alert>;

  const patientOptions = (patients.data?.patients || []).map((p) => ({ value: p._id, label: `${p.name} (${p.contact})` }));

  return (
    <form onSubmit={submit} noValidate>
      <Alert type="error">{form.formError}</Alert>
      {!patientId && (
        <Select label="Patient" required placeholder="Select patient" options={patientOptions} {...form.field('patientId')} />
      )}
      <Input label="Diagnosis" placeholder="e.g. Viral fever" {...form.field('diagnosis')} />

      <p className="label">Medicines <span className="req">*</span></p>
      {medicines.map((_, i) => (
        <div className="med-row" key={i}>
          <Input label="Name" placeholder="Paracetamol" {...form.field(`medicines.${i}.name`)} />
          <Input label="Dosage" placeholder="500mg" {...form.field(`medicines.${i}.dosage`)} />
          <Input label="Frequency" placeholder="Twice daily" {...form.field(`medicines.${i}.frequency`)} />
          <Input label="Duration" placeholder="5 days" {...form.field(`medicines.${i}.duration`)} />
          <Button
            variant="outline"
            size="sm"
            className="remove"
            onClick={() => removeMedicine(i)}
            disabled={medicines.length === 1}
            aria-label="Remove medicine"
          >
            <Icon name="trash" size={14} />
          </Button>
        </div>
      ))}
      <Button variant="ghost" size="sm" onClick={addMedicine}><Icon name="plus" size={14} /> Add medicine</Button>

      <div style={{ marginTop: 14 }}>
        <Textarea label="Instructions / notes" rows={3} placeholder="e.g. Take after meals. Drink plenty of fluids." {...form.field('instructions')} />
      </div>
      <div className="modal-actions">
        <Button variant="outline" onClick={onCancel} disabled={form.submitting}>Cancel</Button>
        <Button type="submit" loading={form.submitting}>Save prescription</Button>
      </div>
    </form>
  );
}
