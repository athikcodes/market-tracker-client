import React from 'react';
import useUserRole from '../../../hooks/useUserRole';
import Loading from '../../../components/Loading';
import UserDashboardHome from './UserDashboardHome';
import VendorDashboardWelcome from './VendorDashboardWelcome';
import Forbidden from '../../Forbidden/Forbidden';
import AdminDashboardWelcome from './AdminDashboardWelcome';

const DashHome = () => {
    const {role , roleLoading} = useUserRole();

    if(roleLoading){
        return <Loading></Loading>
    }

    if(role === 'user'){
        return <UserDashboardHome></UserDashboardHome>
    }

    else if(role === 'vendor'){
        return <VendorDashboardWelcome></VendorDashboardWelcome>
    }

    else if(role === 'admin') {
        return <AdminDashboardWelcome></AdminDashboardWelcome> ;
    }
    else{
        return <Forbidden></Forbidden> ;
    }


};

export default DashHome;