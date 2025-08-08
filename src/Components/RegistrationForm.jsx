import React, { useState } from 'react';
import './Registration.css';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    gender: '',
    city: 'None',
    age: ''
  });

  const [success, setSuccess] = useState(false);
  const [ageMessage, setAgeMessage] = useState({ text: '', color: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    const age = parseInt(formData.age);

    if (!formData.name || !formData.email || !formData.password || !formData.gender || !formData.age) {
      valid = false;
    }

    switch (true) {
      case isNaN(age):
        valid = false;
        break;
      case age >= 1 && age <= 12:
        setAgeMessage({ text: 'You are a child!', color: 'orange' });
        break;
      case age >= 13 && age <= 19:
        setAgeMessage({ text: 'You are a teenager!', color: 'blue' });
        break;
      case age >= 20 && age <= 59:
        setAgeMessage({ text: 'You are an adult!', color: 'green' });
        break;
      case age >= 60 && age <= 120:
        setAgeMessage({ text: 'You are a senior citizen!', color: 'purple' });
        break;
      default:
        valid = false;
    }

    if (valid) {
      // ✅ Save to localStorage
      localStorage.setItem('registrationData', JSON.stringify(formData));

      setSuccess(true);
      setTimeout(() => {
        window.location.href = '/login';
      }, 7000);
    }
  };

  return (
    <main>
      <form onSubmit={handleSubmit} className="registration-form">
        <h2>Registration</h2>

        <label>Name:<span className="required">*</span></label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />
        {formData.name && <span className="field-success" style={{ color: 'green' }}>Name looks good!</span>}

        <label>Email:<span className="required">*</span></label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
        {formData.email && <span className="field-success" style={{ color: 'green' }}>Valid email!</span>}

        <label>Password:<span className="required">*</span></label>
        <input
          type="password"
          name="password"
          required
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a password"
          pattern="^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$"
          title="Minimum 8 characters, at least 1 number and 1 special character"
        />
        {formData.password && <span className="field-success" style={{ color: 'green' }}>Strong password!</span>}

        <label>Gender:<span className="required">*</span></label>
        <div className="gender-options">
          <label>Male <input type="radio" name="gender" value="Male" onChange={handleChange} required /></label>
          <label>Female <input type="radio" name="gender" value="Female" onChange={handleChange} /></label>
        </div>
        {formData.gender && <span className="field-success" style={{ color: 'green' }}>Gender selected!</span>}

        <label>City:</label>
        <select name="city" value={formData.city} onChange={handleChange}>
          <option value="None">Select a city</option>
          <option value="Kolkata">Kolkata</option>
          <option value="Dhanbad">Dhanbad</option>
          <option value="Ranchi">Ranchi</option>
          <option value="Bokaro">Bokaro</option>
          <option value="Delhi">Delhi</option>
        </select>
        {formData.city !== 'None' && <span className="field-success" style={{ color: 'green' }}>City selected!</span>}

        <label>Age:<span className="required">*</span></label>
        <input
          type="number"
          name="age"
          required
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter your age"
          min="1"
          max="120"
        />
        {ageMessage.text && (
          <span className="field-success" style={{ color: ageMessage.color }}>{ageMessage.text}</span>
        )}

        <input type="submit" value="Submit" style={{ backgroundColor: 'skyblue' }} />

        {success && <div className="success-message">Registration successful! Redirecting...</div>}
      </form>
    </main>
  );
};

export default RegistrationForm;
