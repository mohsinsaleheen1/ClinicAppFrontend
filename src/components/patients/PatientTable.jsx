import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import { capitalize, formatDate } from '../../utils/format';

export default function PatientTable({ patients, canEdit, canDelete, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Age / Gender</th>
            <th>Contact</th>
            <th>Registered</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p._id}>
              <td>
                <div className="cell-title">{p.name}</div>
                <div className="cell-sub">{p.email || 'No email'}</div>
              </td>
              <td>{p.age} / {capitalize(p.gender)}</td>
              <td className="nowrap">{p.contact}</td>
              <td className="nowrap">{formatDate(p.createdAt)}</td>
              <td>
                <div className="actions">
                  <Link to={`/patients/${p._id}`} className="btn btn-outline btn-sm">
                    <Icon name="eye" size={14} /> View
                  </Link>
                  {canEdit && (
                    <Button variant="outline" size="sm" onClick={() => onEdit(p)}>
                      <Icon name="edit" size={14} /> Edit
                    </Button>
                  )}
                  {canDelete && (
                    <Button variant="outline" size="sm" onClick={() => onDelete(p)} aria-label={`Delete ${p.name}`}>
                      <Icon name="trash" size={14} />
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
