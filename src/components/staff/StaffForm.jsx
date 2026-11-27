import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import useForm from '../../hooks/useForm';
import { usersApi } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { required, email, minLength, maxLength, oneOf } from '../../utils/validators';

const ROLE_OPTIONS = [
  { value: 'doctor', label: 'Doctor' },
  { value: 'receptionist', label: 'Receptionist' },
];

const schema = {
  name: [required('Name'), minLength(2, 'Name'), maxLength(80, 'Name')],
  email: [required('Email'), email],
  password: [required('Password'), minLength(6, 'Password')],
  role: [required('Role'), oneOf(['doctor', 'receptionist'], 'Role')],
  specialization: [maxLength(80, 'Specialization')],
};

export default function StaffForm({ onSaved, onCancel }) {
  const toast = useToast();
  const form = useForm({ name: '', email: '', password: '', role: 'doctor', specialization: '' }, schema);

  const submit = form.handleSubmit(async (v) => {
    const res = await usersApi.create({
      name: v.name.trim(),
      email: v.email.trim(),
      password: v.password,
      role: v.role,
      ...(v.role === 'doctor' && v.specialization.trim() ? { specialization: v.specialization.trim() } : {}),
    });
    toast.success(`${v.role === 'doctor' ? 'Doctor' : 'Receptionist'} account created`);
    onSaved(res.user);
  });

  return (
    <form onSubmit={submit} noValidate>
      <Alert type="error">{form.formError}</Alert>
      <Select label="Role" required options={ROLE_OPTIONS} {...form.field('role')} />
      <Input label="Full name" required {...form.field('name')} />
      <Input label="Email" type="email" required autoComplete="off" {...form.field('email')} />
      <Input label="Temporary password" type="password" required autoComplete="new-password" hint="At least 6 characters" {...form.field('password')} />
      {form.values.role === 'doctor' && (
        <Input label="Specialization" placeholder="e.g. Cardiologist" {...form.field('specialization')} />
      )}
      <div className="modal-actions">
        <Button variant="outline" onClick={onCancel} disabled={form.submitting}>Cancel</Button>
        <Button type="submit" loading={form.submitting}>Create account</Button>
      </div>
    </form>
  );
}
