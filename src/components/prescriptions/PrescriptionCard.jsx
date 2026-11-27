import { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import { prescriptionsApi } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { downloadBlob, formatDate } from '../../utils/format';
import { getErrorMessage } from '../../utils/errors';

export default function PrescriptionCard({ prescription: rx, role }) {
  const toast = useToast();
  const [downloading, setDownloading] = useState(false);

  const download = async () => {
    setDownloading(true);
    try {
      const blob = await prescriptionsApi.pdf(rx._id);
      downloadBlob(blob, `prescription-${rx._id}.pdf`);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not download the PDF. Please try again.'));
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Card>
      <div className="rx-head">
        <div>
          <h3>{rx.diagnosis || 'Prescription'}</h3>
          <p className="muted">
            {formatDate(rx.createdAt)}
            {role !== 'patient' && <> &middot; {rx.patientId?.name}</>}
            {role !== 'doctor' && <> &middot; Dr. {rx.doctorId?.name}</>}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={download} loading={downloading}>
          <Icon name="download" size={14} /> Download PDF
        </Button>
      </div>

      <div className="table-wrap" style={{ marginTop: 14 }}>
        <table className="table">
          <thead>
            <tr><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Duration</th></tr>
          </thead>
          <tbody>
            {rx.medicines.map((m, i) => (
              <tr key={i}>
                <td className="cell-title">{m.name}</td>
                <td>{m.dosage}</td>
                <td>{m.frequency || '-'}</td>
                <td>{m.duration || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rx.instructions && <p style={{ marginTop: 12 }}><strong>Instructions:</strong> {rx.instructions}</p>}
    </Card>
  );
}
