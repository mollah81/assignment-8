
import { useState } from "react";
import { FaShoppingCart} from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { NavLink } from "react-router-dom";


const NavBar = ({cart, wishlist}) => {


  const links= <>
   <li><NavLink to='/'>Home</NavLink></li>
    <li><NavLink to="/statistic">Statistic</NavLink></li>
    <li><NavLink to="/dashboard">Dashboard</NavLink></li>
  </>
    return (
        <div className="navbar bg-white">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h8m-8 6h16" />
        </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Gadget Heaven</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end gap-3">
   <button className="btn btn-circle btn-outline relative">
    <FaShoppingCart />
    <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs px-2 rounded-full">
    {cart.length}
  </span>

   </button>
   <button className="btn btn-circle btn-outline relative">
    <FaHeart />
    <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs px-2 rounded-full">
    {wishlist.length}
  </span>
   </button>
  </div>
</div>
    );
};

export default NavBar;
