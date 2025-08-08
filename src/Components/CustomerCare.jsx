import React, { useState } from 'react';
import './CustomerCare.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CustomerCare = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all fields!');
      return;
    }

    // Simulate form submission
    toast.success('Your message has been sent!');
    console.log('Form Data:', form);

    // Clear form
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="customer-care-container">
      <ToastContainer />
      <h2>Contact Customer Support</h2>
      <form onSubmit={handleSubmit} className="customer-care-form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={form.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default CustomerCare;
