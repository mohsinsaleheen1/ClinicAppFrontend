import Icon from './Icon';

export default function EmptyState({ title = 'Nothing here yet', text, action }) {
  return (
    <div className="empty">
      <div className="empty-icon"><Icon name="file" size={24} /></div>
      <h4>{title}</h4>
      {text && <p className="muted">{text}</p>}
      {action}
    </div>
  );
}
