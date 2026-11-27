/** Human-readable message from any thrown error (axios, network, or plain). */
export const getErrorMessage = (err, fallback = 'Something went wrong. Please try again.') => {
  if (!err) return fallback;
  if (err.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  if (err.message === 'Network Error' || (!err.response && err.request)) {
    return 'Cannot reach the server. Check your connection and that the backend is running.';
  }
  const msg = err.response?.data?.message;
  if (typeof msg === 'string' && msg) return msg;
  if (err.response?.status === 403) return 'You do not have permission to do that.';
  if (err.response?.status === 404) return 'The requested item was not found.';
  if (err.response?.status >= 500) return 'Server error. Please try again later.';
  return fallback;
};

/** Backend 422 validation errors -> { fieldName: message } */
export const getFieldErrors = (err) => {
  const list = err?.response?.data?.errors;
  if (!Array.isArray(list)) return {};
  return list.reduce((acc, e) => {
    if (e.field && !acc[e.field]) acc[e.field] = e.message;
    return acc;
  }, {});
};
