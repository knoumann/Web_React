import "./App.css";
import "./index.css";
import PropTypes from "prop-types";
import { SignupForm } from "./components/signupForm";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import Profile from "./screens/Profile";
import UserDashboard from "./screens/UserDashboard";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import AdminRoutes from "./routes/adminRoutes";
import { useSelector } from "react-redux";

function App() {
  // const isAuthenticate = Cookies.get("user"); //will be used in future, if required
  const { isAuthenticated, token } = useSelector((state) => state.auth);

  const PrivateRoute = ({ element }) => {
    return isAuthenticated ? element : <Navigate to="/" replace />;
  };

  // PropTypes validation
  PrivateRoute.propTypes = {
    element: PropTypes.element.isRequired,
  };

  return (
    <Router>
      {isAuthenticated && token  ? (
        <div className="min-h-screen flex flex-col">
          <NavBar />
          <main className="flex-grow">
            <Routes>
              <Route
                path="/dashboard"
                element={<PrivateRoute element={<UserDashboard />} />}
              />
              <Route
                path="/profile"
                element={<PrivateRoute element={<Profile />} />}
              />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<SignupForm />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
