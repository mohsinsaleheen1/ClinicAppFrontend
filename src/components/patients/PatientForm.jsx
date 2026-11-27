import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import useForm from '../../hooks/useForm';
import { patientsApi } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { required, email, minLength, maxLength, integerBetween, oneOf, phone } from '../../utils/validators';

const GENDERS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

const clean = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== '' && v != null));

export default function PatientForm({ patient, onSaved, onCancel }) {
  const toast = useToast();
  const isEdit = Boolean(patient);

  const schema = {
    name: [required('Name'), minLength(2, 'Name'), maxLength(80, 'Name')],
    age: [required('Age'), integerBetween(0, 130, 'Age')],
    gender: [required('Gender'), oneOf(['male', 'female', 'other'], 'Gender')],
    contact: [required('Contact'), phone],
    email: [
      email,
      (v, all) => (!isEdit && all.password && !String(v).trim() ? 'Email is required to create a login account' : undefined),
    ],
    password: [minLength(6, 'Password')],
    address: [maxLength(200, 'Address')],
    medicalHistory: [maxLength(1000, 'Medical history')],
  };

  const form = useForm(
    {
      name: patient?.name || '',
      age: patient?.age ?? '',
      gender: patient?.gender || '',
      contact: patient?.contact || '',
      email: patient?.email || '',
      password: '',
      address: patient?.address || '',
      medicalHistory: patient?.medicalHistory || '',
    },
    schema
  );

  const submit = form.handleSubmit(async (v) => {
    const payload = clean({ ...v, age: Number(v.age) });
    if (isEdit) delete payload.password;
    const res = isEdit ? await patientsApi.update(patient._id, payload) : await patientsApi.create(payload);
    toast.success(isEdit ? 'Patient updated' : 'Patient registered');
    onSaved(res.patient);
  });

  return (
    <form onSubmit={submit} noValidate>
      <Alert type="error">{form.formError}</Alert>
      <Input label="Full name" required placeholder="e.g. Ali Raza" {...form.field('name')} />
      <div className="grid-2">
        <Input label="Age" type="number" min="0" max="130" required {...form.field('age')} />
        <Select label="Gender" required placeholder="Select gender" options={GENDERS} {...form.field('gender')} />
      </div>
      <Input
        label="Contact (WhatsApp)"
        required
        placeholder="03001234567"
        {...form.field('contact')}
      />
      <Input label="Email" type="email" placeholder="optional" {...form.field('email')} />
      {!isEdit && (
        <Input
          label="Login password"
          type="password"
          hint="Optional. Set one to give the patient a portal login (email required)."
          autoComplete="new-password"
          {...form.field('password')}
        />
      )}
      <Input label="Address" {...form.field('address')} />
      <Textarea label="Medical history / allergies" rows={3} {...form.field('medicalHistory')} />
      <div className="modal-actions">
        <Button variant="outline" onClick={onCancel} disabled={form.submitting}>Cancel</Button>
        <Button type="submit" loading={form.submitting}>{isEdit ? 'Save changes' : 'Register patient'}</Button>
      </div>
    </form>
  );
}
