import Icon from '../ui/Icon';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth-page">
      <aside className="auth-hero">
        <div className="brand brand-light">
          <span className="brand-mark"><Icon name="stethoscope" size={18} /></span>
          <div><strong>Clinic</strong><span>Management</span></div>
        </div>
        <div>
          <h2>Run your clinic,<br />not your paperwork.</h2>
          <p>Patients, appointments, prescriptions and history in one secure place.</p>
        </div>
        <small>&copy; {new Date().getFullYear()} Clinic Management</small>
      </aside>
      <section className="auth-panel">
        <div className="auth-card">
          <h1>{title}</h1>
          {subtitle && <p className="muted">{subtitle}</p>}
          {children}
          {footer && <p className="auth-footer">{footer}</p>}
        </div>
      </section>
    </div>
  );
}
