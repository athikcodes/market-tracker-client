import { Link, NavLink } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();

  const nav = <>

          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/all-products">All Product</NavLink></li>
          {user && <li><NavLink to="/dashboard">Dashboard</NavLink></li>}
          
  </>

  const handleLogOut = () => {
    logOut()
      .then(() => console.log("Logged out"))
      .catch((error) => console.error(error));
  };

  return (
    <div className="navbar bg-base-100 shadow-sm  pl-10 pr-10 p-3">
      {/* Left Side: Logo + Mobile Menu */}
      <div className="navbar-start ">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
          >
            {nav}
          </ul>

        </div>
        <Link to="/" className="flex items-center gap-2 btn btn-ghost normal-case text-xl font-semibold">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png" 
            alt="Kachabazar Logo" 
            className="w-8 h-8"
          />
          Kachabazar
        </Link>
        </div>

      {/* Center: Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2 text-sm">
          {nav}
        </ul>
      </div>

      {/* Right Side: Auth Buttons */}
      <div className="navbar-end gap-2">
  {user ? (
    <>
      {/* User Profile Picture with Hover Tooltip */}
      <div className="tooltip tooltip-bottom" data-tip={user.displayName || user.email}>
        <img
          src={user.photoURL || "https://i.ibb.co/fzCctPqq/pexels-sicula-d-664882594-31505955.jpg"}
          alt="User Avatar"
          className="w-8 h-8 rounded-full border-2 border-blue-300 cursor-pointer"
        />
          </div>
          <button onClick={handleLogOut} className="btn btn-primary btn-sm">Log Out</button>
        </>
        ) : (
        <Link to="/login" className="btn btn-primary btn-sm">Login</Link>
      )}
    </div>

    </div>
  );
};

export default Navbar;
