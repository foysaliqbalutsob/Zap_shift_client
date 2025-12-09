import React from "react";
import Logo from "../../../Components/Logo/Logo";
import { Link, NavLink } from "react-router";
import useAuth from "../../../Hooks/useauth";

const Header = () => {

  const {user, signOutUser} = useAuth();

  const handleLogOut = () =>{
    signOutUser().then(result =>{
      console.log(result)
    }).catch(error =>{
      console.log(error)
    })

  }





  const link = (
    <>
    <li>
       <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-semibold underline"
            : "text-gray-600"
        }
      >
        Home
      </NavLink>
    </li>
      <li>
        <NavLink
          to="/service"
          className={({ isActive }) =>
            isActive ? "text-primary font-semibold underline" : "text-gray-600"
          }
        >
          Service
        </NavLink>
      </li>
      <li>
        <NavLink
        to="/coverage"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-semibold underline"
            : "text-gray-600"
        }
      >
        Coverage
      </NavLink>
      </li>
       <li>
       <NavLink
        to="/sendparcel"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-semibold underline"
            : "text-gray-600"
        }
      >
        Send a parcel
      </NavLink>
    </li>

    {
      user && <>

             <li>
       <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-semibold underline"
            : "text-gray-600"
        }
      >
        DashBoard
      </NavLink>
    </li>
      
      
      
      </>
    }
   
    </>
  );
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
            {
              link
            }
            </ul>
          </div>
          <div> <Logo></Logo>
          </div> 

        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {link}
          </ul>
        </div>
        <div className="navbar-end">
          {
            user? 
            <a onClick={handleLogOut} className="btn bg-primary">LogOut</a>
            :
            <Link to={'/login'} className="btn bg-primary">LogIn</Link>
          }
           <Link to={'/rider'} className="btn bg-primary">Be a rider</Link>
        </div>
      </div>
    </div>
  );
};

export default Header;
