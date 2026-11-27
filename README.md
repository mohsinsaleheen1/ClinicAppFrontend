# AI Clinic Management: Frontend

React + Vite frontend for the Clinic Management backend (Mid Hackathon, Batch 16 & 17). It covers all four roles: **Admin, Doctor, Receptionist, Patient**.

## Quick start

```bash
npm install
cp .env.example .env     # set VITE_API_URL (default http://localhost:5000/api)
npm run dev              # http://localhost:5173
npm run build            # production build into dist/
```

The backend must be running, with `CLIENT_URL=http://localhost:5173` in its `.env` so CORS allows this app.

Demo logins (after `npm run seed` on the backend): `admin@clinic.com / Admin@123`, `doctor@clinic.com / Doctor@123`, `reception@clinic.com / Reception@123`, `patient@clinic.com / Patient@123`.

## Features by role

| Role | Pages |
|------|-------|
| Admin | Dashboard stats, staff management (create doctor/receptionist, activate/deactivate, plan, delete), patients, appointments, prescriptions |
| Doctor | Today's schedule and stats, appointments (confirm, complete with diagnosis, cancel), patient history timeline, write prescriptions |
| Receptionist | Front-desk dashboard, register/edit patients, book and manage appointments |
| Patient | Register with WhatsApp OTP verification, book/cancel appointments, view and download prescription PDFs, medical history timeline, profile |

## Validation and error handling

- **Client-side validation** on every form through a reusable `useForm` hook and rule library (`utils/validators.js`): required, email, phone, length, integer range, future date, matching passwords, nested medicine rows, 6-digit OTP.
- Errors show under each field after blur or submit, and the first invalid field gets focus.
- **Server errors** are mapped back to fields (422 responses) or shown as a form-level alert (`utils/errors.js`). Network failures, timeouts, 403/404/5xx all have friendly messages.
- Every list uses one `DataState` wrapper for loading, error with retry, and empty states.
- Expired or invalid tokens (401) log the user out automatically. Route guards redirect by role.

## Folder structure

```
src/
├── main.jsx / App.jsx
├── api/            client.js (axios + interceptors), services.js (one object per resource)
├── context/        AuthContext, ToastContext
├── hooks/          useForm, useFetch, useDebounce
├── utils/          validators, errors, format
├── config/         navigation.js (sidebar items per role)
├── routes/         AppRoutes, ProtectedRoute / PublicRoute
├── styles/         global.css (design tokens + components)
├── components/
│   ├── ui/             Button, Input, Select, Textarea, Modal, ConfirmDialog, Alert, Badge,
│   │                   Card, DataState, EmptyState, Pagination, PageHeader, Spinner, Icon
│   ├── layout/         DashboardLayout, Sidebar, Topbar, AuthLayout
│   ├── dashboard/      StatCard
│   ├── patients/       PatientForm, PatientTable, PatientProfileCard
│   ├── appointments/   AppointmentForm, AppointmentTable, CompleteAppointmentForm
│   ├── prescriptions/  PrescriptionForm, PrescriptionCard
│   ├── timeline/       Timeline
│   └── staff/          StaffForm, StaffTable
└── pages/
    ├── auth/           LoginPage, RegisterPage, VerifyOtpPage
    ├── dashboard/      DashboardPage + Admin / Doctor / Receptionist / Patient dashboards
    ├── patients/       PatientsPage, PatientDetailPage, MyHistoryPage
    ├── appointments/   AppointmentsPage
    ├── prescriptions/  PrescriptionsPage
    ├── staff/          StaffPage
    ├── profile/        ProfilePage
    └── errors/         NotFoundPage, ForbiddenPage
```

## Registration and WhatsApp OTP flow

1. `/register` creates an unverified patient account; the backend sends a 6-digit code via WasenderAPI.
2. `/verify-otp` accepts the code (digits only, 6 max). A 60-second countdown guards the resend button, matching the backend cooldown.
3. On success the user is signed in and sent to the dashboard. Logging in before verifying shows a "Verify now" link.

## Notes

- Dates in forms use the browser's local time and are sent to the API as ISO strings.
- Prescription PDFs are fetched as blobs with the auth header and downloaded in the browser.
