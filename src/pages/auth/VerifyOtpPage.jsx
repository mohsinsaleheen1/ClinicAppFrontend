import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import useForm from '../../hooks/useForm';
import { authApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../utils/errors';
import { required, email, otp } from '../../utils/validators';

const COOLDOWN = 60;
const EMAIL_KEY = 'clinic_pending_email';

const readStored = () => {
  try { return sessionStorage.getItem(EMAIL_KEY) || ''; } catch { return ''; }
};

export default function VerifyOtpPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const toast = useToast();

  const initialEmail = state?.email || readStored();
  const [cooldown, setCooldown] = useState(state?.otpSent ? COOLDOWN : 0);
  const [resending, setResending] = useState(false);
  const [resendError, setResendError] = useState('');

  const form = useForm(
    { email: initialEmail, otp: '' },
    { email: [required('Email'), email], otp: [required('OTP'), otp] }
  );

  useEffect(() => {
    if (state?.email) {
      try { sessionStorage.setItem(EMAIL_KEY, state.email); } catch { /* ignore */ }
    }
  }, [state]);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const submit = form.handleSubmit(async (v) => {
    const res = await authApi.verifyOtp({ email: v.email.trim(), otp: v.otp.trim() });
    try { sessionStorage.removeItem(EMAIL_KEY); } catch { /* ignore */ }
    setSession(res.token, res.user);
    toast.success('WhatsApp number verified. Welcome!');
    navigate('/dashboard', { replace: true });
  });

  const resend = async () => {
    const e = form.values.email.trim();
    if (!e || email(e)) {
      setResendError('Enter a valid email above first.');
      return;
    }
    setResending(true);
    setResendError('');
    try {
      await authApi.resendOtp({ email: e });
      toast.success('If your account is unverified, a new OTP is on its way.');
      setCooldown(COOLDOWN);
    } catch (err) {
      setResendError(getErrorMessage(err));
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      title="Verify your WhatsApp"
      subtitle="Enter the 6-digit code we sent to your WhatsApp number. It expires in 5 minutes."
      footer={<>Back to <Link to="/login">Sign in</Link></>}
    >
      <form onSubmit={submit} noValidate>
        {state?.otpSent === false && (
          <Alert type="info">We could not send the code automatically. Press &ldquo;Resend code&rdquo; below.</Alert>
        )}
        <Alert type="error">{form.formError}</Alert>
        <Input label="Email" type="email" required autoComplete="email" {...form.field('email')} />
        <Input
          label="Verification code"
          required
          inputMode="numeric"
          maxLength={6}
          placeholder="------"
          autoComplete="one-time-code"
          className="otp-input"
          {...form.field('otp')}
          onChange={(e) => form.setValue('otp', e.target.value.replace(/\D/g, '').slice(0, 6))}
        />
        <Button type="submit" className="btn-block" loading={form.submitting}>Verify and continue</Button>
      </form>

      <div className="stack" style={{ marginTop: 16, alignItems: 'center' }}>
        <Alert type="error">{resendError}</Alert>
        <Button variant="ghost" onClick={resend} loading={resending} disabled={cooldown > 0}>
          {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
        </Button>
      </div>
    </AuthLayout>
  );
}
