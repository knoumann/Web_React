import { useState, useEffect } from "react";
// import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import { Link } from "react-router";
import netflixlogo from '../assets/netflixlogo.png'
import RightNav from "./RightNav";
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 flex items-center justify-between px-8 py-4 pt-0 transition-all duration-300 ${
        isScrolled ? "bg-black bg-opacity-90 shadow-lg" : "bg-black"
      }`}
    >
      {/* Left Side - Logo & Nav Links */}
      <div className="flex items-center space-x-10 ml-8 ">
        <Link to="/">
        <img src={netflixlogo}></img>
          {/* <h1 className="text-red-600 text-3xl font-bold tracking-wide">NETFLIX</h1> */}
        </Link>
        <ul className="hidden md:flex space-x-6 text-white text-lg font-medium">
          <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">Series</li>
          <li className="hover:text-gray-300 cursor-pointer">Films</li>
          <li className="hover:text-gray-300 cursor-pointer">New & Popular</li>
          <li className="hover:text-gray-300 cursor-pointer">My List</li>
          <li className="hover:text-gray-300 cursor-pointer">Browse by Languages</li>
        </ul>
      </div>

      {/* Right Side - Icons */}
      {/* <div className="flex items-center space-x-6 text-white mr-8">
        <FaSearch className="cursor-pointer hover:text-gray-400" />
        <FaBell className="cursor-pointer hover:text-gray-400" />
        <FaUserCircle className="cursor-pointer hover:text-gray-400 text-xl" />
      </div> */}
      <RightNav/>
    </nav>
  );
};

export default Navbar;
