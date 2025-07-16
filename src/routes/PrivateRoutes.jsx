import React from 'react';
import { Navigate, useLocation, } from 'react-router';
import useAuth from '../hooks/useAuth';

const PrivateRoutes = ({children}) => {
    const {user, loading} = useAuth();
    const location = useLocation();

    
    if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-13 h-13 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

    if(!user){
        return <Navigate to='/login' state={{ from: location.pathname}} replace></Navigate>
    }



    return children ;
};

export default PrivateRoutes;