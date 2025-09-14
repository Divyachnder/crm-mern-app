import React, { useState } from "react";
import Navbar from "../components/Navbar";
import CustomerForm from "../components/CustomerForm";
import CustomerList from "../components/CustomerList";

function CustomersPage() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <Navbar />
      <h2>Customers</h2>

      {/* Form to add new customer */}
      <CustomerForm onSuccess={() => setRefresh(!refresh)} />

      {/* List of customers */}
      <CustomerList key={refresh} />
    </div>
  );
}

export default CustomersPage;
