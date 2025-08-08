// src/Components/LoginForm.js
import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    // ✅ Get stored registration data from localStorage
    const storedData = localStorage.getItem('registrationData');

    if (!storedData) {
      setError('No user registered. Please register first.');
      return;
    }

    const user = JSON.parse(storedData);

    // ✅ Check email and password match
    if (user.email === email && user.password === password) {
      setSuccess(true);
      setError('');
      localStorage.setItem('loggedInUser', JSON.stringify(user)); // ✅ Save logged-in user

      setTimeout(() => {
        navigate('/'); // Redirect to homepage
      }, 2000);
    } else {
      setError('Invalid email or password.');
      setSuccess(false);
    }
  };

  return (
    <div className="login-box">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="email">
          Email:<span className="required">*</span>
        </label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Enter Email Here"
          required
          pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
          title="Please enter a valid email address (e.g. user@example.com)"
        />

        <label htmlFor="password">
          Password:<span className="required">*</span>
        </label>
        <input
          type="password"
          name="password"
          id="password"
          placeholder="Enter Password Here"
          required
          pattern="^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$"
          title="Password must be at least 8 characters, include 1 special character, and 1 number."
        />

        <button type="submit">Login</button>

        {success && <div className="success-message">Login successful! Redirecting...</div>}
        {error && <div className="error-message" style={{ color: 'red', marginTop: '10px' }}>{error}</div>}
      </form>
    </div>
  );
};

export default LoginForm;

