import { useEffect, useState } from "react";
import { deleteUser, fetchAllUsers, updateUser } from "../../../network/api";
import { useSelector } from "react-redux";

const FullScreenLoader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="spinner border-t-4 border-blue-500 border-solid w-16 h-16 rounded-full animate-spin"></div>
    </div>
  );
};

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { userData } = useSelector((state) => state?.auth);
  const { id: loggedInUser } = userData || {}

  const handleApi = async () => {
    const data = await fetchAllUsers();
    setUsers(data);
  };

  useEffect(() => {
    handleApi();
  }, [isLoading]);

  // Function to handle userType change
  const handleUserTypeChange = async (user, newUserTypeStatus) => {
    setIsLoading(true);
    const resp = await updateUser(user?._id, loggedInUser, user?.isAdmin, newUserTypeStatus);
    setIsLoading(false);
    return resp;
  };

  // Function to handle isAdmin change
  const handleAdminChange = async (user, newAdminStatus) => {
    setIsLoading(true);
    const resp = await updateUser(user?._id, loggedInUser, newAdminStatus, user?.userType);
    setIsLoading(false);
    return resp;
  };

  // Function to delete user
  const handleDelete = async (id) => {
    setIsLoading(true);
    const resp = await deleteUser(id);
    setIsLoading(false);
    return resp;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#141414] text-white">
      {isLoading && <FullScreenLoader />}
      <div className="w-[90%] bg-[#1f1f1f] p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold text-center mt-26 mb-6">Dashboard</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-[#292929] text-white">
              <tr>
                <th className="border border-[#333] px-4 py-3 text-center">ID</th>
                <th className="border border-[#333] px-4 py-3 text-center">Name</th>
                <th className="border border-[#333] px-4 py-3 text-center">Email</th>
                <th className="border border-[#333] px-4 py-3 text-center">User Type</th>
                <th className="border border-[#333] px-4 py-3 text-center">Admin</th>
                <th className="border border-[#333] px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-[#333] transition duration-200">
                  <td className="border border-[#333] px-4 py-3 text-center">{user.id}</td>
                  <td className="border border-[#333] px-4 py-3 text-center">{user.name}</td>
                  <td className="border border-[#333] px-4 py-3 text-center">{user.email}</td>
                  {user._id !== loggedInUser ?
                    <td className="border border-[#333] px-4 py-3 text-center">
                      <select
                        value={user.userType}
                        onChange={(e) => handleUserTypeChange(user, e.target.value)}
                        className="bg-[#292929] border-none px-3 py-2 rounded text-white cursor-pointer"
                      >
                        <option value="Normal">Normal</option>
                        <option value="Premium">Premium</option>
                      </select>
                    </td> :
                    <td className="border border-[#333] px-4 py-3 text-center">{user.userType}</td>}
                  {user._id !== loggedInUser ? <td className="border border-[#333] px-4 py-3 text-center">
                    <select
                      value={user.isAdmin.toString()}
                      onChange={(e) => handleAdminChange(user, e.target.value)}
                      className="bg-[#292929] border-none px-3 py-2 rounded text-white cursor-pointer"
                    >
                      <option value="true">True</option>
                      <option value="false">False</option>
                    </select>
                  </td>
                    :
                    <td className="border border-[#333] px-4 py-3 text-center">{user.isAdmin.toString()}</td>}

                  {user._id !== loggedInUser ?
                    <td className="border border-[#333] px-4 py-3 text-center">
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    </td> : <td className="border border-[#333] px-4 py-3 text-center"></td>
                  }
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
