/**
 * Small rule library. A rule is (value, allValues) => errorMessage | undefined.
 * Compose them in a schema: { fieldName: [rule, rule] } and run with validate().
 */
const isEmpty = (v) => v === undefined || v === null || String(v).trim() === '';

export const required = (label = 'This field') => (v) =>
  isEmpty(v) ? `${label} is required` : undefined;

export const email = (v) =>
  !isEmpty(v) && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim())
    ? 'Enter a valid email address'
    : undefined;

export const minLength = (n, label = 'This field') => (v) =>
  !isEmpty(v) && String(v).length < n ? `${label} must be at least ${n} characters` : undefined;

export const maxLength = (n, label = 'This field') => (v) =>
  !isEmpty(v) && String(v).length > n ? `${label} must be at most ${n} characters` : undefined;

export const integerBetween = (min, max, label = 'Value') => (v) => {
  if (isEmpty(v)) return undefined;
  const n = Number(v);
  if (!Number.isInteger(n)) return `${label} must be a whole number`;
  if (n < min || n > max) return `${label} must be between ${min} and ${max}`;
  return undefined;
};

// WhatsApp-friendly: optional +, then 10-15 digits (spaces/dashes allowed)
export const phone = (v) => {
  if (isEmpty(v)) return undefined;
  const digits = String(v).replace(/[\s-]/g, '');
  return /^\+?\d{10,15}$/.test(digits)
    ? undefined
    : 'Enter a valid phone number (e.g. 03001234567 or +923001234567)';
};

export const otp = (v) => (!isEmpty(v) && !/^\d{6}$/.test(String(v).trim()) ? 'OTP must be exactly 6 digits' : undefined);

export const oneOf = (options, label = 'Value') => (v) =>
  !isEmpty(v) && !options.includes(v) ? `${label} is invalid` : undefined;

export const matchesField = (other, message = 'Values do not match') => (v, all) =>
  v !== all[other] ? message : undefined;

export const futureDate = (label = 'Date') => (v) => {
  if (isEmpty(v)) return undefined;
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return `${label} is invalid`;
  return d.getTime() <= Date.now() ? `${label} must be in the future` : undefined;
};

export const when = (predicate, rule) => (v, all) => (predicate(all) ? rule(v, all) : undefined);

/** Runs a schema; returns a flat { field: firstErrorMessage } object. */
export const validate = (values, schema) => {
  const errors = {};
  Object.entries(schema).forEach(([field, rules]) => {
    for (const rule of rules) {
      const msg = rule(values[field], values);
      if (msg) {
        errors[field] = msg;
        break;
      }
    }
  });
  return errors;
};
