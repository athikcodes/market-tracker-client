import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext/AuthContext';

const useAuth = () => {
const createInfo = use(AuthContext);

    return createInfo ;
};

export default useAuth;