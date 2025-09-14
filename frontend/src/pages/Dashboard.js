import React from "react";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome to the Dashboard</h1>
        {/* Your dashboard content here */}
      </div>
    </div>
  );
};

export default Dashboard;
