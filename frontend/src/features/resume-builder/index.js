import { lazy } from 'react';

// Lazy load the Resume Builder component
export const ResumeBuilder = lazy(() => import('./pages/ResumeBuilder'));

// Feature metadata
export const RESUME_BUILDER_FEATURE = {
  name: 'Resume Builder',
  path: '/resume-builder',
  requiresAuth: true,
};