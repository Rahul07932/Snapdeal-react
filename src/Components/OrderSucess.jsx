import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    const randomId = Math.floor(100000 + Math.random() * 900000); // random 6-digit number
    setOrderId(randomId);
  }, []);

  // Sample data (you can replace this with real data from props, context, or state)
  const paymentDetails = {
    method: 'Credit Card (Visa)',
    
    status: 'Paid',
  };

  const address = {
    name: 'Rahul Kumar',
    street: '123 Main Street',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110001',
    mobile: '+91 9876543210',
  };

  return (
    <div className="order-success-container">
      <h2>✅ Order Successfully Placed!</h2>

      {orderId && (
        <p className="order-id">Your Order ID is: <strong>{orderId}</strong></p>
      )}

      <div className="payment-section">
        <h3>💳 Payment Summary</h3>
        <ul>
          <li><strong>Method:</strong> {paymentDetails.method}</li>
          <li><strong>Status:</strong> {paymentDetails.status}</li>
        </ul>
      </div>

      <div className="address-section">
        <h3>📦 Shipping Address</h3>
        <ul>
          <li><strong>Name:</strong> {address.name}</li>
          <li><strong>Street:</strong> {address.street}</li>
          <li><strong>City:</strong> {address.city}</li>
          <li><strong>State:</strong> {address.state}</li>
          <li><strong>Pincode:</strong> {address.pincode}</li>
          <li><strong>Mobile:</strong> {address.mobile}</li>
        </ul>
      </div>

      <Link to="/" className="back-home-link">Back to Home</Link>
    </div>
  );
};

export default OrderSuccess;
