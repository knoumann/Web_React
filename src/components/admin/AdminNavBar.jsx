import { useState, useEffect } from "react";
// import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import { Link } from "react-router";
import netflixlogo from '../../assets/netflixlogo.png'
import RightNav from "../RightNav";
import AdminRightNav from "./AdminRightNav";
const AdminNavbar = () => {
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
      className={`fixed top-0 w-full z-50 flex items-center justify-between px-8 py-4 pt-0 transition-all duration-300 bg-black bg-opacity-90 shadow-lg`}
    >
      {/* Left Side - Logo & Nav Links */}
      <div className="flex items-center space-x-10 ml-8">
        <Link>
        <img src={netflixlogo}></img>  
        </Link>
      </div>
      <AdminRightNav/>
    </nav>
  );
};

export default AdminNavbar;
