import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { fetchUser } from '../../network/api';

const Profile = () => {
  const [user,setUser] = useState({})
  const { userData } = useSelector((state) => state?.auth);
  const { id } = userData || {}
  // // Mock user data
  // const user = {
  //   name: "John Doe",
  //   email: "johndoe@example.com",
  //   password: "*****", // Masking password for security reasons
  //   userType: "Premium",
  //   isAdmin: true,
  // };

  const handleApi = async () => {
    const data = await fetchUser(id)
    setUser(data)
  }

  useEffect(() => {
    handleApi()
  }, [])

  return (
    <div className="items-center justify-center min-h-screen  mt-20 p-16 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-semibold text-center text-gray-700 mb-8">User Profile</h1>
      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="font-bold text-gray-600">Name:</span>
          <span className="text-gray-800">{user.name}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-bold text-gray-600">Email:</span>
          <span className="text-gray-800">{user.email}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-bold text-gray-600">User Type:</span>
          <span className="text-gray-800">{user.userType}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-bold text-gray-600">Admin:</span>
          <span className="text-gray-800">{user.isAdmin ? "Yes" : "No"}</span>
        </div>
      </div>
    </div>
  );
};

export default Profile;
