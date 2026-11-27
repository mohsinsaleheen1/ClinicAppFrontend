import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import useForm from '../../hooks/useForm';
import { authApi } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { required, email, minLength, maxLength, integerBetween, oneOf, phone, matchesField } from '../../utils/validators';

const GENDERS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

const schema = {
  name: [required('Name'), minLength(2, 'Name'), maxLength(80, 'Name')],
  email: [required('Email'), email],
  password: [required('Password'), minLength(6, 'Password')],
  confirmPassword: [required('Confirm password'), matchesField('password', 'Passwords do not match')],
  age: [required('Age'), integerBetween(0, 130, 'Age')],
  gender: [required('Gender'), oneOf(['male', 'female', 'other'], 'Gender')],
  contact: [required('WhatsApp number'), phone],
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const form = useForm(
    { name: '', email: '', password: '', confirmPassword: '', age: '', gender: '', contact: '' },
    schema
  );

  const submit = form.handleSubmit(async (v) => {
    const res = await authApi.register({
      name: v.name.trim(),
      email: v.email.trim(),
      password: v.password,
      age: Number(v.age),
      gender: v.gender,
      contact: v.contact.trim(),
    });
    if (res.otpSent) toast.success('OTP sent to your WhatsApp');
    else toast.info('Account created. Request a new OTP on the next screen.');
    navigate('/verify-otp', { state: { email: res.email, otpSent: res.otpSent } });
  });

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Register as a patient. We will verify your WhatsApp number with a one-time code."
      footer={<>Already registered? <Link to="/login">Sign in</Link></>}
    >
      <form onSubmit={submit} noValidate>
        <Alert type="error">{form.formError}</Alert>
        <Input label="Full name" required autoComplete="name" {...form.field('name')} />
        <Input label="Email" type="email" required autoComplete="email" {...form.field('email')} />
        <div className="grid-2">
          <Input label="Age" type="number" min="0" max="130" required {...form.field('age')} />
          <Select label="Gender" required placeholder="Select" options={GENDERS} {...form.field('gender')} />
        </div>
        <Input
          label="WhatsApp number"
          required
          placeholder="03001234567"
          hint="Your OTP will be sent here."
          autoComplete="tel"
          {...form.field('contact')}
        />
        <Input label="Password" type="password" required autoComplete="new-password" hint="At least 6 characters" {...form.field('password')} />
        <Input label="Confirm password" type="password" required autoComplete="new-password" {...form.field('confirmPassword')} />
        <Button type="submit" className="btn-block" loading={form.submitting}>Create account</Button>
      </form>
    </AuthLayout>
  );
}
