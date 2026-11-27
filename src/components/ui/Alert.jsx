import Icon from './Icon';

export default function Alert({ type = 'error', children, className = '' }) {
  if (!children) return null;
  return (
    <div className={`alert alert-${type} ${className}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon name={type === 'success' ? 'check' : 'alert'} size={16} />
      <div>{children}</div>
    </div>
  );
}
