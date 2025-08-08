import React from 'react';
import './TermsAndConditions.css';

const TermsAndConditions = () => {
  return (
    <div className="terms-container">
      <h2>Terms and Conditions</h2>

      <section>
        <h3>1. Introduction</h3>
        <p>
          Welcome to MyShop. By accessing this website, you agree to comply with and be bound by these terms and conditions. 
          Please read them carefully before using our services.
        </p>
      </section>

      <section>
        <h3>2. Use of the Site</h3>
        <p>
          You must be at least 18 years old to use this site. You agree not to use the site for any unlawful or prohibited activities.
        </p>
      </section>

      <section>
        <h3>3. Intellectual Property</h3>
        <p>
          All content on this website including text, graphics, logos, and images is the property of MyShop and protected by copyright laws.
        </p>
      </section>

      <section>
        <h3>4. Product Information</h3>
        <p>
          We strive to ensure accuracy in product descriptions and pricing, but errors may occur. We reserve the right to correct any inaccuracies.
        </p>
      </section>

      <section>
        <h3>5. Limitation of Liability</h3>
        <p>
          MyShop shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or products.
        </p>
      </section>

      <section>
        <h3>6. Changes to Terms</h3>
        <p>
          We reserve the right to modify these terms at any time. Updated terms will be posted on this page and effective immediately.
        </p>
      </section>

      <section>
        <h3>7. Contact Us</h3>
        <p>
          If you have any questions about these Terms, please contact us at <a href="mailto:support@myshop.com">support@myshop.com</a>.
        </p>
      </section>
    </div>
  );
};

export default TermsAndConditions;
