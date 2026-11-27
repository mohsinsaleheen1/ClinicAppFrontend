import Icon from '../ui/Icon';

export default function StatCard({ label, value, icon = 'grid', tone = 'teal' }) {
  return (
    <div className="stat">
      <div className={`stat-icon tone-${tone}`}><Icon name={icon} size={20} /></div>
      <div>
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value ?? '-'}</p>
      </div>
    </div>
  );
}
