import React, { useEffect, useState } from "react";
import "./Navbar.css";

// Check your folder name: 'assets' or 'assests'
import logo from "../../assests/logo.png";
import menuIcon from "../../assests/menu-icon.png";

export default function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => {
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    };
    
    window.addEventListener("scroll", handleScroll);
    
    // Cleanup function
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    // REMOVED 'container' class here so the background fits the full screen
    <nav className={`${sticky ? "dark-nav" : ""}`}>
      
      <img src={logo} alt="logo" className="logo" />
      
      <ul className={mobileMenu ? "" : "hide-mobile-menu"}>
        <li><a href="#home">Home</a></li>
        <li><a href="#programs">Program</a></li>
        <li><a href="#about">About us</a></li>
        <li><a href="#campus">Campus</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
        <li><button className="btn">Contact us</button></li>
      </ul>
      
      <img 
        src={menuIcon} 
        alt="menu" 
        className="menu-icon" 
        onClick={toggleMenu} 
      />
    </nav>
  );
}