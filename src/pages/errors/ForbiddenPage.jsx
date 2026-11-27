import { Link } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState';

export default function ForbiddenPage() {
  return (
    <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <EmptyState
        title="Access denied"
        text="Your role does not have permission to view this page."
        action={<Link to="/dashboard" className="btn btn-primary btn-md" style={{ marginTop: 10 }}>Back to dashboard</Link>}
      />
    </div>
  );
}
