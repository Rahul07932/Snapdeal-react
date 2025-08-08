import React from 'react';
import './Feedback.css';
const feedbacks = [
  {name: 'Priya', text: 'Great service and fast delivery!'},
  {name: 'Aman', text: 'Products are of excellent quality.'},
  {name: 'Neha', text: 'Best e‑commerce experience so far!'},
  {name: 'Rahul', text: 'Best e‑commerce experience'},
  {name: 'Sekar', text: 'Best e‑commerce experience so far!'},
];

const Feedback = () => (
  <section className="feedback-section">
    <h2>Customer Feedback</h2>
    <div className="feedback-container">
      {feedbacks.map((f, i) => (
        <div key={i} className="feedback-card">
          <p>"{f.text}"</p>
          <h4>- {f.name}</h4>
        </div>
      ))}
    </div>
  </section>
);

export default Feedback;
