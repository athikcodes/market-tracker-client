// src/hooks/useUserRole.js
import { useQuery } from '@tanstack/react-query';
import axiosSecure from './axiosSecure';
import useAuth from './useAuth';


const useUserRole = () => {
  const { user, loading: authLoading } = useAuth();

  const { data: role, isLoading: roleLoading } = useQuery({
    queryKey: ['userRole', user?.email],
    enabled: !authLoading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${user.email}/role`);
      // console.log('Fetched role:', res.data.role); // debug
      return res.data.role;
    },
  });

  return { role, roleLoading: authLoading || roleLoading };
};

export default useUserRole;
