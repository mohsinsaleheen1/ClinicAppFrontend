import { capitalize } from '../../utils/format';

const TONES = {
  pending: 'amber',
  confirmed: 'blue',
  completed: 'green',
  cancelled: 'red',
  admin: 'purple',
  doctor: 'blue',
  receptionist: 'amber',
  patient: 'green',
  pro: 'purple',
  free: 'gray',
  active: 'green',
  inactive: 'red',
};

export default function Badge({ value, tone, children }) {
  const t = tone || TONES[value] || 'gray';
  return <span className={`badge badge-${t}`}>{children || capitalize(String(value ?? ''))}</span>;
}
