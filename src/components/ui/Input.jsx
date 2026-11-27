import { useId, useState } from 'react';

/** Shared label + error wrapper used by Input, Select and Textarea. */
export function Field({ id, label, error, hint, required, children }) {
  return (
    <div className="field">
      {label && (
        <label htmlFor={id} className="label">
          {label} {required && <span className="req" aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="field-error" id={`${id}-error`} role="alert">{error}</p>
      ) : (
        hint && <p className="field-hint">{hint}</p>
      )}
    </div>
  );
}

export default function Input({ label, error, hint, required, type = 'text', className = '', ...rest }) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';

  return (
    <Field id={id} label={label} error={error} hint={hint} required={required}>
      <div className="input-wrap">
        <input
          id={id}
          type={isPassword && show ? 'text' : type}
          className={`input ${error ? 'input-error' : ''} ${className}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
        {isPassword && (
          <button type="button" className="input-toggle" onClick={() => setShow((s) => !s)} tabIndex={-1}>
            {show ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
    </Field>
  );
}
