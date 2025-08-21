import { useState } from "react";
import { FaSearch, FaBell } from "react-icons/fa";
import { Link, useNavigate } from "react-router";
import Cookies from "js-cookie";

const AdminRightNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate()

  const signOut = () => {
    const userObject = { isAuthenticated: false };
    localStorage.setItem("user", JSON.stringify(userObject));
    localStorage.setItem("user", JSON.stringify(userObject));
    Cookies.set("user", JSON.stringify(userObject));
    navigate('/')
  }

  return (
    <div className="flex items-center space-x-6 text-white mr-8 relative">

      {/* Profile Section */}
      <div className="relative">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="User Avatar"
          className="w-8 h-8 rounded-md cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        />

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-black border border-gray-700 rounded-lg shadow-lg overflow-hidden ">
            <Link to="/admin/profile" className="flex items-center space-x-3 p-3 hover:bg-gray-800">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                alt="User Avatar"
                className="w-6 h-6 rounded-md"
              />
              <span className="text-white ">Guest5</span>
            </Link>
            <hr className="border-gray-700" />
            <button className="w-full text-center p-3 text-white hover:bg-gray-800" onClick={() => signOut()}>
              Sign out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRightNav;
