import React from 'react';
import { Navigate, useLocation, } from 'react-router';
import useAuth from '../hooks/useAuth';

const PrivateRoutes = ({children}) => {
    const {user, loading} = useAuth();
    const location = useLocation();

    if(loading){
        <span className="loading loading-dots loading-xl"></span>
    }

    if(!user){
        return <Navigate to='/login' state={{ from: location.pathname}} replace></Navigate>
    }



    return children ;
};

export default PrivateRoutes;