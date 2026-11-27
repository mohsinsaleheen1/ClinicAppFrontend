import Button from '../ui/Button';
import Badge from '../ui/Badge';
import Icon from '../ui/Icon';
import { formatDate } from '../../utils/format';

export default function StaffTable({ users, currentUserId, onToggle, onPlan, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Plan</th>
            <th>Status</th>
            <th>Joined</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {users.map((u) => {
            const isSelf = u._id === currentUserId;
            const isAdmin = u.role === 'admin';
            return (
              <tr key={u._id}>
                <td>
                  <div className="cell-title">{u.name}</div>
                  <div className="cell-sub">{u.email}{u.specialization ? ` · ${u.specialization}` : ''}</div>
                </td>
                <td><Badge value={u.role} /></td>
                <td>
                  <select
                    className="input"
                    style={{ width: 90, padding: '4px 8px' }}
                    value={u.subscriptionPlan}
                    onChange={(e) => onPlan(u, e.target.value)}
                    aria-label={`Plan for ${u.name}`}
                  >
                    <option value="free">Free</option>
                    <option value="pro">Pro</option>
                  </select>
                </td>
                <td><Badge value={u.isActive ? 'active' : 'inactive'} /></td>
                <td className="nowrap">{formatDate(u.createdAt)}</td>
                <td>
                  <div className="actions">
                    <Button variant="outline" size="sm" disabled={isSelf} onClick={() => onToggle(u)}>
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={isSelf || isAdmin}
                      onClick={() => onDelete(u)}
                      aria-label={`Delete ${u.name}`}
                    >
                      <Icon name="trash" size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
