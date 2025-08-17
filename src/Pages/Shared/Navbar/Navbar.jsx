import { Link, NavLink } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();

  const handleLogOut = () => {
    logOut()
      .then(() => console.log("Logged out"))
      .catch((error) => console.error(error));
  };

  const nav = <>
    <li>
      <NavLink 
        to="/" 
        className={({ isActive }) =>
          isActive 
          ? "pb-1 border-b-2 border-green-500 text-green-600 font-semibold text-base"
          : "hover:text-green-600 text-base"
        }
      >
        Home
      </NavLink>
    </li>
    <li>
      <NavLink 
        to="/all-products" 
        className={({ isActive }) =>
          isActive 
          ? "pb-1 border-b-2 border-green-500 text-green-600 font-semibold text-base"
          : "hover:text-green-600 text-base"
        }
      >
        All Product
      </NavLink>
    </li>
    <li>
      <NavLink 
        to="/offers" 
        className={({ isActive }) =>
          isActive 
          ? "pb-1 border-b-2 border-green-500 text-green-600 font-semibold text-base"
          : "hover:text-green-600 text-base"
        }
      >
        Offers
      </NavLink>
    </li>

    {user && (
      <li>
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) =>
            isActive 
            ? "pb-1 border-b-2 border-green-500 text-green-600 font-semibold text-base"
            : "hover:text-green-600 text-base"
          }
        >
          Dashboard
        </NavLink>
      </li>
    )}
  </>;

  return (
    <div className="navbar bg-base-100 shadow-sm pl-4 pr-4 lg:pl-14 lg:pr-20 p-3 fixed top-0 left-0 z-50 ">
      {/* Left: Logo + mobile menu */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </div>
          <ul tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
            {nav}
          </ul>
        </div>
        <Link to="/" className="flex items-center gap-2 btn btn-ghost normal-case text-xl font-semibold">
          
          <img
            src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png"
            alt="Kachabazar Logo"
            className="w-8 h-8"/>
          <span className="hidden sm:inline text-green-600">কাঁচাবাজার</span>
        </Link>
      </div>

      {/* Center: Desktop menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          {nav}
        </ul>
      </div>

      {/* Right: Auth */}
      <div className="navbar-end gap-2">
        {user ? (
          <>
            {/* Profile pic with tooltip */}
            <div className="tooltip tooltip-bottom mr-2" data-tip={  user.email || user.displayName}>
              <img
                src={user.photoURL || "https://i.ibb.co/fzCctPqq/pexels-sicula-d-664882594-31505955.jpg"}
                alt="User Avatar"
                className="w-10 h-10 rounded-full border-1 border-green-300 cursor-pointer"
              />
            </div>
            <button onClick={handleLogOut} className="btn bg-emerald-400 btn-sm text-sm">LogOut</button>
          </>
        ) : (
          <Link to="/login" className="btn btn-success btn-sm text-sm">Login</Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
