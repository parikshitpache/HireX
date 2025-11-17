import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const AuthGuard = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((state) => state.user);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    toast.error('To access this feature, please sign in first.');
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AuthGuard;