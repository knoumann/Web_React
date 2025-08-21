import { useState } from "react";
import { useNavigate } from "react-router";
import { showToast } from "../../../redux/slices/errorSlice";
import { isLoading } from "../../../redux/slices/loadingSlice";
import { useDispatch } from "react-redux";
import { loginUser } from "../../../network/api";
import { signIn, userData } from "../../../redux/slices/authSlice";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    loginUser(email, password)
      .then((main) => {
        if (!main.token) {
          dispatch(
            showToast({
              message: "Something went wrong!",
              type: "error",
            })
          );
        }
        if (main.user.isAdmin.toString() === 'true') {
          setTimeout(() => {
            navigate("/admin/dashboard");
            dispatch(userData(main.user));
            // dispatch(signIn(main.token));
            dispatch(isLoading(false));
          }, 1000);
        }
      })
      .catch((e) => {
        dispatch(
          showToast({
            message: e?.message || "Something went wrong!",
            type: "error",
          })
        );
        dispatch(isLoading(false));
      });

    // ✅ Any email/password allows login
    // navigate("/admin/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#141414] text-white">
      <div className="bg-[#1f1f1f] p-8 rounded-lg shadow-lg w-[400px]">
        <h2 className="text-3xl font-semibold text-center mb-6">Login</h2>
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        <form onSubmit={handleLogin} className="flex flex-col">
          <label className="text-gray-300 mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 px-4 py-2 rounded bg-[#292929] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <label className="text-gray-300 mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-6 px-4 py-2 rounded bg-[#292929] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <button
            type="submit"
            className="bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition text-lg font-semibold"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
