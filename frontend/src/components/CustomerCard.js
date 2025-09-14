// src/components/CustomerCard.js
import React from "react";

const CustomerCard = ({ customer }) => {
  return (
    <div className="border rounded-lg shadow-md p-4 bg-white mb-4">
      <h2 className="text-lg font-bold mb-2">{customer.name}</h2>
      <p className="text-gray-700">
        <strong>Email:</strong> {customer.email}
      </p>
      <p className="text-gray-700">
        <strong>Phone:</strong> {customer.phone}
      </p>
      <p className="text-gray-700">
        <strong>Company:</strong> {customer.company}
      </p>
    </div>
  );
};

export default CustomerCard;
