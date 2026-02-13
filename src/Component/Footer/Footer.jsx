import React from 'react';

const Footer = () => {
    return (
        <div>
        <footer className="flex flex-col md:flex-row  lg:items-start items-center gap-4 justify-between bg-black text-xs text-gray-500 p-10 border-b border-gray-700">
  <nav className="grid gap-1">
    <h6 className="font-semibold text-lg text-base-100 text-center lg:text-left">CS--Ticket System</h6>
    <a className="link link-hover">The Customer Support Ticket System is</a>
    <a className="link link-hover">designed to manage user issues efficiently.</a>
    <a className="link link-hover">Users can submit complaints or queries through and</a>
    <a className="link link-hover">a web interface. Support agents view, track, respond</a>
    <a className="link link-hover">to tickets in real-time.Tickets are categorized</a>
    <a className="link link-hover">by priority and status for easy management.</a>
  </nav>
  <nav className="grid gap-2">
    <h6 className="font-semibold text-lg text-base-100">Company</h6>
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Our Mission</a>
    <a className="link link-hover">Contact Saled</a>
  </nav>
  <nav className="grid gap-2">
    <h6 className="font-semibold text-lg text-base-100">Services</h6>
    <a className="link link-hover">Products & Services</a>
    <a className="link link-hover">Customer Stories</a>
    <a className="link link-hover">Download App</a>
  </nav>
   <nav className="grid gap-2">
    <h6 className="font-semibold text-lg text-base-100">Information</h6>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Terms & Conditions</a>
    <a className="link link-hover">Join Us</a>
  </nav>
   <nav className="grid gap-2">
    <h6 className="font-semibold text-lg text-base-100">Social Links</h6>
    <a className="link link-hover"><i className="fa-brands fa-x-twitter bg-white rounded-2xl"></i> @CS--Ticket System</a>
    <a className="link link-hover"><i className="fa-brands fa-square-linkedin bg-white rounded-2xl "></i> @CS--Ticket System</a>
    <a className="link link-hover"><i className="fa-brands fa-facebook-f bg-white rounded-2xl"></i> @CS--Ticket System</a>
    <a className="link link-hover"><i className="fa-regular fa-envelope bg-white rounded-2xl"></i>support@cst.com</a>
  </nav>
</footer>
<div className="text-center text-xs text-white bg-black py-4">© 2024 CS--Ticket System. All rights reserved.</div>
        </div>
    );
};

export default Footer;