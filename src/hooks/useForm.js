import { useCallback, useState } from 'react';
import { validate } from '../utils/validators';
import { getErrorMessage, getFieldErrors } from '../utils/errors';

const getIn = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

const setIn = (obj, path, value) => {
  const [head, ...rest] = path.split('.');
  const clone = Array.isArray(obj) ? [...obj] : { ...obj };
  clone[head] = rest.length ? setIn(obj?.[head] ?? (Number.isInteger(+rest[0]) ? [] : {}), rest.join('.'), value) : value;
  return clone;
};

/**
 * Form state + validation.
 *  - schema: { field: [rules] } (see utils/validators) OR a function (values) => errors
 *  - field(name) returns props for <Input/>: value, onChange, onBlur, error
 *  - handleSubmit(onValid) validates, then runs onValid(values); backend errors are mapped
 *    to field errors (422) or shown as `formError`.
 */
export default function useForm(initialValues, schema) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const runValidation = useCallback(
    (vals) => (typeof schema === 'function' ? schema(vals) : validate(vals, schema || {})),
    [schema]
  );

  const setValue = useCallback(
    (name, value) => {
      setValues((prev) => {
        const next = setIn(prev, name, value);
        // live re-validate only fields the user already interacted with
        setErrors((old) => {
          const all = runValidation(next);
          const updated = { ...old };
          Object.keys(old).forEach((k) => { if (!all[k]) delete updated[k]; else updated[k] = all[k]; });
          if (touched[name] && all[name]) updated[name] = all[name];
          return updated;
        });
        return next;
      });
      setFormError('');
    },
    [runValidation, touched]
  );

  const handleBlur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }));
    const all = runValidation(values);
    setErrors((e) => {
      const next = { ...e };
      if (all[name]) next[name] = all[name];
      else delete next[name];
      return next;
    });
  };

  const field = (name) => ({
    name,
    value: getIn(values, name) ?? '',
    onChange: (e) => setValue(name, e?.target ? e.target.value : e),
    onBlur: handleBlur(name),
    error: errors[name],
  });

  const handleSubmit = (onValid) => async (e) => {
    if (e?.preventDefault) e.preventDefault();
    setSubmitted(true);
    setFormError('');
    const found = runValidation(values);
    setErrors(found);
    if (Object.keys(found).length) {
      // focus the first invalid control for accessibility
      const first = document.querySelector('[aria-invalid="true"]');
      first?.focus?.();
      return;
    }
    setSubmitting(true);
    try {
      await onValid(values);
    } catch (err) {
      const fieldErrs = getFieldErrors(err);
      if (Object.keys(fieldErrs).length) setErrors((old) => ({ ...old, ...fieldErrs }));
      setFormError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const reset = (next = initialValues) => {
    setValues(next);
    setErrors({});
    setTouched({});
    setSubmitted(false);
    setFormError('');
  };

  return { values, errors, field, setValue, setValues, handleSubmit, submitting, formError, setFormError, reset, submitted };
}
