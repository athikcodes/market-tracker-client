// src/layout/DashBoardLayout.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Home, Heart, ShoppingBag, TrendingUp, PlusSquare,
  ListChecks, UserCircle2, ShieldUser, Users, Package, Menu,
  Gift
} from 'lucide-react';
import useUserRole from '../hooks/useUserRole';
import Navbar from '../Pages/Shared/Navbar/Navbar';
import Footer from '../Pages/Shared/Footer/Footer';



const DashBoardLayout = () => {
  const { role, roleLoading } = useUserRole();

  if (roleLoading || !role) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-dots loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Navbar */}
      <div className="hidden lg:block">
        <Navbar />
      </div>

      <div className="flex flex-1">
        <div className="drawer lg:drawer-open">
          <input id="my-drawer" type="checkbox" className="drawer-toggle" />

          <div className="drawer-content flex flex-col">
            {/* Hamburger icon only on mobile */}
            <div className="lg:hidden p-4  shadow">
              <label htmlFor="my-drawer" className="btn btn-ghost btn-circle">
                <Menu size={24} /> 
              </label>
              Dashboard
            </div>

            {/* Main content */}
            <div className="p-4 md:mt-20 lg:mt-23 ">
              <Outlet />
            </div>
          </div>

          <div className="drawer-side ">
            <label htmlFor="my-drawer" className="drawer-overlay"></label>
            <ul className="menu p-4 w-64 min-h-full bg-base-200 space-y-1 mt-20">
              <li><NavLink to="/"><Home size={18} /> Home</NavLink></li>
              <li><NavLink to="/dashboard/watchlist"><Heart size={18} /> Manage Watchlist</NavLink></li>
              <li><NavLink to="/dashboard/myOrder"><ShoppingBag size={18} /> My Order List</NavLink></li>
              <li><NavLink to="/dashboard/viewTrend"><TrendingUp size={18} /> View Price Trend</NavLink></li>

              {role === 'vendor' && (
                <>
                  <li><NavLink to="/dashboard/addProduct"><PlusSquare size={18} /> Add Product</NavLink></li>
                  <li><NavLink to="/dashboard/myProducts"><ListChecks size={18} /> My Products</NavLink></li>
                  <li><NavLink to="/dashboard/addAdvertisement"><PlusSquare size={18} /> Add Advertisement</NavLink></li>
                  <li><NavLink to="/dashboard/myAdvertisement"><UserCircle2 size={18} /> My Advertisement</NavLink></li>
                </>
              )}

              {role === 'admin' && (
                <>
                  <li><NavLink to="/dashboard/allUsers"><Users size={18} /> All Users</NavLink></li>
                  <li><NavLink to="/dashboard/AdminAllProduct"><Package size={18} /> All Product</NavLink></li>
                  <li><NavLink to="/dashboard/allOrders"><ShoppingBag size={18} /> All Orders</NavLink></li>
                  <li><NavLink to="/dashboard/allAdvertisement"><ListChecks size={18} /> All Advertisement</NavLink></li>
                  <li><NavLink to="/dashboard/addOffer"><Gift size={18} />Add Offer</NavLink></li>
                  <li><NavLink to="/dashboard/makeAdmin"><ShieldUser size={18} /> Make Admin</NavLink></li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <Footer />
    </div>
  );
};

export default DashBoardLayout;
