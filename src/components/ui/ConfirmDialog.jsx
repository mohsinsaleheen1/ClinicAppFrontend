import { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import Alert from './Alert';
import { getErrorMessage } from '../../utils/errors';

/** onConfirm may be async; errors are shown inside the dialog. */
export default function ConfirmDialog({ open, title = 'Are you sure?', message, confirmLabel = 'Confirm', danger, onConfirm, onClose }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handle = async () => {
    setLoading(true);
    setError('');
    try {
      await onConfirm();
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} title={title} onClose={onClose} size="sm">
      <p className="muted">{message}</p>
      {error && <Alert type="error">{error}</Alert>}
      <div className="modal-actions">
        <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
        <Button variant={danger ? 'danger' : 'primary'} loading={loading} onClick={handle}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}
