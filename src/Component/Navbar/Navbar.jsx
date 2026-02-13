import React from 'react';


const Navbar = () => {
    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-lg">
  <button className="btn">Home</button>
  <button className="btn">FAQ</button>
  <button className="btn">ChangeLog</button>
  <button className="btn">Blog</button>
  <button className="btn ">Download</button>
  <button className="btn">Contact</button>
       
        
      </ul>
    </div>
    <a className="btn btn-ghost text-xl font-bold">CS--Ticket System</a>
  </div>
 
  <div className="navbar-end">
  <ol className="hidden md:flex gap-5 text-xs font-semibold">
  <p>Home</p>
  <p>FAQ</p>
  <p>ChangeLog</p>
  <p>Blog</p>
  <p>Download</p>
  <p>Contact</p>
  </ol>
    <a className="btn btn-primary ml-4"><span>+</span> New Ticket</a>
  </div>
</div>
    );
};

export default Navbar;