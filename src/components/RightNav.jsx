import { useState } from "react";
import { FaSearch, FaBell } from "react-icons/fa";
import { Link } from "react-router";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { signedOut } from "../redux/slices/authSlice";

const RightNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const signOut = () => {
    const userObject = { isAuthenticated: false };
    localStorage.setItem("user", JSON.stringify(userObject));
    localStorage.setItem("user", JSON.stringify(userObject));
    Cookies.set("user", JSON.stringify(userObject));
    dispatch(signedOut());
  };

  return (
    <div className="flex items-center space-x-6 text-white mr-8 relative">
      {/* Search & Notification Icons */}
      <FaSearch className="cursor-pointer hover:text-gray-400 text-lg" />
      <FaBell className="cursor-pointer hover:text-gray-400 text-lg" />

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
          <div className="absolute right-0 mt-2 w-48 bg-black border border-gray-700 rounded-lg shadow-lg overflow-hidden">
            <Link
              to="/profile"
              className="flex items-center space-x-3 p-3 hover:bg-gray-800"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                alt="User Avatar"
                className="w-6 h-6 rounded-md"
              />
              <span className="text-white">Guest5</span>
            </Link>
            <hr className="border-gray-700" />
            <button
              className="w-full text-left p-3 text-white hover:bg-gray-800"
              onClick={() => signOut()}
            >
              Sign out of Netflix
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RightNav;
