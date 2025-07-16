import React from 'react';
import useAuth from '../hooks/useAuth';
import useUserRole from '../hooks/useUserRole';
import { Navigate } from 'react-router';

const VendorRoutes = ({children}) => {

    const {user, loading} = useAuth();
    const {role, roleLoading} = useUserRole();

    if(loading || roleLoading) {

        return (
            <div className="flex justify-center items-center h-screen">
            <div className="w-13 h-13 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    };


    if(!user || role !== 'vendor'){
        return <Navigate to='/forbidden' state={{from: location.pathname}} replace></Navigate>
    }

    return children ;
};

export default VendorRoutes;