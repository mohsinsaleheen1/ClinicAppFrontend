import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import useForm from '../../hooks/useForm';
import { useAuth } from '../../context/AuthContext';
import { required, email } from '../../utils/validators';

const schema = {
  email: [required('Email'), email],
  password: [required('Password')],
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const form = useForm({ email: '', password: '' }, schema);

  const submit = form.handleSubmit(async (v) => {
    await login({ email: v.email.trim(), password: v.password });
    navigate(location.state?.from || '/dashboard', { replace: true });
  });

  const needsVerification = /verify/i.test(form.formError || '');

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your clinic account."
      footer={<>New patient? <Link to="/register">Create an account</Link></>}
    >
      <form onSubmit={submit} noValidate>
        <Alert type="error">
          {form.formError}
          {needsVerification && (
            <>
              {' '}
              <Link to="/verify-otp" state={{ email: form.values.email.trim() }}>Verify now</Link>
            </>
          )}
        </Alert>
        <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com" required {...form.field('email')} />
        <Input label="Password" type="password" autoComplete="current-password" required {...form.field('password')} />
        <Button type="submit" className="btn-block" loading={form.submitting}>Sign in</Button>
      </form>
    </AuthLayout>
  );
}
