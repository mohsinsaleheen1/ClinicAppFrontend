import Card from '../ui/Card';
import { capitalize } from '../../utils/format';

export default function PatientProfileCard({ patient }) {
  return (
    <Card title="Patient profile">
      <dl className="kv">
        <dt>Name</dt><dd>{patient.name}</dd>
        <dt>Age</dt><dd>{patient.age}</dd>
        <dt>Gender</dt><dd>{capitalize(patient.gender)}</dd>
        <dt>Contact</dt><dd>{patient.contact}</dd>
        <dt>Email</dt><dd>{patient.email || '-'}</dd>
        <dt>Address</dt><dd>{patient.address || '-'}</dd>
        <dt>Medical notes</dt><dd>{patient.medicalHistory || '-'}</dd>
      </dl>
    </Card>
  );
}
