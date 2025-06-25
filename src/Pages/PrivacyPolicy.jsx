import React from "react";

export default function PrivacyPolicy() {
  return (
    <section className="min-h-screen bg-white text-gray-800 py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-600">
            Your privacy is important to us. Please read how we handle your data at Dakpion.
          </p>
        </div>

        {/* Section 1: Introduction */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
          <p className="text-gray-700 leading-relaxed">
            This Privacy Policy explains how Dakpion collects, uses, and protects your information when you use our platform.
          </p>
        </div>

        {/* Section 2: Data Collection */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">2. Information We Collect</h2>
          <p className="text-gray-700 leading-relaxed">
            We collect personal information such as your name, email address, phone number, profile photo, and service-related data when you register or interact with our site.
          </p>
        </div>

        {/* Section 3: How We Use Your Data */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">3. How We Use Your Information</h2>
          <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-1">
            <li>To create and manage your account</li>
            <li>To connect users with service providers</li>
            <li>To process bookings and communicate with users</li>
            <li>To improve the user experience and security</li>
            <li>To comply with legal obligations</li>
          </ul>
        </div>

        {/* Section 4: Data Sharing */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">4. Data Sharing & Disclosure</h2>
          <p className="text-gray-700 leading-relaxed">
            We do not sell or rent your personal data. We may share limited information with third-party services (like Firebase) only to operate the platform securely and effectively.
          </p>
        </div>

        {/* Section 5: Security */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">5. Security Measures</h2>
          <p className="text-gray-700 leading-relaxed">
            We use encryption, authentication, and secure database practices to protect your data. However, no system is completely secure, so please protect your login credentials.
          </p>
        </div>

        {/* Section 6: Cookies */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">6. Cookies & Tracking</h2>
          <p className="text-gray-700 leading-relaxed">
            We may use cookies to enhance functionality, save preferences, and understand user behavior. You can manage cookie settings through your browser.
          </p>
        </div>

        {/* Section 7: User Rights */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">7. Your Privacy Rights</h2>
          <p className="text-gray-700 leading-relaxed">
            You have the right to access, update, or delete your information at any time by contacting us or accessing your account settings.
          </p>
        </div>

        {/* Section 8: Changes */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">8. Policy Updates</h2>
          <p className="text-gray-700 leading-relaxed">
            We may update this Privacy Policy from time to time. We will notify users of any major changes via email or on the platform.
          </p>
        </div>

        {/* Section 9: Contact */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">9. Contact Information</h2>
          <p className="text-gray-700 leading-relaxed">
            For any questions about this policy, please contact us at <span className="text-blue-600">privacy@dakpion.com</span>.
          </p>
        </div>

        {/* Footer */}
        <p className="text-sm text-gray-500 mt-12 text-center">
          Last updated: June 25, 2025
        </p>
      </div>
    </section>
  );
}
