import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          lazy: () => import('../pages/DoctorsPage'),
        },
        {
          path: 'doctors/:id',
          lazy: () => import('../pages/DoctorDetailsPage'),
        },
        {
          path: 'appointments',
          lazy: () => import('../pages/AppointmentsPage'),
        },
        {
          path: 'appointments/new',
          lazy: () => import('../pages/BookAppointmentPage'),
        },
        {
          path: '*',
          lazy: () => import('../pages/NotFoundPage'),
        },
      ],
    },
  ],
  { future: { v7_startTransition: true, v7_relativeSplatPath: true } }
);

export default router;
