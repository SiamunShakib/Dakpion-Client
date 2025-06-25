import React from "react";

export default function CookiePolicy() {
  return (
    <section className="min-h-screen bg-white text-gray-800 py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Cookie Policy
          </h1>
          <p className="text-gray-600">
            Learn how Dakpion uses cookies to enhance your experience.
          </p>
        </div>

        {/* Section 1: What are cookies */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">1. What Are Cookies?</h2>
          <p className="text-gray-700 leading-relaxed">
            Cookies are small text files stored on your device by websites you visit. They help
            improve site functionality, remember preferences, and analyze site traffic.
          </p>
        </div>

        {/* Section 2: How we use cookies */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">2. How We Use Cookies</h2>
          <p className="text-gray-700 leading-relaxed">
            Dakpion uses cookies to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mt-2">
            <li>Remember your login sessions</li>
            <li>Improve page load performance</li>
            <li>Track user interaction for analytics</li>
            <li>Customize user experience</li>
          </ul>
        </div>

        {/* Section 3: Types of cookies */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">3. Types of Cookies We Use</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li><strong>Essential Cookies:</strong> Necessary for basic functionality like authentication and security.</li>
            <li><strong>Performance Cookies:</strong> Help us understand how users interact with the site.</li>
            <li><strong>Preference Cookies:</strong> Remember your settings and preferences.</li>
            <li><strong>Analytics Cookies:</strong> Provide insights to improve features and usability.</li>
          </ul>
        </div>

        {/* Section 4: Third-party cookies */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">4. Third-Party Cookies</h2>
          <p className="text-gray-700 leading-relaxed">
            We may use trusted third-party services like Google Analytics or Firebase that use cookies on our behalf to analyze usage and performance.
          </p>
        </div>

        {/* Section 5: Managing Cookies */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">5. Managing and Disabling Cookies</h2>
          <p className="text-gray-700 leading-relaxed">
            You can choose to accept or decline cookies through your browser settings. Most browsers automatically accept cookies, but you can modify this behavior.
          </p>
        </div>

        {/* Section 6: Consent */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">6. Your Consent</h2>
          <p className="text-gray-700 leading-relaxed">
            By continuing to use Dakpion, you consent to the use of cookies as described in this policy. You may withdraw consent at any time by clearing or blocking cookies.
          </p>
        </div>

        {/* Section 7: Updates */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">7. Changes to This Policy</h2>
          <p className="text-gray-700 leading-relaxed">
            We may update this Cookie Policy occasionally. Any changes will be posted here with an updated date.
          </p>
        </div>

        {/* Section 8: Contact */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">8. Contact Us</h2>
          <p className="text-gray-700 leading-relaxed">
            If you have questions about this Cookie Policy, please contact us at <span className="text-blue-600">privacy@dakpion.com</span>.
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
