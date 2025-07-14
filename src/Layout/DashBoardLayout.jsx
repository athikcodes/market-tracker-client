// src/layout/DashBoardLayout.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router';
import {
  Heart, Home, ListChecks, Package, PlusSquare,
  ShieldUser, ShoppingBag, TrendingUp, UserCircle2, Users
} from 'lucide-react';
import useUserRole from '../hooks/useUserRole';

const DashBoardLayout = () => {
  const { role, roleLoading } = useUserRole();

  // role আসা পর্যন্ত লোডিং দেখাও
  if (roleLoading || !role) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Top navbar */}
        <div className="navbar bg-base-300 w-full lg:hidden">
          <div className="flex-none">
            <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" className="inline-block h-6 w-6 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </label>
          </div>
          <div className="mx-2 flex-1 px-2">Dashboard</div>
        </div>
        <Outlet />
      </div>

      <div className="drawer-side">
        <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
        <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4 space-y-1">
          
          {/* Common for all users */}
          <li><NavLink to='/'><Home size={18} /> Home</NavLink></li>
          <li><NavLink to='/dashboard/watchlist'><Heart size={18} /> Manage Watchlist</NavLink></li>
          <li><NavLink to='/dashboard/myOrder'><ShoppingBag size={18} /> My Order List</NavLink></li>
          <li><NavLink to='/dashboard/ViewTrend'><TrendingUp size={18} /> View Price Trend</NavLink></li>

          {/* Vendor routes */}
          {role === 'vendor' && (
            <>
              <li><NavLink to='/dashboard/addProduct'><PlusSquare size={18} /> Add Product</NavLink></li>
              <li><NavLink to='/dashboard/myProducts'><ListChecks size={18} /> My Products</NavLink></li>
              <li><NavLink to='/dashboard/addAdvertisement'><PlusSquare size={18} /> Add Advertisement</NavLink></li>
              <li><NavLink to='/dashboard/myAdvertisement'><UserCircle2 size={18} /> My Advertisement</NavLink></li>
            </>
          )}

          {/* Admin routes */}
          {role === 'admin' && (
            <>
              <li><NavLink to='/dashboard/allUsers'><Users size={18} /> All Users</NavLink></li>
              <li><NavLink to='/dashboard/adminAllProduct'><Package size={18} /> All Product</NavLink></li>
              <li><NavLink to='/dashboard/allOrders'><ShoppingBag size={18} /> All Orders</NavLink></li>
              <li><NavLink to='/dashboard/allAdvertisement'><ListChecks size={18} /> All Advertisement</NavLink></li>
              <li><NavLink to='/dashboard/makeAdmin'><ShieldUser size={18} /> Make Admin</NavLink></li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DashBoardLayout;
