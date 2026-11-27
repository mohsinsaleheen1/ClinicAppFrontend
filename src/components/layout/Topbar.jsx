import Icon from '../ui/Icon';
import Badge from '../ui/Badge';
import { useAuth } from '../../context/AuthContext';

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  return (
    <header className="topbar">
      <button type="button" className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu">
        <Icon name="menu" size={22} />
      </button>
      <div className="topbar-right">
        <span className="muted hide-sm">{user.email}</span>
        <Badge value={user.role} />
        {user.role === 'admin' && <Badge value={user.subscriptionPlan} />}
      </div>
    </header>
  );
}
