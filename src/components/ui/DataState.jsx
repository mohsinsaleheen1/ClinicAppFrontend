import Spinner from './Spinner';
import Alert from './Alert';
import Button from './Button';
import EmptyState from './EmptyState';

/**
 * Wraps list content with consistent loading / error / empty handling.
 * <DataState loading error empty onRetry>{content}</DataState>
 */
export default function DataState({ loading, error, empty, emptyTitle, emptyText, onRetry, children }) {
  if (loading) {
    return (
      <div className="center-pad">
        <Spinner size={28} />
      </div>
    );
  }
  if (error) {
    return (
      <div className="center-pad stack">
        <Alert type="error">{error}</Alert>
        {onRetry && <Button variant="outline" onClick={onRetry}>Try again</Button>}
      </div>
    );
  }
  if (empty) return <EmptyState title={emptyTitle} text={emptyText} />;
  return children;
}
