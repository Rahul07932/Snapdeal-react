import React from 'react';
import './ReturnPolicy.css';

const ReturnPolicy = () => {
  return (
    <div className="return-policy-container">
      <h2>Return & Refund Policy</h2>

      <section>
        <h3>1. Eligibility for Returns</h3>
        <p>
          Products are eligible for return within <strong>7 days</strong> of delivery if they are:
        </p>
        <ul>
          <li>Unused and in original packaging</li>
          <li>Damaged during transit</li>
          <li>Wrong item delivered</li>
        </ul>
      </section>

      <section>
        <h3>2. Non-Returnable Items</h3>
        <p>Some items are not eligible for return, including:</p>
        <ul>
          <li>Perishable goods</li>
          <li>Personal care items</li>
          <li>Gift cards</li>
        </ul>
      </section>

      <section>
        <h3>3. Refund Process</h3>
        <p>
          Once your return is received and inspected, we will notify you of the approval or rejection of your refund.
          If approved, the refund will be processed to your original payment method within <strong>5-7 business days</strong>.
        </p>
      </section>

      <section>
        <h3>4. Contact Us</h3>
        <p>If you have questions, contact our support team at <a href="mailto:support@myshop.com">support@myshop.com</a>.</p>
      </section>
    </div>
  );
};

export default ReturnPolicy;
