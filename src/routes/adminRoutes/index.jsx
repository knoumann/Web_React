import { BrowserRouter as Router, Routes, Route } from "react-router";
import AdminDashboard from "../../screens/adminPanel/dashboard";
import Footer from "../../components/Footer";
import AdminNavbar from "../../components/admin/AdminNavBar";
import AdminLogin from "../../screens/adminPanel/login";
import Profile from "../../screens/Profile";


const AdminRoutes = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#141414]">
      <AdminNavbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<AdminLogin />} />
          <Route
            path="/profile"
            element={<Profile />}
          />
          <Route path="/dashboard" element={<AdminDashboard />} />
        </Routes>
        <Footer />
      </main>
    </div>
  );
};

export default AdminRoutes;
