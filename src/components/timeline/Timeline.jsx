import Badge from '../ui/Badge';
import { formatDateTime } from '../../utils/format';

const TITLES = { appointment: 'Appointment', diagnosis: 'Diagnosis', prescription: 'Prescription' };

function Body({ item }) {
  const { type, data } = item;
  const doctor = data.doctor?.name && <span className="muted">Dr. {data.doctor.name}</span>;

  if (type === 'appointment') {
    return (
      <>
        <div className="tl-head"><Badge value={data.status} /> {doctor}</div>
        {data.reason && <p className="tl-body">{data.reason}</p>}
      </>
    );
  }
  if (type === 'diagnosis') {
    return (
      <>
        {doctor}
        <p className="tl-body">{data.diagnosis}</p>
      </>
    );
  }
  return (
    <>
      {doctor}
      {data.diagnosis && <p className="tl-body">{data.diagnosis}</p>}
      <div className="chip-list">
        {data.medicines?.map((m, i) => (
          <span className="chip" key={i}>{m.name} {m.dosage}</span>
        ))}
      </div>
      {data.instructions && <p className="tl-body muted">{data.instructions}</p>}
    </>
  );
}

export default function Timeline({ items }) {
  return (
    <ul className="timeline">
      {items.map((item) => (
        <li key={`${item.type}-${item.id}`}>
          <span className={`tl-dot ${item.type}`} />
          <div className="tl-head">
            <strong className="cell-title">{TITLES[item.type] || item.type}</strong>
            <span className="tl-time">{formatDateTime(item.timestamp)}</span>
          </div>
          <Body item={item} />
        </li>
      ))}
    </ul>
  );
}
