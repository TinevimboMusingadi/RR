import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PosterLayout from './pages/poster/PosterLayout';
import PosterDashboard from './pages/poster/PosterDashboard';
import PostTask from './pages/poster/PostTask';
import ProLayout from './pages/pro/ProLayout';
import ProDashboard from './pages/pro/ProDashboard';
import FindWork from './pages/pro/FindWork';

const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/poster',
    element: (
      <ProtectedRoute requiredRole="poster">
        <PosterLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PosterDashboard /> },
      { path: 'post-task', element: <PostTask /> },
    ],
  },
  {
    path: '/pro',
    element: (
      <ProtectedRoute requiredRole="pro">
        <ProLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <ProDashboard /> },
      { path: 'find-work', element: <FindWork /> },
    ],
  },
]);

const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
