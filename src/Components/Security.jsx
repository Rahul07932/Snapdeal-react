import React from 'react';
import './Security.css';

const Security = () => {
  return (
    <div className="security-container">
      <h2>Security & Privacy</h2>

      <section>
        <h3>1. Data Encryption</h3>
        <p>
          We use industry-standard 256-bit SSL encryption to protect all your data during transmission.
          Your sensitive information, including payment details, is securely encrypted and never stored on our servers.
        </p>
      </section>

      <section>
        <h3>2. Secure Payments</h3>
        <p>
          All transactions are processed through trusted and PCI-compliant payment gateways. We never store your credit card or payment details.
        </p>
      </section>

      <section>
        <h3>3. Account Protection</h3>
        <p>
          Your account is protected with secure authentication. We recommend using a strong password and never sharing it with others.
        </p>
      </section>

      <section>
        <h3>4. Privacy Compliance</h3>
        <p>
          We comply with GDPR, CCPA, and other global privacy regulations. Your personal data is handled with strict confidentiality.
        </p>
      </section>

      <section>
        <h3>5. Reporting Vulnerabilities</h3>
        <p>
          If you find a security issue on our site, please report it immediately to
          <a href="mailto:security@myshop.com"> security@myshop.com</a>. We appreciate responsible disclosure.
        </p>
      </section>
    </div>
  );
};

export default Security;
