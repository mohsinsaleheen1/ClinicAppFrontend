import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { formatDateTime } from '../../utils/format';

const CAN_MANAGE = ['admin', 'doctor', 'receptionist'];

/** onAction(type: 'confirm' | 'complete' | 'cancel', appointment) */
export default function AppointmentTable({ appointments, role, onAction, compact = false }) {
  const showPatient = role !== 'patient';
  const showDoctor = role !== 'doctor';

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Date & time</th>
            {showPatient && <th>Patient</th>}
            {showDoctor && <th>Doctor</th>}
            {!compact && <th>Reason</th>}
            <th>Status</th>
            {onAction && <th />}
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => {
            const open = a.status === 'pending' || a.status === 'confirmed';
            return (
              <tr key={a._id}>
                <td className="nowrap">{formatDateTime(a.date)}</td>
                {showPatient && (
                  <td>
                    <div className="cell-title">{a.patientId?.name}</div>
                    <div className="cell-sub">{a.patientId?.contact}</div>
                  </td>
                )}
                {showDoctor && (
                  <td>
                    <div className="cell-title">Dr. {a.doctorId?.name}</div>
                    <div className="cell-sub">{a.doctorId?.specialization}</div>
                  </td>
                )}
                {!compact && (
                  <td>
                    {a.reason || <span className="muted">-</span>}
                    {a.diagnosis && <div className="cell-sub">Dx: {a.diagnosis}</div>}
                  </td>
                )}
                <td><Badge value={a.status} /></td>
                {onAction && (
                  <td>
                    <div className="actions">
                      {CAN_MANAGE.includes(role) && a.status === 'pending' && (
                        <Button size="sm" variant="outline" onClick={() => onAction('confirm', a)}>Confirm</Button>
                      )}
                      {CAN_MANAGE.includes(role) && a.status === 'confirmed' && (
                        <Button size="sm" onClick={() => onAction('complete', a)}>Complete</Button>
                      )}
                      {open && (
                        <Button size="sm" variant="outline" onClick={() => onAction('cancel', a)}>Cancel</Button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
