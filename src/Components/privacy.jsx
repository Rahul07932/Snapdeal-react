import React from 'react';
import './Privacy.css';

const Privacy = () => {
  return (
    <div className="privacy-container">
      <h2>Privacy Policy</h2>

      <section>
        <h3>1. Introduction</h3>
        <p>
          At Snapdeal, we are committed to protecting your personal data. This Privacy Policy explains what information we collect, how we use it, and your rights.
        </p>
      </section>

      <section>
        <h3>2. Information We Collect</h3>
        <ul>
          <li>Personal Information: Name, email, address, phone number, etc.</li>
          <li>Payment Information (processed securely through third-party gateways)</li>
          <li>Browsing and usage data (cookies, IP address, device info)</li>
        </ul>
      </section>

      <section>
        <h3>3. How We Use Your Information</h3>
        <p>
          We use your data to:
        </p>
        <ul>
          <li>Process orders and provide customer service</li>
          <li>Improve our website and services</li>
          <li>Send promotional emails (only if you opt in)</li>
        </ul>
      </section>

      <section>
        <h3>4. Data Sharing</h3>
        <p>
          We do not sell your data. We only share your information with trusted partners for order fulfillment and analytics under strict data protection agreements.
        </p>
      </section>

      <section>
        <h3>5. Your Rights</h3>
        <p>
          You have the right to:
        </p>
        <ul>
          <li>Access, update, or delete your personal data</li>
          <li>Opt out of marketing communications</li>
          <li>Request data portability or restriction</li>
        </ul>
      </section>

      <section>
        <h3>6. Cookies</h3>
        <p>
          We use cookies to enhance your browsing experience. You can control cookie preferences in your browser settings.
        </p>
      </section>

      <section>
        <h3>7. Contact Us</h3>
        <p>
          If you have questions about our Privacy Policy, contact us at <a href="mailto:privacy@myshop.com">privacy@myshop.com</a>.
        </p>
      </section>
    </div>
  );
};

export default Privacy;
