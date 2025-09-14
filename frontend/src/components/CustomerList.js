// src/components/CustomerList.js
import React, { useEffect, useState } from "react";
import API from "../api";
import CustomerCard from "./CustomerCard";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await API.get("/customers");
        setCustomers(res.data);
      } catch (err) {
        console.error("Error fetching customers:", err);
      }
    };

    fetchCustomers();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Customer List</h1>
      {customers.length === 0 ? (
        <p>No customers found.</p>
      ) : (
        customers.map((customer) => (
          <CustomerCard key={customer._id} customer={customer} />
        ))
      )}
    </div>
  );
};

export default CustomerList;
