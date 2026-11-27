import { NavLink } from 'react-router-dom';
import Icon from '../ui/Icon';
import { NAV_ITEMS, ROLE_LABELS } from '../../config/navigation';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const items = NAV_ITEMS[user.role] || [];

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><Icon name="stethoscope" size={18} /></span>
          <div>
            <strong>Clinic</strong>
            <span>Management</span>
          </div>
        </div>

        <nav className="nav">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="user-chip">
            <span className="avatar">{user.name?.[0]?.toUpperCase()}</span>
            <div>
              <strong>{user.name}</strong>
              <span>{ROLE_LABELS[user.role]}</span>
            </div>
          </div>
          <button type="button" className="nav-link logout" onClick={logout}>
            <Icon name="logout" /> Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
