import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import DataState from '../../components/ui/DataState';
import Timeline from '../../components/timeline/Timeline';
import PatientProfileCard from '../../components/patients/PatientProfileCard';
import PrescriptionForm from '../../components/prescriptions/PrescriptionForm';
import AppointmentForm from '../../components/appointments/AppointmentForm';
import useFetch from '../../hooks/useFetch';
import { patientsApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';

export default function PatientDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [modal, setModal] = useState(null); // 'rx' | 'appt'
  const { data, loading, error, reload } = useFetch(() => patientsApi.timeline(id), [id]);

  const close = () => setModal(null);
  const saved = () => { close(); reload(); };

  return (
    <>
      <PageHeader
        title={data?.patient?.name || 'Patient'}
        subtitle={<Link to="/patients">&larr; Back to patients</Link>}
        actions={
          data && (
            <>
              {['admin', 'receptionist'].includes(user.role) && (
                <Button variant="outline" onClick={() => setModal('appt')}>Book appointment</Button>
              )}
              {user.role === 'doctor' && <Button onClick={() => setModal('rx')}>Write prescription</Button>}
            </>
          )
        }
      />
      <DataState loading={loading} error={error} onRetry={reload}>
        {data && (
          <div className="two-col" style={{ gridTemplateColumns: 'minmax(280px, 1fr) minmax(320px, 2fr)' }}>
            <PatientProfileCard patient={data.patient} />
            <Card title="Medical history timeline">
              {data.timeline.length === 0 ? (
                <p className="muted">No history recorded yet.</p>
              ) : (
                <Timeline items={data.timeline} />
              )}
            </Card>
          </div>
        )}
      </DataState>

      <Modal open={modal === 'rx'} title="Write prescription" size="lg" onClose={close}>
        <PrescriptionForm patientId={id} onCancel={close} onSaved={saved} />
      </Modal>
      <Modal open={modal === 'appt'} title="Book appointment" onClose={close}>
        <AppointmentForm defaultPatientId={id} onCancel={close} onSaved={saved} />
      </Modal>
    </>
  );
}
