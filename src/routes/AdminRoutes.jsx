import React from 'react';
import useAuth from '../hooks/useAuth';
import useUserRole from '../hooks/useUserRole';
import { Navigate } from 'react-router';

const AdminRoutes = ({children}) => {
    const {user, loading} = useAuth();
    const {role, roleLoading} = useUserRole();

    if (loading || roleLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-dots loading-lg"></span>
      </div>
    );
  };

  if(!user || role !== 'admin'){
    return <Navigate to='/forbidden' state={{ from: location.pathname}} replace></Navigate>
  }

    return children ;
};

export default AdminRoutes;