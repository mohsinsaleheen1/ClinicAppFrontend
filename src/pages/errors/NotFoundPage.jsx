import { Link } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState';

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <EmptyState
        title="Page not found"
        text="The page you are looking for does not exist."
        action={<Link to="/dashboard" className="btn btn-primary btn-md" style={{ marginTop: 10 }}>Go to dashboard</Link>}
      />
    </div>
  );
}
