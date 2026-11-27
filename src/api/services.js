import client from './client';

const data = (p) => p.then((r) => r.data);

export const authApi = {
  register: (body) => data(client.post('/auth/register', body)),
  verifyOtp: (body) => data(client.post('/auth/verify-otp', body)),
  resendOtp: (body) => data(client.post('/auth/resend-otp', body)),
  login: (body) => data(client.post('/auth/login', body)),
  me: () => data(client.get('/auth/me')),
};

export const usersApi = {
  doctors: () => data(client.get('/users/doctors')),
  list: (params) => data(client.get('/users', { params })),
  create: (body) => data(client.post('/users', body)),
  update: (id, body) => data(client.patch(`/users/${id}`, body)),
  remove: (id) => data(client.delete(`/users/${id}`)),
};

export const patientsApi = {
  list: (params) => data(client.get('/patients', { params })),
  me: () => data(client.get('/patients/me')),
  get: (id) => data(client.get(`/patients/${id}`)),
  create: (body) => data(client.post('/patients', body)),
  update: (id, body) => data(client.patch(`/patients/${id}`, body)),
  remove: (id) => data(client.delete(`/patients/${id}`)),
  timeline: (id) => data(client.get(`/patients/${id}/timeline`)),
};

export const appointmentsApi = {
  list: (params) => data(client.get('/appointments', { params })),
  schedule: (params) => data(client.get('/appointments/schedule', { params })),
  book: (body) => data(client.post('/appointments', body)),
  updateStatus: (id, body) => data(client.patch(`/appointments/${id}/status`, body)),
  cancel: (id) => data(client.patch(`/appointments/${id}/cancel`)),
};

export const prescriptionsApi = {
  list: (params) => data(client.get('/prescriptions', { params })),
  create: (body) => data(client.post('/prescriptions', body)),
  pdf: (id) => client.get(`/prescriptions/${id}/pdf`, { responseType: 'blob' }).then((r) => r.data),
};

export const statsApi = {
  admin: () => data(client.get('/stats/admin')),
  doctor: () => data(client.get('/stats/doctor')),
};
