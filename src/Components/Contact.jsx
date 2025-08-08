import React, { useState } from 'react';
import './Contact.css'
const Contact = () => {
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();
    const newErrors = { name: '', email: '', message: '' };
    if (!name) newErrors.name = 'Name required';
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email required';
    if (!message) newErrors.message = 'Message required';
    setErrors(newErrors);
    if (!newErrors.name && !newErrors.email && !newErrors.message) {
      setSuccess(true);
      e.target.reset();
    }
  };

  return (
    <div>
    <section className="contact-section">
      <h2>Contact Us</h2>
      <p>We'd love to hear from you...</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Your Name</label>
          <input name="name" />
          <span className="error">{errors.name}</span>
        </div>
        <div className="form-group">
          <label>Your Email</label>
          <input name="email" />
          <span className="error">{errors.email}</span>
        </div>
        <div className="form-group">
          <label>Your Message</label>
          <textarea name="message" rows="5"></textarea>
          <span className="error">{errors.message}</span>
        </div>
        <button type="submit">Send Message</button>
        {success && <p style={{ color: 'green' }}>Message sent successfully!</p>}
      </form>
    </section>
    <br></br>
    </div>
  );
};

export default Contact;
