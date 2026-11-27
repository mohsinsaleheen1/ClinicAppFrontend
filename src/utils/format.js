export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '-';

export const formatDateTime = (d) =>
  d
    ? new Date(d).toLocaleString(undefined, {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
      })
    : '-';

export const capitalize = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);

/** yyyy-MM-dd for <input type="date"> */
export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

/**
 * Day filter for the API: a moment at local midday on that date, so the server resolves
 * the correct calendar day regardless of timezone offsets.
 */
export const dayParam = (yyyyMmDd) => (yyyyMmDd ? new Date(`${yyyyMmDd}T12:00:00`).toISOString() : undefined);

/** Current local time as value for <input type="datetime-local"> (used for `min`). */
export const nowLocalInput = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

export const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};
