// Sidebar items per role. `path` must match a route in routes/AppRoutes.jsx
export const NAV_ITEMS = {
  admin: [
    { label: 'Dashboard', path: '/dashboard', icon: 'grid' },
    { label: 'Staff', path: '/staff', icon: 'users' },
    { label: 'Patients', path: '/patients', icon: 'heart' },
    { label: 'Appointments', path: '/appointments', icon: 'calendar' },
    { label: 'Prescriptions', path: '/prescriptions', icon: 'file' },
  ],
  doctor: [
    { label: 'Dashboard', path: '/dashboard', icon: 'grid' },
    { label: 'Appointments', path: '/appointments', icon: 'calendar' },
    { label: 'Patients', path: '/patients', icon: 'heart' },
    { label: 'Prescriptions', path: '/prescriptions', icon: 'file' },
  ],
  receptionist: [
    { label: 'Dashboard', path: '/dashboard', icon: 'grid' },
    { label: 'Patients', path: '/patients', icon: 'heart' },
    { label: 'Appointments', path: '/appointments', icon: 'calendar' },
  ],
  patient: [
    { label: 'Dashboard', path: '/dashboard', icon: 'grid' },
    { label: 'Appointments', path: '/appointments', icon: 'calendar' },
    { label: 'Prescriptions', path: '/prescriptions', icon: 'file' },
    { label: 'My History', path: '/my-history', icon: 'clock' },
    { label: 'My Profile', path: '/profile', icon: 'user' },
  ],
};

export const ROLE_LABELS = {
  admin: 'Administrator',
  doctor: 'Doctor',
  receptionist: 'Receptionist',
  patient: 'Patient',
};
