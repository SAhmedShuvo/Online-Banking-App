"use client";

import { useContext } from "react";
//import { UserContext } from "@/contexts/UserContext";

const ProfilePage = () => {
  //const { user } = useContext(UserCont);
  //const {user} =useContext(UserContext)

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>

      <div className="bg-white rounded-lg shadow p-6 w-full max-w-md">
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Name</h2>
          <p>{user?.username || "N/A"}</p>
        </div>

        <div className="mb-4">
          <h2 className="text-lg font-semibold">Email</h2>
          <p>{user?.email || "N/A"}</p>
        </div>

        <div className="mb-4">
          <h2 className="text-lg font-semibold">Phone Number</h2>
          <p>{user?.phone_number || "N/A"}</p>
        </div>

        <div className="mb-4">
          <h2 className="text-lg font-semibold">Account Number</h2>
          <p>{user?.account_number || "N/A"}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
